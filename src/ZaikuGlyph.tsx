import React from 'react';
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const TAU=Math.PI*2;
const path=(n:number,point:(t:number)=>number[])=>seq(n).map((i)=>{const p=point(i/(n-1));return (i?'L':'M')+p.map(x=>x.toFixed(2)).join(' ')}).join(' ');
const polar=(r:number,a:number)=>[50+r*Math.cos(a),50+r*Math.sin(a)];
const delay=(i:number,period=.22)=>({animationDelay:(-i*period)+'s'} as React.CSSProperties);
const spiral=path(180,t=>polar(2+42*t,t*TAU*2.7));
const loop='M50 50 C5 0 0 94 50 50 C100 6 95 100 50 50';
function branches(x:number,y:number,a:number,length:number,depth:number):{d:string;depth:number}[]{
 const ex=x+Math.sin(a)*length,ey=y-Math.cos(a)*length;
 const result=[{d:'M'+x+' '+y+' Q'+(x+Math.sin(a)*length*.35)+' '+(y-length*.6)+' '+ex+' '+ey,depth}];
 if(depth>0)for(const side of [-1,1])result.push(...branches(ex,ey,a+side*.49,length*.65,depth-1));
 return result;
}
const tree=branches(50,91,0,29,4);
const wave=(k:number)=>path(90,t=>[7+86*t,19+k*10.4+Math.sin(t*TAU*1.35+k*.35)*7]);
export default function ZaikuGlyph({id,large=false,growth=0}:{id:number;large?:boolean;growth?:number}){
 return <svg className={'zk-glyph zk-glyph-'+id+(large?' zk-large':'')} viewBox="0 0 100 100" aria-hidden="true" style={{'--growth':growth} as React.CSSProperties}>
 <g fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
 {id===0&&<g className="pg-spiral">{seq(7).map(i=><path key={i} d={spiral} transform={'rotate('+(i*TAU/7*180/Math.PI)+' 50 50)'} opacity={.24+i*.085} strokeWidth=".85"/>)}<path className="pg-flow" d={spiral} pathLength="100" strokeWidth="1.7"/></g>}
 {id===1&&<>{seq(9).map(i=><circle key={i} className="pg-ring" cx="50" cy="50" r={5+i*4.5} style={delay(i,.62)} strokeWidth=".9" opacity={.85-i*.045}/>)}<circle cx="50" cy="50" r="1.8" fill="currentColor" stroke="none"/></>}
 {id===2&&<>{seq(7).map(i=><path key={i} className="pg-wave" d={wave(i)} style={delay(i,.35)} opacity={.6+Math.sin(i/6*Math.PI)*.35}/>)}</>}
 {id===3&&<>{tree.map((p,i)=><path key={i} className="pg-branch" d={p.d} pathLength="100" strokeWidth={.55+p.depth*.27} style={delay(4-p.depth,.55)}/>)}</>}
 {id===4&&<>{seq(70).map(i=>{const r=Math.sqrt((i+.5)/70),a=i*2.399963;return <g className="pg-mist" key={i} style={delay(i%13,.49)}><circle cx={50+Math.cos(a)*r*40} cy={50+Math.sin(a)*r*31} r={.7+(i%5)*.24} fill="currentColor" stroke="none" opacity={.26+.7*(1-r)}/></g>})}</>}
 {id===5&&<>{seq(7).map(i=><path key={i} className="pg-ridge" d={path(13,t=>[7+t*86,50+(Math.round(t*12)%2?1:-1)*(8+i*4.3)])} style={delay(i,.28)} opacity={.32+i*.09}/>)}</>}
 {id===6&&<><circle cx="50" cy="50" r="7" strokeWidth=".7" opacity=".6"/>{seq(36).map(i=>{const a=i*TAU/36;const p=polar(10+i%3,a),q=polar(34+i%4*3,a);return <path key={i} className="pg-ray" d={'M'+p.join(' ')+'L'+q.join(' ')} pathLength="100" style={delay(i,.11)} strokeWidth=".9"/>})}</>}
 {id===7&&<>{seq(8).map(i=><path key={i} className="pg-weave" d={path(100,t=>[50+(14+i%4*3.3)*Math.sin(t*TAU*1.25+(i<4?0:Math.PI))+((i%4)-1.5)*3,8+t*84])} style={delay(i,.44)} opacity={.45+(i%4)*.14}/>)}</>}
 {id===8&&<>{['12,12 43,9 39,42 9,39','57,10 91,17 85,42 55,35','10,56 39,53 45,90 13,86','57,54 91,56 88,90 54,88'].map((p,i)=><g key={i} className={'pg-piece pg-piece-'+i} style={delay(i,.7)}>{seq(4).map(j=><polygon key={j} points={p} transform={`translate(${(i%2?73:27)*(j*.13)} ${(i<2?26:73)*(j*.13)}) scale(${1-j*.13})`} opacity={1-j*.18} strokeWidth=".8"/>)}</g>)}</>}
 {id===9&&<>{seq(15).map(i=>{const x=7+i*86/14;return <path key={i} className="pg-converge" d={`M${x} 9 C${x} 52 50 58 50 91`} pathLength="100" style={delay(i,.17)} strokeWidth=".85" opacity={.42+(i%3)*.2}/>})}<circle cx="50" cy="91" r="2" fill="currentColor" stroke="none"/></>}
 {id===10&&<>{seq(12).map(i=><path key={i} className="pg-parallel" d={`M10 ${10+i*7.2} H90`} pathLength="100" style={delay(i,.35)} strokeWidth=".9"/>)}</>}
 {id===11&&<>{seq(6).map(i=><path key={i} d={path(140,t=>[50+(25+i*2.7)*Math.sin(t*TAU),50+(13+i*1.7)*Math.sin(t*TAU*2)])} strokeWidth=".8" opacity={.4+i*.1}/>)}<path className="pg-loop" d={loop} pathLength="100" strokeWidth="2"/></>}
 </g></svg>
}
