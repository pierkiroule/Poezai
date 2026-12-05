import {encounters} from './resonanceAI';
import {grounded} from './sensitivePoetry';
export type Node={id:string;parent:string|null;text:string;op:number;created:number;own?:boolean;graft?:string};
export type Tree={id:string;origin:string;name:string;nodes:Node[];created:number;lineage:string[]};
export type Mind={weights:number[];edges:Record<string,number>;seen:string[];words:Record<string,number>};
export type Garden={trees:Tree[];mind:Mind;active:string|null};
export type Idea={text:string;op:number;links:string[];quality:number};
export const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export const blank=():Mind=>({weights:Array(8).fill(0),edges:{},seen:[],words:{}});
export const gardenKey='poezai-genesis-v1';
export const norm=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const stop=new Set('une un des de du la le les l d et qui que dans sur sous au aux en à par pour sans son sa ses ce ces se comme avec encore tout même est sont plus très cette cet'.split(' ').map(norm));
export const tokens=(s:string)=>[...new Set((s.toLowerCase().match(/[\p{L}]+/gu)||[]).filter(w=>w.length>2&&!stop.has(norm(w))).map(norm))];
export const ops=['Correspondance','Métamorphose','Synesthésie','Personnification','Temps sensible','Inversion','Changement d’échelle','Paradoxe'];
const edge=(a:string,b:string)=>[a,b].sort().join('|');
export function reinforce(m:Mind,parent:string,idea:Idea,sign=1):Mind{
 const weights=[...m.weights];if(idea.op>=0&&idea.op<8)weights[idea.op]=Math.max(-2,Math.min(3,(weights[idea.op]||0)+sign*.16));
 const edges={...m.edges},words={...m.words};const p=tokens(parent),q=tokens(idea.text);for(const x of q){words[x]=Math.max(0,(words[x]||0)+sign);for(const y of p){if(x===y)continue;const k=edge(x,y);edges[k]=Math.max(-2,Math.min(5,(edges[k]||0)+sign*.25));}}
 const keys=Object.keys(edges);if(keys.length>6000){keys.sort((a,b)=>Math.abs(edges[b])-Math.abs(edges[a])).slice(6000).forEach(k=>delete edges[k])}
 return {weights,edges,words,seen:[...m.seen,norm(idea.text)].slice(-1000)};
}
const simple=(text:string,op:number,links:string[]=[],quality=1):Idea=>({text,op,links,quality});
export function generate(tree:Tree,node:Node,m:Mind,graft?:Node,round=0):Idea[]{
 const excluded=new Set(tree.nodes.map(n=>norm(n.text)));
 const recent=new Set(m.seen.slice(-200));
 const pool:Idea[]=grounded(node.text,tree.origin,graft?.text);
 const e=encounters.find(e=>e.detail===node.text);
 if(e&&!graft)for(const o of e.options)pool.push(simple(o.text,[0,6,2,3,1,4,5,0][o.op]??0,tokens(o.text),8.8));
 const unique=[...new Map(pool.filter(x=>!excluded.has(norm(x.text))).map(x=>[norm(x.text),x])).values()];
 const anchor=tokens(node.text+(graft?' '+graft.text:''));
 const rank=unique.map(x=>{const ts=tokens(x.text);let learned=0;for(const p of anchor)for(const q of ts)learned+=m.edges[edge(p,q)]||0;
 return {x,score:x.quality+Math.max(-.35,Math.min(.35,learned*.035))+(m.weights[x.op]||0)*.06-(recent.has(norm(x.text))?.6:0)}}).sort((a,b)=>b.score-a.score);
 // Cycle through a stable ranked set instead of random word mixtures.
 const start=(round*3)%Math.max(1,rank.length);
 const ordered=[...rank.slice(start),...rank.slice(0,start)];
 const chosen:Idea[]=[];for(const {x} of ordered){if(chosen.some(y=>norm(y.text)===norm(x.text)))continue;chosen.push(x);if(chosen.length===3)break}
 return chosen;
}
export function makeTree(seed:string):Tree{const id=uid();return {id,origin:seed,name:seed,nodes:[{id:uid(),parent:null,text:seed,op:-1,created:Date.now()}],created:Date.now(),lineage:[]}}
export const seeds=encounters.map(e=>e.detail).concat(['Le craquement du pain','Le parfum de la terre après la pluie','Le reflet du soleil sur une cuillère','Le bruit des pas dans la neige','Une miette sur la table','La chaleur d’une pierre au soleil','Les rides d’une pomme','Un rideau qui danse','Une goutte au bord du robinet','Le parfum d’une vieille boîte']);
export function readGarden():Garden{try{const x=JSON.parse(localStorage.getItem(gardenKey)||'null');if(x&&Array.isArray(x.trees)&&Array.isArray(x.mind?.weights)&&x.mind.weights.length===8)return x}catch{}return {trees:[],mind:blank(),active:null}}
export function parseTree(v:any):Tree{if(!v||typeof v.id!=='string'||typeof v.origin!=='string'||typeof v.name!=='string'||v.origin.length>240||v.name.length>240||!Array.isArray(v.nodes)||v.nodes.length<1||v.nodes.length>500)throw Error('Format non reconnu');const seen=new Set<string>();const nodes:Node[]=v.nodes.map((n:any,i:number)=>{if(!n||typeof n.id!=='string'||seen.has(n.id)||typeof n.text!=='string'||!n.text.trim()||n.text.length>500||(i===0?n.parent!==null:typeof n.parent!=='string'||!seen.has(n.parent))||!Number.isInteger(n.op)||n.op< -1||n.op>7)throw Error('Branche invalide');seen.add(n.id);return {id:n.id,parent:n.parent,text:n.text,op:n.op,own:!!n.own,created:Number(n.created)||Date.now(),...(typeof n.graft==='string'?{graft:n.graft.slice(0,100)}:{})}});return {id:v.id,origin:v.origin,name:v.name,nodes,created:Number(v.created)||Date.now(),lineage:Array.isArray(v.lineage)?v.lineage.filter((x:any)=>typeof x==='string').slice(-30).map((x:string)=>x.slice(0,100)):[]}}
export function adopt(g:Garden,source:Tree):Garden{const t={...source,id:uid(),lineage:[...source.lineage,source.id].slice(-30)};let m=g.mind;for(const n of t.nodes){const p=t.nodes.find(x=>x.id===n.parent);if(p)m=reinforce(m,p.text,simple(n.text,n.op),.35)}return {trees:[...g.trees,t],mind:m,active:t.id}}
