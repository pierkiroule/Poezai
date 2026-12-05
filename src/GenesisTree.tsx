import React,{useMemo} from 'react';
import type {Tree,Node} from './genesis';
const palette=['#759b83','#b2885f','#6397a5','#af8c98','#a4a674','#7384a4','#c4a66d','#826e96'];
function hash(s:string){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function rng(s:number){return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
export default function GenesisTree({tree,active,select,mini=false}:{tree:Tree;active?:string;select?:(id:string)=>void;mini?:boolean}){
 const nodes=tree.nodes;
 const layout=useMemo(()=>{const kids=new Map<string,Node[]>();for(const n of nodes){if(n.parent)kids.set(n.parent,[...(kids.get(n.parent)||[]),n])}const sizes=new Map<string,number>(),depths=new Map<string,number>();function size(n:Node,d:number):number{depths.set(n.id,d);const k=kids.get(n.id)||[];const s=k.length?k.reduce((a,b)=>a+size(b,d+1),0):1;sizes.set(n.id,s);return s}if(!nodes.length)return [];size(nodes[0],0);const maxDepth=Math.max(1,...depths.values());const pts:{n:Node;x:number;y:number;depth:number;leaf:boolean}[]=[];function place(n:Node,l:number,r:number){const d=depths.get(n.id)||0;const k=kids.get(n.id)||[],rand=rng(hash(n.id));const x=d===0?180:Math.max(28,Math.min(332,((l+r)/2)+(rand()-.5)*Math.min(20,r-l)));const y=d===0?267:245-d/(maxDepth+1)*200+(rand()-.5)*12;pts.push({n,x,y,depth:d,leaf:!k.length});let at=l;for(const child of k){const w=(r-l)*(sizes.get(child.id)||1)/(sizes.get(n.id)||1);place(child,at,at+w);at+=w}}place(nodes[0],32,328);return pts},[nodes]);
 const map=new Map(layout.map(p=>[p.n.id,p]));const root=layout[0];if(!root)return null;
 return <svg className={'gen-tree '+(mini?'mini':'')} viewBox="0 0 360 310" role={mini?'img':'group'} aria-label={'Poezaï : '+tree.name}>
 <defs><radialGradient id={'paper'+tree.id}><stop offset="0" stopColor="#e9e9d8"/><stop offset="1" stopColor="#f7f2e7" stopOpacity="0"/></radialGradient></defs>
 <ellipse cx="180" cy="145" rx="162" ry="139" fill={'url(#paper'+tree.id+')'} opacity=".65"/>
 <ellipse cx="180" cy="278" rx="62" ry="8" fill="#6d7561" opacity=".12"/>
 <path d="M121 265 Q180 279 239 265 L227 289 Q180 304 133 289Z" fill="#637d75" opacity=".88"/><ellipse cx="180" cy="265" rx="59" ry="9" fill="#676750"/><ellipse cx="180" cy="264" rx="49" ry="6" fill="#a2a082"/>
 {layout.filter(p=>p.n.parent).map(p=>{const a=map.get(p.n.parent!)!;const w=Math.max(.65,5-p.depth*1.1);return <path key={p.n.id} className="gen-branch" d={`M${a.x} ${a.y} C${a.x+(p.x-a.x)*.18} ${a.y-22},${p.x} ${p.y+28},${p.x} ${p.y}`} fill="none" stroke="#776851" strokeWidth={w} strokeLinecap="round" opacity=".8"/>})}
 {layout.map(p=>{const color=palette[Math.max(0,p.n.op)%8],r=rng(hash(p.n.id)),isRoot=p.depth===0,selected=active===p.n.id;return <g key={p.n.id} className={'gen-bloom '+(selected?'selected':'')} role={mini?undefined:'button'} tabIndex={mini?undefined:0} aria-label={mini?undefined:p.n.text} onClick={mini?undefined:()=>select?.(p.n.id)} onKeyDown={mini?undefined:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select?.(p.n.id)}}}>
 {!isRoot&&Array.from({length:p.leaf?15:7},(_,i)=>{const a=r()*Math.PI*2,dist=5+r()*20;return <ellipse key={i} cx={p.x+Math.cos(a)*dist} cy={p.y+Math.sin(a)*dist*.65} rx={4+r()*6} ry={2+r()*4} transform={`rotate(${a*180/Math.PI} ${p.x+Math.cos(a)*dist} ${p.y+Math.sin(a)*dist*.65})`} fill={color} opacity={.22+r()*.4} stroke={color} strokeWidth=".35"/>})}
 {selected&&<circle cx={p.x} cy={p.y} r="18" fill="none" stroke="#a27949" strokeDasharray="2 4" strokeWidth="1.5"/>}
 <circle cx={p.x} cy={p.y} r={isRoot?6:3.5} fill={isRoot?'#9b7955':color}/><circle cx={p.x} cy={p.y} r="22" fill="transparent"/>
 </g>})}
 </svg>
}
