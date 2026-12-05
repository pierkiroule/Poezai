import type {Poem} from './zaikuCorpus';
export type Memory=Poem&{stage:number;due:number;interval:number;harvested:boolean;reviews:number;last:number};
const DAY=86400000;
export const intervals=[1,3,7,15,30,60,90,180];
export function newMemory(p:Poem):Memory{return {...p,stage:0,due:0,interval:0,harvested:false,reviews:0,last:0}}
export function loadMemory():Memory[]{try{const newer=localStorage.getItem('bonzaiku-memory-v2');const items=JSON.parse(newer??localStorage.getItem('bonzaiku-v1')??'[]');if(!Array.isArray(items))return [];return items.filter(p=>p&&typeof p.id==='string'&&typeof p.text==='string'&&typeof p.author==='string').map(p=>({...newMemory(p),...p,stage:Math.max(0,Math.min(3,Number(p.stage)||0)),due:Number(p.due)||0,interval:Number(p.interval)||0,reviews:Number(p.reviews)||0,last:Number(p.last)||0,harvested:!!p.harvested}))}catch{return []}}
export function learn(p:Memory,now=Date.now()):Memory{return {...p,stage:Math.min(3,p.stage+1),last:now}}
export function harvest(p:Memory,now=Date.now()):Memory{return {...p,stage:3,harvested:true,interval:1,due:now+DAY,last:now}}
export function review(p:Memory,success:boolean,now=Date.now()):Memory{const old=intervals.indexOf(p.interval);const interval=success?intervals[Math.min(intervals.length-1,Math.max(0,old+1))]:1;return {...p,interval,due:now+interval*DAY,last:now,reviews:p.reviews+(success?1:0)}}
export function normalize(s:string){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
export function correct(a:string,b:string){return normalize(a)===normalize(b)}
export function mastery(p:Memory,now=Date.now()){if(!p.harvested)return [0,20,45,65][p.stage]||0;const level=Math.max(0,intervals.indexOf(p.interval));const base=65+level*5;const late=Math.max(0,now-p.due)/DAY;return Math.round(Math.max(25,base*Math.exp(-late/Math.max(1,p.interval*2))))}
export function shuffle<T>(arr:T[]):T[]{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function exercise(p:Memory,stage:number){const lines=p.text.split('\n').filter(Boolean);const words=p.text.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)||[];const candidates=words.filter(w=>w.length>=4);const missing=shuffle(candidates)[0]||words[0]||'';const line=shuffle(lines)[0]||'';const idx=p.text.indexOf(missing);return {lines,missing,masked:idx<0?p.text:p.text.slice(0,idx)+'_____ '+p.text.slice(idx+missing.length),ordered:shuffle(lines.map((text,id)=>({text,id}))),line,stage}}
