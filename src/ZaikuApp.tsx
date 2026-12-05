import React,{useState,useEffect,useMemo} from 'react';
import type {Seed} from './ZaikuTree';
const Tree=React.lazy(()=>import('./ZaikuTree'));
function hash(s:string){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
class TreeBoundary extends React.Component<React.PropsWithChildren,{error:string}>{
 state={error:''};
 static getDerivedStateFromError(e:unknown){return {error:e instanceof Error?e.message:String(e)}}
 render(){return this.state.error?<div role="alert" style={{padding:24,textAlign:'center'}}><p>Le moteur 3D n'a pas démarré.</p><small>{this.state.error}</small><p>Les haïkus restent accessibles.</p><button onClick={()=>this.setState({error:''})}>Réessayer</button></div>:this.props.children}
}
import './zaiku.css';
const KEY='bonzaiku-v1';
const initial:Seed[]=[];
const sample:Seed[]=[
{id:'demo-1',text:'Sur le vieux bassin\nune feuille tourne encore\nle vent est parti',author:'Le BonZaïku · texte original'},
{id:'demo-2',text:'Au bord du sentier\nune goutte de lumière\ndans le creux d’une feuille',author:'Le BonZaïku · texte original'},
{id:'demo-3',text:'La nuit s’éclaircit\nun oiseau dans le silence\nremue le matin',author:'Le BonZaïku · texte original'},
{id:'demo-4',text:'Sous le ciel de pluie\nla mousse garde en secret\nun morceau d’été',author:'Le BonZaïku · texte original'},
{id:'demo-5',text:'Un souffle d’hiver\ndans les branches immobiles\nle ciel se repose',author:'Le BonZaïku · texte original'},
{id:'demo-6',text:'Dans l’herbe du soir\nle dernier rayon se pose\nsur un brin de vent',author:'Le BonZaïku · texte original'},
{id:'demo-7',text:'Au matin sans bruit\nla lumière ouvre les yeux\nsur le vieux chemin',author:'Le BonZaïku · texte original'},
{id:'demo-8',text:'Une fleur tombée\nau milieu de l’eau tranquille\nle ciel se déplace',author:'Le BonZaïku · texte original'},
{id:'demo-9',text:'Sous la lune pâle\nles pierres gardent la chaleur\ndu soleil absent',author:'Le BonZaïku · texte original'}
];
function load():Seed[]{try{const s=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(s)?s.filter(x=>typeof x.id==='string'&&typeof x.text==='string'&&typeof x.author==='string'):initial}catch{return initial}}
function draw(seeds:Seed[]){const available=sample.filter(s=>!seeds.some(x=>x.id===s.id));return [...available].sort(()=>Math.random()-.5).slice(0,3)}
export default function ZaikuApp(){
 const [seeds,S]=useState(load),[pulse,P]=useState(0),[mode,M]=useState<'tree'|'water'|'write'|'read'|'prune'>('tree'),[choices,C]=useState<Seed[]>([]),[lines,L]=useState(['','','']),[selected,D]=useState<string|null>(null),[notice,N]=useState('');
 const current=seeds.find(x=>x.id===selected);
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(seeds))}catch{N('Stockage local indisponible.')}},[seeds]);
 const treeSeeds=useMemo(()=>seeds,[seeds]);
 function water(){C(draw(seeds));P(v=>v+1);M('water');N('')}
 function plant(s:Seed){S(a=>a.some(x=>x.id===s.id)?a.map(x=>x.id===s.id?s:x):[...a,s]);P(v=>v+1);M('tree');N('Une nouvelle floraison rejoint ton BonZaïku.')}
 function write(s?:Seed){D(s?.id||null);L(s?s.text.split('\n').slice(0,3):['','','']);M('write');N('')}
 function save(){const text=lines.map(x=>x.trim()).join('\n');if(lines.length!==3||lines.some(x=>!x.trim()))return;plant({id:current?.own?current.id:'own-'+Date.now()+'-'+hash(text),text,author:'Mon haïku',own:true})}
 async function share(s:Seed){const text=s.text+'\n— '+s.author+(s.source?'\n'+s.source:'');try{if(navigator.share)await navigator.share({title:'Une fleur de mon BonZaïku',text});else{await navigator.clipboard.writeText(text);N('Haïku copié.')}}catch{N('Partage non effectué.')} }
 function open(id:string){D(id);M('read');P(v=>v+1)}
 return <main className="zaiku"><header><div><h1>Le Bon<span>Zaïku</span> <i>•°</i></h1><p>Prends soin du BonZaïku qui résonne pour toi.</p></div><button className="zaiku-count" onClick={()=>{D(null);M('read')}} aria-label="Voir les haïkus">{seeds.length} <small>haïkus</small></button></header>
 <section className="zaiku-stage"><TreeBoundary><React.Suspense fallback={<p>Éveil du BonZaïku…</p>}><Tree seeds={treeSeeds} pulse={pulse} onRead={open}/></React.Suspense></TreeBoundary><div className="zaiku-instruction">Glisse pour tourner · pince pour zoomer</div></section>
 <nav className="zaiku-nav"><button onClick={water}><span>♧</span>Arroser</button><button onClick={()=>write()}><span>✎</span>Semer</button><button onClick={()=>{D(null);M('prune')}}><span>✂</span>Tailler</button><button onClick={()=>{D(null);M('read')}}><span>◎</span>Contempler</button></nav>
 {mode!=='tree'&&<div className="zaiku-overlay" onClick={()=>M('tree')}><section className="zaiku-panel" onClick={e=>e.stopPropagation()}><button className="zaiku-close" aria-label="Fermer" onClick={()=>M('tree')}>×</button>
 {mode==='water'&&<><h2>Arroser</h2><p>Quel haïku résonne pour toi ?</p>{choices.map(s=><button className="zaiku-verse" key={s.id} onClick={()=>plant(s)}><span>{s.text}</span><small>{s.author}</small></button>)}{!choices.length&&<p>Tu as rencontré toutes les graines de cette première bibliothèque. Sème maintenant tes propres mots.</p>}<button className="zaiku-quiet" onClick={()=>M('tree')}>Aucun pour le moment</button></>}
 {mode==='write'&&<><h2>Semer un haïku</h2><p>Un instant. Trois lignes. Tes mots.</p><div className="zaiku-writing">{[0,1,2].map(i=><input key={i} maxLength={160} value={lines[i]||''} placeholder={['Premier vers…','Deuxième vers…','Troisième vers…'][i]} onChange={e=>L(a=>a.map((v,j)=>j===i?e.target.value:v))}/>)}</div><button className="zaiku-primary" disabled={lines.length!==3||lines.some(x=>!x.trim())} onClick={save}>Faire fleurir</button></>}
 {(mode==='read'||mode==='prune')&&<><h2>{mode==='prune'?'Tailler':'Contempler'}</h2><p>{mode==='prune'?'Retire un haïku qui ne résonne plus.':'Les haïkus qui habitent ton arbre.'}</p>{!seeds.length&&<p>Ton BonZaïku attend sa première rencontre.</p>}{(current&&mode==='read'?[current]:seeds).map(s=><article key={s.id} className="zaiku-verse"><span>{s.text}</span><small>{s.author}</small>{s.source&&<a href={s.source} target="_blank" rel="noreferrer">Source</a>}<div className="zaiku-actions">{mode==='prune'?<button onClick={()=>{if(confirm('Retirer ce haïku de ton arbre ?')){S(a=>a.filter(x=>x.id!==s.id));P(v=>v+1);N('Une branche a été taillée.')}}}>Retirer</button>:<><button onClick={()=>share(s)}>Offrir</button>{s.own&&<button onClick={()=>write(s)}>Modifier</button>}</>}</div></article>)}{current&&mode==='read'&&<button className="zaiku-quiet" onClick={()=>D(null)}>Tous mes haïkus</button>}</>}
 </section></div>}
 <footer role="status">{notice||'Un arbre de mots, au rythme de tes résonances.'}</footer></main>
}
