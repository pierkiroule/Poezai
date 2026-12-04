import {byId} from './symbolWheel';
export type Credit={author:string;dates:string;title:string;collection:string;year:string;url:string;bio:string};
export type Reading={text:string;question:string;credit?:Credit};
type Work=Credit&{tags:string;excerpt:string};
const authors={
 hugo:['Victor Hugo','1802–1885','Figure majeure du romantisme français, il explore la nature, la mémoire, les liens humains et les grandes questions de l’existence.'],
 verlaine:['Paul Verlaine','1844–1896','Poète de la musicalité et des nuances, il privilégie les impressions fugitives et les paysages intérieurs.'],
 baudelaire:['Charles Baudelaire','1821–1867','Poète de la modernité, il explore les correspondances entre les sensations, la beauté et le monde intérieur.'],
 rimbaud:['Arthur Rimbaud','1854–1891','Poète de la jeunesse et de l’invention, il renouvelle le langage par ses images sensorielles et ses paysages inattendus.'],
 nerval:['Gérard de Nerval','1808–1855','Écrivain romantique, il mêle souvenirs, rêverie, mythes et paysages dans une poésie de l’imaginaire.'],
 lamartine:['Alphonse de Lamartine','1790–1869','Poète romantique, il fait dialoguer les paysages, le temps, la mémoire et la sensibilité.'],
 marceline:['Marceline Desbordes-Valmore','1786–1859','Poétesse romantique, elle donne une voix singulière à la tendresse, aux émotions et à l’intimité.'],
 apollinaire:['Guillaume Apollinaire','1880–1918','Poète novateur du début du XXe siècle, il associe les images du quotidien, la mémoire et la liberté formelle.'],
 mallarme:['Stéphane Mallarmé','1842–1898','Poète symboliste, il privilégie la suggestion, la musicalité et les pouvoirs évocateurs du langage.'],
 duBellay:['Joachim du Bellay','1522–1560','Poète de la Renaissance et membre de la Pléiade, il évoque notamment le voyage, le retour et l’attachement aux lieux.']
};
const work=(a:keyof typeof authors,title:string,collection:string,year:string,page:string,tags:string,excerpt:string):Work=>({author:authors[a][0],dates:authors[a][1],bio:authors[a][2],title,collection,year,url:'https://fr.wikisource.org/wiki/'+encodeURIComponent(page.replace(/ /g,'_')),tags,excerpt});
export const works:Work[]=[
work('hugo','Demain, dès l’aube','Les Contemplations','1856','Demain, dès l’aube','aube chemin montagne forêt voyage marche attente souvenir lien silence présence','Demain, dès l’aube, à l’heure où blanchit la campagne,\nJe partirai. Vois-tu, je sais que tu m’attends.\nJ’irai par la forêt, j’irai par la montagne.'),
work('hugo','Fenêtres ouvertes','L’Art d’être grand-père','1877','Fenêtres ouvertes','fenêtre oiseau bruit chant lumière matin maison enfant écoute','J’entends des voix. Lueurs à travers ma paupière.\nUne cloche est en branle à l’église Saint-Pierre.\nCris des baigneurs. Plus près ! plus loin ! non, par ici !'),
work('hugo','Aux arbres','Les Contemplations','1856','Aux arbres','arbre forêt terre feuille racine nature écoute solitude lien','Arbres de la forêt, vous connaissez mon âme !\nAu gré des envieux, la foule loue et blâme ;\nVous me connaissez, vous !'),
work('baudelaire','Correspondances','Les Fleurs du mal','1857','Correspondances','nature arbre forêt sensation couleur parfum voix musique lien regard','La Nature est un temple où de vivants piliers\nLaissent parfois sortir de confuses paroles ;\nL’homme y passe à travers des forêts de symboles\nQui l’observent avec des regards familiers.'),
work('baudelaire','L’Homme et la Mer','Les Fleurs du mal','1857','L’Homme et la Mer','mer vague eau miroir liberté âme profondeur mouvement coquillage','Homme libre, toujours tu chériras la mer !\nLa mer est ton miroir ; tu contemples ton âme\nDans le déroulement infini de sa lame,'),
work('baudelaire','Élévation','Les Fleurs du mal','1857','Élévation','ciel montagne nuage oiseau soleil étoile liberté envol horizon souffle','Au-dessus des étangs, au-dessus des vallées,\nDes montagnes, des bois, des nuages, des mers,\nPar delà le soleil, par delà les éthers,\nPar delà les confins des sphères étoilées,'),
work('baudelaire','L’Invitation au voyage','Les Fleurs du mal','1857','L’Invitation au voyage','voyage maison rêve douceur couleur lumière barque horizon passage','Là, tout n’est qu’ordre et beauté,\nLuxe, calme et volupté.'),
work('verlaine','Clair de lune','Fêtes galantes','1869','Clair de lune (Verlaine)','lune musique danse nuit masque couleur jardin lumière mélodie','Votre âme est un paysage choisi\nQue vont charmant masques et bergamasques\nJouant du luth et dansant et quasi\nTristes sous leurs déguisements fantasques.'),
work('verlaine','Il pleure dans mon cœur','Romances sans paroles','1874','Il pleure dans mon cœur','pluie eau émotion cœur douceur silence mélancolie musique','Il pleure dans mon cœur\nComme il pleut sur la ville ;\nQuelle est cette langueur\nQui pénètre mon cœur ?'),
work('verlaine','Le ciel est, par-dessus le toit','Sagesse','1880','Le ciel est, par-dessus le toit','ciel arbre toit cloche oiseau calme fenêtre maison écoute bleu','Le ciel est, par-dessus le toit,\nSi bleu, si calme !\nUn arbre, par-dessus le toit,\nBerce sa palme.'),
work('verlaine','Art poétique','Jadis et naguère','1884','Art poétique (Verlaine)','musique plume nuance couleur art souffle liberté légèreté','De la musique avant toute chose,\nEt pour cela préfère l’Impair\nPlus vague et plus soluble dans l’air,\nSans rien en lui qui pèse ou qui pose.'),
work('rimbaud','Sensation','Poésies','1870','Sensation (Rimbaud)','herbe marche été chemin vent nature sensation liberté terre','Par les soirs bleus d’été, j’irai dans les sentiers,\nPicoté par les blés, fouler l’herbe menue :\nRêveur, j’en sentirai la fraîcheur à mes pieds.\nJe laisserai le vent baigner ma tête nue.'),
work('rimbaud','Voyelles','Poésies','1871','Voyelles (Rimbaud)','couleur palette art encre lettre peinture regard imagination','A noir, E blanc, I rouge, U vert, O bleu : voyelles,\nJe dirai quelque jour vos naissances latentes :'),
work('rimbaud','Ma Bohème','Poésies','1870','Ma Bohème','étoile chemin voyage poche rêve liberté marche ciel','Je m’en allais, les poings dans mes poches crevées ;\nMon paletot aussi devenait idéal ;\nJ’allais sous le ciel, Muse ! et j’étais ton féal ;\nOh ! là là ! que d’amours splendides j’ai rêvées !'),
work('nerval','Fantaisie','Odelettes','1832','Fantaisie (Nerval)','musique souvenir rêve voix temps passé mélodie château','Il est un air pour qui je donnerais\nTout Rossini, tout Mozart et tout Weber,\nUn air très-vieux, languissant et funèbre,\nQui pour moi seul a des charmes secrets.'),
work('lamartine','Le Lac','Méditations poétiques','1820','Le Lac (Lamartine)','lac eau temps sablier horloge mémoire souvenir barque rivage','Ô temps ! suspends ton vol, et vous, heures propices !\nSuspendez votre cours :\nLaissez-nous savourer les rapides délices\nDes plus beaux de nos jours !'),
work('apollinaire','Le Pont Mirabeau','Alcools','1913','Le Pont Mirabeau','pont eau rivière passage temps lien amour souvenir mouvement','Sous le pont Mirabeau coule la Seine\nEt nos amours\nFaut-il qu’il m’en souvienne\nLa joie venait toujours après la peine'),
work('marceline','Les Roses de Saadi','Poésies inédites','1860','Les Roses de Saadi','fleur rose panier parfum cadeau amour tendresse jardin fruit','J’ai voulu ce matin te rapporter des roses ;\nMais j’en avais tant pris dans mes ceintures closes\nQue les nœuds trop serrés n’ont pu les contenir.'),
work('mallarme','Brise marine','Poésies','1899','Brise marine','mer livre oiseau voyage liberté voile vent départ horizon','Fuir ! là-bas fuir ! Je sens que des oiseaux sont ivres\nD’être parmi l’écume inconnue et les cieux !'),
work('duBellay','Heureux qui, comme Ulysse','Les Regrets','1558','Les Regrets/31','voyage retour maison terre racine cabane chemin nostalgie','Heureux qui, comme Ulysse, a fait un beau voyage,\nOu comme cestuy-là qui conquit la toison,\nEt puis est retourné, plein d’usage et raison,\nVivre entre ses parents le reste de son âge !')
];
const norm=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ');
const tokens=(s:string)=>norm(s).split(/\s+/).filter(w=>w.length>3);
const cacheKey='poezai-literary-v1';
function cache():Record<string,string>{try{return JSON.parse(localStorage.getItem(cacheKey)||'{}')||{}}catch{return {}}}
export function invitation(_previous:string[]=[]){return 'Ces mots résonnent-ils en toi ?'}
async function source(w:Work):Promise<{text:string;url:string}>{
 const saved=cache();if(saved[w.url])return {text:saved[w.url],url:w.url};
 const title=decodeURIComponent(w.url.split('/wiki/')[1]).replace(/_/g,' ');
 const query=new URLSearchParams({action:'parse',page:title,prop:'text',format:'json',origin:'*',redirects:'1',disableeditsection:'1'});
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),4500);
 try{
 const response=await fetch('https://fr.wikisource.org/w/api.php?'+query,{signal:controller.signal});
 if(!response.ok)throw Error('source');
 const data=await response.json();const html=data?.parse?.text?.['*'];if(typeof html!=='string')throw Error('source');
 const doc=new DOMParser().parseFromString(html,'text/html');
 const blocks=Array.from(doc.querySelectorAll('.poem, .poem p'));
 const lines=blocks.flatMap(el=>{const clone=el.cloneNode(true) as HTMLElement;clone.querySelectorAll('sup,.reference,.mw-editsection,.ws-pagenum,.pagenum').forEach(x=>x.remove());clone.querySelectorAll('br').forEach(x=>x.replaceWith('\n'));return (clone.textContent||'').split('\n').map(l=>l.trim()).filter(l=>l.length>8&&l.length<180)});
 // Use a matching original passage, never a search snippet or unrelated page.
 const anchor=norm(w.excerpt.split('\n')[0]).replace(/\s+/g,' ').trim();
 const start=lines.findIndex(l=>norm(l).replace(/\s+/g,' ').trim()===anchor);
 if(start>=0){const count=w.excerpt.split('\n').length;const text=lines.slice(start,start+count).join('\n');if(text.length>20){saved[w.url]=text;try{localStorage.setItem(cacheKey,JSON.stringify(saved))}catch{}return {text,url:w.url}}}
 }catch{}finally{clearTimeout(timer)}
 return {text:w.excerpt,url:w.url};
}
export type Reaction={url:string;liked:boolean;date:string};
export function sensitivity(reactions:Reaction[]){
 const counts=new Map<string,{name:string;yes:number;total:number}>();
 const themes=new Map<string,{name:string;yes:number;total:number}>();
 const families:Record<string,string[]>={'Nature':['nature','arbre','forêt','terre','jardin','fleur','herbe'],'Lumière et ciel':['lumière','ciel','lune','étoile','soleil','aube'],'Eau et paysages':['eau','mer','rivière','lac','pluie','vague','rivage'],'Voyage et liberté':['voyage','chemin','liberté','envol','horizon','passage'],'Mémoire et temps':['mémoire','temps','souvenir','passé','attente'],'Liens et tendresse':['lien','amour','tendresse','cadeau'],'Musique et sensations':['musique','chant','voix','sensation','parfum','couleur','écoute'],'Rêverie et imaginaire':['rêve','imagination','art','regard','âme']};
 function increment(map:Map<string,{name:string;yes:number;total:number}>,name:string,liked:boolean){const n=map.get(name)||{name,yes:0,total:0};map.set(name,{name,yes:n.yes+(liked?1:0),total:n.total+1})}
 for(const reaction of reactions){const w=works.find(x=>x.url===reaction.url);if(!w)continue;increment(counts,w.author,reaction.liked);const tags=new Set(tokens(w.tags));for(const [name,words] of Object.entries(families))if(words.some(word=>tags.has(norm(word))))increment(themes,name,reaction.liked)}
 const sort=(m:typeof counts)=>[...m.values()].filter(x=>x.yes>0).sort((a,b)=>b.yes-a.yes||b.yes/b.total-a.yes/a.total).slice(0,4);
 return {authors:sort(counts),themes:sort(themes)};
}
export async function discover(ids:string[],seen:string[],_previous:string[],reactions:Reaction[]=[]):Promise<Reading>{
 const seeds=ids.map(byId).filter(Boolean);
 const used=new Set(seen.map(norm));const saved=cache();
 const reacted=new Set(reactions.map(r=>r.url));
 const history=works.filter(w=>!reacted.has(w.url)&&!used.has(norm(w.excerpt))&&(!saved[w.url]||!used.has(norm(saved[w.url]))));
 const pool=history.length?history:works;
 const preferences=sensitivity(reactions);
 const explore=Math.random()<.3;
 const ranked=pool.map(w=>{const words=new Set(tokens(w.tags+' '+w.excerpt));const relevance=seeds.reduce((sum,s)=>{if(!s)return sum;return sum+tokens(s.name).filter(t=>words.has(t)).length*5+tokens(s.theme+' '+s.image).filter(t=>words.has(t)).length*2},0);const author=preferences.authors.find(a=>a.name===w.author);const personal=author?(author.yes/(author.total+2))*2:0;const recent=reactions.slice(-5).some(r=>r.url===w.url);return {w,score:relevance+(explore?0:personal)+(recent?-12:0)+Math.random()*(explore?6:2)}}).sort((a,b)=>b.score-a.score);
 const w=ranked[0].w;const original=await source(w);
 const {tags,excerpt,...credit}=w;
 return {text:original.text,question:invitation(),credit:{...credit,url:original.url}};
}
export function encodeReading(r:Reading){return btoa(Array.from(new TextEncoder().encode(JSON.stringify(r)),b=>String.fromCharCode(b)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
export function decodeReading(token:string):Reading{if(token.length>16000)throw Error('Lien trop long');const r=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));if(typeof r.text!=='string'||r.text.length>2000||typeof r.question!=='string'||r.question.length>300)throw Error('Lien invalide');if(r.credit){const c=r.credit;for(const k of ['author','dates','title','collection','year','bio','url'])if(typeof c[k]!=='string'||c[k].length>1000)throw Error('Crédit invalide');if(!c.url.startsWith('https://fr.wikisource.org/wiki/'))throw Error('Source invalide')}return r}
