// Local A6 PDF export. The illustrated card is rendered at 300 dpi,
// then embedded as a single JPEG in a standards-compatible PDF 1.4.
export type CardData={glyph:number;title:string;zaiku:string[]};
const QR=[
'1111111010010100001111111','1000001000111100101000001','1011101010101111001011101','1011101000100110001011101','1011101001100110001011101','1000001011010100001000001','1111111010101010101111111','0000000001011011100000000','1010001101011001000100101','0000000111010001101101011','0111111100011101100111101','1100000011011011111001000','1110001011001000101000001','0010110100100101001100011','1111111000010101001001101','0010100000110000101110000','1100111001101010111110010','0000000011110100100010001','1111111011011000101010001','1000001001000001100010001','1011101001110001111110010','1011101000111001010010110','1011101010011111100111011','1000001001000010101110000','1111111011010000110001001'];
// Exact URL https://poezai.vercel.app/; quiet zone added at rendering.
function glyph(ctx:CanvasRenderingContext2D,id:number){
 const line=(points:number[][],close=false)=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(close)ctx.closePath();ctx.stroke()};
 const circle=(x:number,y:number,r:number,fill=false)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);fill?ctx.fill():ctx.stroke()};
 ctx.lineCap='round';ctx.lineJoin='round';
 if(id===0){for(let k=0;k<8;k++){ctx.globalAlpha=.35+k*.065;line(Array.from({length:260},(_,i)=>{const a=i*.068+k*.055,r=i*.15;return [50+Math.cos(a)*r,50+Math.sin(a)*r]}))}}
 if(id===1){for(let i=1;i<=9;i++)circle(50,50,i*4.4)}
 if(id===2){for(let k=0;k<9;k++)line(Array.from({length:100},(_,i)=>[7+i*.86,19+k*7.8+Math.sin(i*.065+k*.16)*10]))}
 if(id===3){const branch=(x:number,y:number,a:number,len:number,depth:number)=>{const xx=x+Math.sin(a)*len,yy=y-Math.cos(a)*len;line([[x,y],[xx,yy]]);if(depth>0){branch(xx,yy,a-.58,len*.65,depth-1);branch(xx,yy,a+.58,len*.65,depth-1)}};branch(50,94,0,29,4)}
 if(id===4){for(let i=0;i<230;i++){const r=Math.sqrt(i/230),a=i*2.399963;ctx.globalAlpha=.15+.65*(1-r);circle(50+Math.cos(a)*r*42,50+Math.sin(a)*r*31,.35+(i%6)*.18,true)}}
 if(id===5){for(let k=0;k<5;k++)line(Array.from({length:11},(_,i)=>[6+i*8.8,50+(i%2?1:-1)*(17+k*2.9)]))}
 if(id===6){for(let i=0;i<48;i++){const a=i*Math.PI/24;line([[50+Math.cos(a)*11,50+Math.sin(a)*11],[50+Math.cos(a)*(33+i%4*3),50+Math.sin(a)*(33+i%4*3)]])}}
 if(id===7){for(let k=0;k<6;k++){for(let side of [-1,1])line(Array.from({length:130},(_,i)=>[50+side*(20+k*1.6)*Math.cos(i/129*Math.PI*3),8+i/129*84]))}}
 if(id===8){for(let k=0;k<4;k++){const x=8+(k%2)*47,y=8+Math.floor(k/2)*47;for(let i=0;i<5;i++){const d=i*2.5;line([[x+d,y+d],[x+36-d,y+3+d],[x+33-d,y+36-d],[x+2+d,y+32-d]],true)}}}
 if(id===9){for(let k=0;k<15;k++){const x=7+k*86/14;line(Array.from({length:80},(_,i)=>{const t=i/79;return [x+(50-x)*t*t,9+82*t]}))}}
 if(id===10){for(let k=0;k<13;k++)line([[9,10+k*6.6],[91,10+k*6.6]])}
 if(id===11){for(let k=0;k<8;k++)line(Array.from({length:240},(_,i)=>{const a=i/239*Math.PI*2;return [50+(31+k*1.5)*Math.sin(a),50+(16+k)*Math.sin(2*a)]}))}
 ctx.globalAlpha=1;
}
function makeCanvas(card:CardData){
 const c=document.createElement('canvas');c.width=1240;c.height=1748;
 const ctx=c.getContext('2d');if(!ctx)throw new Error('Canvas indisponible');
 const w=c.width,h=c.height;
 ctx.fillStyle='#fffef9';ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='#c8cbbd';ctx.lineWidth=2;ctx.strokeRect(56,56,w-112,h-112);
 ctx.textAlign='center';ctx.fillStyle='#354e43';
 ctx.font='68px Georgia, serif';ctx.fillText('Poezaï •°',w/2,170);
 ctx.save();ctx.translate(w/2-350,240);ctx.scale(7,7);
 ctx.strokeStyle='#647f70';ctx.fillStyle='#647f70';ctx.lineWidth=.48;glyph(ctx,card.glyph);ctx.restore();
 ctx.font='27px Georgia, serif';ctx.fillStyle='#65796b';ctx.fillText(card.title.toUpperCase(),w/2,1040,1060);
 ctx.fillStyle='#2e493c';ctx.font='italic 43px Georgia, serif';
 let size=43;while(card.zaiku.some(line=>ctx.measureText(line).width>1050)&&size>29){size--;ctx.font='italic '+size+'px Georgia, serif'}
 card.zaiku.forEach((line,i)=>ctx.fillText(line,w/2,1145+i*79,1050));
 ctx.strokeStyle='#a5af9c';ctx.beginPath();ctx.moveTo(505,1415);ctx.lineTo(735,1415);ctx.stroke();
 ctx.font='26px Georgia, serif';ctx.fillStyle='#54675a';ctx.fillText('Cultiver son regard hypnopoétique sur le monde.',w/2,1475,1050);
 const m=5, qrSize=33*m, qx=(w-qrSize)/2,qy=1500;ctx.fillStyle='#fff';ctx.fillRect(qx,qy,qrSize,qrSize);ctx.fillStyle='#263a31';
 QR.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')ctx.fillRect(qx+(x+4)*m,qy+(y+4)*m,m,m)}));
 ctx.font='22px Georgia, serif';ctx.fillText('poezai.vercel.app',w/2,1693);
 return c;
}
export async function cardPDF(card:CardData):Promise<File>{
 const canvas=makeCanvas(card);
 const jpeg=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Export indisponible')),'image/jpeg',.97));
 const img=new Uint8Array(await jpeg.arrayBuffer());
 const enc=new TextEncoder(),chunks:Uint8Array[]=[],offsets:number[]=[0];let pos=0;
 const push=(v:string|Uint8Array)=>{const b=typeof v==='string'?enc.encode(v):v;chunks.push(b);pos+=b.length};
 const obj=(n:number,v:string)=>{offsets[n]=pos;push(n+' 0 obj\n'+v+'\nendobj\n')};
 push('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 const W=297.6378,H=419.5276;
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
 offsets[4]=pos;push('4 0 obj\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1748 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n');push(img);push('\nendstream\nendobj\n');
 const stream='q\n'+W+' 0 0 '+H+' 0 0 cm\n/Im0 Do\nQ\n';obj(5,'<< /Length '+enc.encode(stream).length+' >>\nstream\n'+stream+'endstream');
 const xref=pos;push('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)push(String(offsets[i]).padStart(10,'0')+' 00000 n \n');push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 const bytes=new Uint8Array(pos);let at=0;for(const c of chunks){bytes.set(c,at);at+=c.length}
 return new File([bytes],'Poezai-'+card.title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-')+'.pdf',{type:'application/pdf'});
}
export function downloadPDF(file:File){const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
