import {hash,load as loadLegacy,seeds} from './life';
import {modules,moduleById} from './sensitivity';
export type Trace={id:string;module:string;answer:string;poem:string;date:string;seed:number};
export type Specimen={id:string;name:string;genes:number[];families:string[];hue:number;form:number;seed:number;turn:number;flowers:Trace[];parents?:string[]};
export type Garden={plants:Specimen[];active:string;seen:string[];compost:string[];welcomed:boolean;legacyPoems:string[]};
export const storageKey='poezai-sensitive-v1';
export const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export function specimen(name:string,genes:number[],families:string[],parents?:string[]):Specimen{const id=uid(),m=moduleById(families[0]);return{id,name,genes:[...genes],families:[...new Set(families)],hue:m.hue,form:m.form,seed:hash(genes.join(':')+families.join(':')+id),turn:0,flowers:[],parents}}
export function loadGarden():Garden{try{const raw=JSON.parse(localStorage.getItem(storageKey)||'null');if(raw&&Array.isArray(raw.plants)&&Array.isArray(raw.seen))return raw}catch{}
 const old=loadLegacy(),plants:Specimen[]=[];if(old.plant){const p=old.plant;plants.push({...specimen(p.name,p.genes,['perception']),id:p.id,hue:p.hue,turn:0})}
 let legacyPoems:string[]=[];try{const m=JSON.parse(localStorage.getItem('poezai-dialogue-v1')||'{}');legacyPoems=(m.flowers||[]).map((f:any)=>f.text).filter((t:any)=>typeof t==='string')}catch{}
 legacyPoems=[...new Set([...legacyPoems,...(old.plant?.history||[]),...old.archive.flatMap(p=>p.history)])];
 return {plants,active:plants[0]?.id||'',seen:[],compost:[],welcomed:false,legacyPoems}}
export function question(p:Specimen,skip=0){const t=p.turn+skip,m=moduleById(p.families[t%p.families.length]),idx=(Math.floor(t/p.families.length)+p.seed%m.prompts.length)%m.prompts.length;return {m,prompt:m.prompts[idx]}}
export function hybrid(a:Specimen,b:Specimen,name:string){const families=[...new Set([...a.families,...b.families])];const genes=[...new Set([...a.genes,...b.genes])].slice(0,3);while(genes.length<3)genes.push((genes[genes.length-1]+1)%seeds.length);const child=specimen(name,genes,families,[a.name,b.name]);return {...child,hue:(a.hue+b.hue)/2,form:(a.form+b.form+1)%8}}
export type Pollen={v:1;genes:number[];families:string[];hue:number;form:number;seed:number};
export function pollen(p:Specimen):Pollen{return{v:1,genes:p.genes,families:p.families,hue:p.hue,form:p.form,seed:p.seed}}
export function pack(p:Pollen){return btoa(JSON.stringify(p)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
export function unpack(s:string):Pollen{const token=s.trim().split('#pollen=')[1]||s.trim();if(token.length>4000)throw Error();const x=JSON.parse(atob(token.replace(/-/g,'+').replace(/_/g,'/')));if(x.v!==1||!Array.isArray(x.genes)||x.genes.length!==3||!x.genes.every((n:any)=>Number.isInteger(n)&&n>=0&&n<seeds.length)||!Array.isArray(x.families)||!x.families.length||x.families.length>12||!x.families.every((id:any)=>modules.some(m=>m.id===id))||!Number.isFinite(x.hue)||x.hue<0||x.hue>=360||!Number.isInteger(x.form)||x.form<0||x.form>7||!Number.isSafeInteger(x.seed)||x.seed<0||x.seed>4294967295)throw Error();return x}
