import React from 'react';
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
export default function ZaikuGlyph({id,large=false,growth=0}:{id:number;large?:boolean;growth?:number}){
 const a=seq(12).map(i=>i*Math.PI/6);
 const stroke=large?1.5:2;
 return <svg className={'zk-glyph zk-glyph-'+id+(large?' zk-large':'')} viewBox="0 0 100 100" aria-hidden="true" style={{'--growth':growth} as React.CSSProperties}><g fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
 {id===0&&<path className="zk-turn" d={'M'+seq(180).map(i=>[50+Math.cos(i*.09)*i*.225,50+Math.sin(i*.09)*i*.225].join(' ')).join(' L')}/>}
 {id===1&&[10,20,30,40].map((r,i)=><circle className="zk-pulse" style={{animationDelay:i*.45+'s'}} key={r} cx="50" cy="50" r={r}/>)}
 {id===2&&[27,50,73].map((y,i)=><path className="zk-wave" style={{animationDelay:i*.35+'s'}} key={y} d={'M8 '+y+' Q29 '+(y-28)+' 50 '+y+' T92 '+y}/>)}
 {id===3&&<g className="zk-branch"><path d="M50 92V48L24 25M24 25L12 12M24 25V8M50 48L76 25M76 25L88 12M76 25V8M50 48V8"/></g>}
 {id===4&&seq(55).map(i=>{const r=Math.sqrt(i/55);return <circle key={i} className="zk-drift" style={{animationDelay:(i%11)*-.35+'s'}} cx={50+Math.cos(i*2.399)*r*38} cy={50+Math.sin(i*2.399)*r*28} r={1.2+i%4*.7} fill="currentColor" stroke="none" opacity={.2+.65*(1-r)}/>})}
 {id===5&&<path className="zk-zig" d="M7 72L18 28 29 72 40 28 51 72 62 28 73 72 84 28 95 72"/>}
 {id===6&&a.map((v,i)=><path key={i} className="zk-ray" style={{animationDelay:i*.12+'s'}} d={'M'+(50+Math.cos(v)*13)+' '+(50+Math.sin(v)*13)+' L'+(50+Math.cos(v)*43)+' '+(50+Math.sin(v)*43)}/>)}
 {id===7&&<g className="zk-weave"><path d="M26 8C-5 38 105 63 74 92M74 8C105 38 -5 63 26 92"/></g>}
 {id===8&&['12,12 43,9 39,42 9,39','57,10 91,17 85,42 55,35','10,56 39,53 45,90 13,86','57,54 91,56 88,90 54,88'].map((p,i)=><polygon key={i} className="zk-fragment" style={{animationDelay:i*.22+'s'}} points={p} fill="currentColor" fillOpacity=".08"/>)}
 {id===9&&[8,25,42,58,75,92].map((x,i)=><path key={x} className="zk-join" style={{animationDelay:i*.12+'s'}} d={'M'+x+' 10 Q'+x+' 53 50 91'}/>)}
 {id===10&&[18,34,50,66,82].map((y,i)=><path key={y} className="zk-slide" style={{animationDelay:i*.4+'s'}} d={'M12 '+y+'H88'}/>)}
 {id===11&&<><path d="M50 50C-8 -18 -8 118 50 50C108 -18 108 118 50 50"/><circle r="3" fill="currentColor" stroke="none"><animateMotion dur="7s" repeatCount="indefinite" path="M50 50C-8 -18 -8 118 50 50C108 -18 108 118 50 50"/></circle></>}
 </g></svg>
}
