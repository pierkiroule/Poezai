import {readFile,mkdir,writeFile} from 'node:fs/promises';
const catalog=JSON.parse(await readFile(new URL('../src/photoCatalog.json',import.meta.url),'utf8'));
const dest=new URL('../public/poezai-photos/',import.meta.url);
await mkdir(dest,{recursive:true});
const all={};
const strip=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
const headers={'User-Agent':'Poezai/1.0 (https://poezai.vercel.app/; curated public media)'};
for(const [id,names] of Object.entries(catalog)){
 all[id]=[];
 for(const [index,name] of names.entries()){
 try{
 const q=new URLSearchParams({action:'query',titles:'File:'+name,prop:'imageinfo',iiprop:'url|extmetadata|mime|size',iiurlwidth:'640',format:'json',formatversion:'2'});
 const res=await fetch('https://commons.wikimedia.org/w/api.php?'+q,{headers,signal:AbortSignal.timeout(4500)});
 if(!res.ok)throw Error('HTTP '+res.status);
 const body=await res.json(),info=body.query?.pages?.[0]?.imageinfo?.[0];
 const m=info?.extmetadata||{},license=strip(m.LicenseShortName?.value),licenseUrl=strip(m.LicenseUrl?.value),creator=strip(m.Artist?.value||m.Credit?.value);
 if(!info||!/^https:\/\/upload\.wikimedia\.org\//.test(info.thumburl||'')||!/^image\/(jpeg|png|webp)$/.test(info.mime||'')||!(/^(CC BY(?:-SA)? [1-4]\.\d|CC0|Public domain)/i.test(license)))continue;
 if(/^CC BY/i.test(license)&&(!creator||!licenseUrl))continue;
 const photo=await fetch(info.thumburl,{headers,signal:AbortSignal.timeout(6000)});
 if(!photo.ok||!/^image\/(jpeg|png|webp)/.test(photo.headers.get('content-type')||''))continue;
 const bytes=Buffer.from(await photo.arrayBuffer());if(bytes.length<2000||bytes.length>2500000)continue;
 const ext=(photo.headers.get('content-type')||'').includes('png')?'png':(photo.headers.get('content-type')||'').includes('webp')?'webp':'jpg';
 const file=id+'-'+index+'.'+ext;await writeFile(new URL(file,dest),bytes);
 all[id].push({id:'commons:'+name,url:'/poezai-photos/'+file,source:info.descriptionurl,creator:creator||'Auteur non indiqué',title:name.replace(/\.[^.]+$/,''),license,licenseUrl,kind:'commons'});
 console.log('PHOTO OK',id,name);
 }catch(e){console.log('PHOTO SKIP',id,name,e.message)}
 if(all[id].length>=2)break;
 }
 // No more remote requests if access is unavailable from the build environment.
 if(Object.values(all).length===3&&Object.values(all).every(x=>!x.length)){console.log('Photo network unavailable; using local illustrations');break}
}
await writeFile(new URL('catalog.json',dest),JSON.stringify(all));
console.log('Photographs bundled:',Object.values(all).flat().length);
