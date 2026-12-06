import React,{useState} from 'react';
import ZaikuGlyph from './ZaikuGlyph';
import {drifts,type Drift} from './hypnopoetic';
import {cardPDF,downloadPDF,type CardData} from './zaikuCard';
import './resonant.css';
import './odyssey.css';

const TOTAL=7, KEY='poezai-odyssey-v1';
const names=['Les retours','Les empreintes','Les vagues','Les chemins','Les brumes','Les reliefs','Les rayons','Les croisements','Les éclats','Les rencontres','Les voisins','Les cycles'];
const links=[[11,1,3,7,2],[6,0,9,8,2],[11,4,7,5,0],[6,9,8,0,10],[2,8,9,6,7],[2,8,10,3,7],[3,1,8,10,9],[9,10,3,5,0],[4,5,7,1,10],[7,3,4,6,1],[7,9,5,2,11],[0,2,10,1,3]];
type Phase='home'|'doors'|'reading'|'suspension'|'act'|'echo'|'find'|'reward'|'complete';
type Card={id:string;driftId:string;card:CardData;trace:string;status:'lived'|'later';date:number};
type Run={id:string;cards:Card[];options:number[];current:string|null;index:number;phase:Phase;trace:string;status:'lived'|'later'};
type Store={run:Run|null;archive:Run[];history:string[]};
type Legacy={id:string;glyph:number;text:string;card?:CardData;driftId?:string};
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const fresh=():Run=>({id:uid(),cards:[],options:Array.from({length:12},(_,i)=>i),current:null,index:0,phase:'doors',trace:'',status:'later'});
function load():Store{try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&Array.isArray(x.archive)&&Array.isArray(x.history)&&(!x.run||Array.isArray(x.run.cards)))return x}catch{}return {run:null,archive:[],history:[]}}
function oldCards():Legacy[]{try{const x=JSON.parse(localStorage.getItem('poezai-resonant-v1')||'[]');return Array.isArray(x)?x.filter(e=>e&&typeof e.text==='string'&&Number.isInteger(e.glyph)&&e.glyph>=0&&e.glyph<12):[]}catch{return []}}
const shuffle=<T,>(a:T[])=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function chooseDrift(glyph:number,run:Run,history:string[]):Drift{
 const family=drifts.filter(d=>d.glyph===glyph);
 const used=new Set(run.cards.map(c=>c.driftId));
 const pool=family.filter(d=>!used.has(d.id));
 const unseen=pool.filter(d=>!history.includes(d.id));
 return unseen.length?shuffle(unseen)[0]:[...(pool.length?pool:family)].sort((a,b)=>history.lastIndexOf(a.id)-history.lastIndexOf(b.id))[0];
}
function nextDoors(run:Run,history:string[]):number[]{
 const last=run.cards.at(-1)!.card.glyph,used=new Set(run.cards.map(c=>c.card.glyph));
 const candidates=shuffle(links[last]).filter(g=>!used.has(g));
 const rest=shuffle(Array.from({length:12},(_,i)=>i)).filter(g=>!used.has(g)&&!candidates.includes(g));
 const rank=(g:number)=>drifts.some(d=>d.glyph===g&&!history.includes(d.id))?0:1;
 return [...candidates.sort((a,b)=>rank(a)-rank(b)),...rest.sort((a,b)=>rank(a)-rank(b))].slice(0,3);
}
const palette=['#b5c8a9','#d9bd8f','#94beb9','#b8aacc','#e0b0a1','#a8c6dc','#d0ce98'];
function Constellation({cards,large=false}:{cards:Card[];large?:boolean}){
 const points=Array.from({length:TOTAL},(_,i)=>{const a=i*Math.PI*2/TOTAL-Math.PI/2;return [150+Math.cos(a)*109,150+Math.sin(a)*109]});
 return <svg className={'od-constellation'+(large?' od-large':'')} viewBox="0 0 300 300" role="img" aria-label={cards.length+' cartes sur sept'}>
 <circle cx="150" cy="150" r="132" fill="none" stroke="#799589" strokeOpacity=".25"/>
 <circle cx="150" cy="150" r="109" fill="none" stroke="#799589" strokeDasharray="2 7" strokeOpacity=".5"/>
 {cards.length>1&&<polyline points={points.slice(0,cards.length).map(p=>p.join(',')).join(' ')+(cards.length===TOTAL?' '+points[0].join(','):'')} fill="none" stroke="#d6c6a2" strokeWidth="1.5" opacity=".8"/>}
 {points.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={cards[i]?23:5} fill={cards[i]?'#213c37':'#688278'} stroke={cards[i]?palette[i]:'#688278'} strokeWidth="1.1"/>{cards[i]&&<g transform={'translate('+(x-19)+','+(y-19)+')'} color={palette[i]}><svg width="38" height="38" viewBox="0 0 100 100" className="od-star-glyph"><ZaikuGlyph id={cards[i].card.glyph}/></svg></g>}</g>)}
 <text x="150" y="146" textAnchor="middle" fill="#efe9d8" fontFamily="Georgia" fontSize="30">{cards.length} / 7</text></svg>
}
function CardFace({card,number}:{card:CardData;number?:number}){return <article className="od-card-face"><span className="od-card-brand">Poezaï •° {number&&<small>· {String(number).padStart(2,'0')}</small>}</span><div className="od-card-glyph"><ZaikuGlyph id={card.glyph}/></div><h2>{card.title}</h2><div className="od-verse">{card.zaiku.map((line,i)=><p key={i}>{line}</p>)}</div>{card.rendezvous&&<p className="od-card-echo">{card.rendezvous}</p>}</article>}
export default function ResonantApp(){
 const [store,setStore]=useState<Store>(load),[view,V]=useState<'play'|'collection'|'about'>('play'),[notice,N]=useState(''),[still,M]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches),[selected,S]=useState<Card|null>(null),[legacy]=useState(oldCards);
 const run=store.run,phase=run?.phase||'home',drift=drifts.find(d=>d.id===run?.current);
 const all=[...store.archive.flatMap(r=>r.cards),...(run?.cards||[])];
 const unique=[...new Map(all.map(c=>[c.driftId,c])).values()];
 function commit(next:Store){try{localStorage.setItem(KEY,JSON.stringify(next));N('')}catch{N('Sauvegarde locale indisponible : garde cette page ouverte.')}setStore(next)}
 function change(patch:Partial<Run>){if(run)commit({...store,run:{...run,...patch}})}
 function start(){if(run&&run.phase!=='complete'&&!confirm('Commencer une nouvelle odyssée ? Tes cartes déjà cueillies seront gardées.'))return;commit({...store,archive:run&&run.cards.length?[...store.archive,run]:store.archive,run:fresh()});V('play')}
 function begin(glyph:number){if(!run||!run.options.includes(glyph)||run.phase!=='doors')return;const d=chooseDrift(glyph,run,store.history);commit({...store,run:{...run,current:d.id,index:0,phase:'reading',trace:'',status:'later'},history:[...store.history,d.id].slice(-144)})}
 function advance(){if(!run||!drift)return;if(run.index+1<drift.passages.length)change({index:run.index+1});else change({phase:'suspension'})}
 function cueillir(){if(!run||!drift||!['find','echo'].includes(run.phase)||run.cards.some(c=>c.driftId===drift.id))return;const card:Card={id:uid(),driftId:drift.id,card:{glyph:drift.glyph,title:drift.title,zaiku:[...drift.zaiku],rendezvous:drift.rendezvous},trace:run.trace.trim(),status:run.status,date:Date.now()};change({cards:[...run.cards,card],phase:'reward'})}
 function onward(){if(!run)return;if(run.cards.length>=TOTAL)change({phase:'complete',current:null});else change({phase:'doors',current:null,index:0,options:nextDoors(run,store.history),trace:''})}
 async function pdf(card:CardData,offer=false){try{const file=await cardPDF(card);if(offer&&navigator.canShare?.({files:[file]})){await navigator.share({title:'Poezaï •°',files:[file]});return}downloadPDF(file);N('Carte prête à imprimer ou à offrir.')}catch(e){if((e as Error).name!=='AbortError')N('Export indisponible sur cet appareil.')}}
 const last=run?.cards.at(-1);
 const smallProgress=run&&<div className="od-progress" aria-label={run.cards.length+' cartes cueillies sur sept'}>{Array.from({length:TOTAL},(_,i)=><span key={i} className={i<run.cards.length?'collected':i===run.cards.length?'current':''}/>)}<small>{run.cards.length}/7</small></div>;
 return <main className={'od-app zk-app'+(still?' zk-still':'')}><header className="od-header"><button className="od-brand" onClick={()=>{V('play');S(null)}}>Poezaï <i>•°</i></button><button className="od-nav" onClick={()=>{V(view==='collection'?'play':'collection');S(null);N('')}}>{view==='collection'?'Mon odyssée':'Mon herbier'} <span>{unique.length}</span></button></header>
 {view==='play'&&<section className="od-play">
 {phase==='home'&&<div className="od-home"><p className="od-kicker">UN JEU DE CONTEMPLATION HYPNOPOÉTIQUE</p><h1>Les petits riens<br/>qui changent tout.</h1><div className="od-orbit"><div/><div/><div/><ZaikuGlyph id={0}/></div><button className="od-primary" onClick={start}>Commencer <span>→</span></button></div>}
 {run&&phase!=='home'&&smallProgress}
 {run&&phase==='doors'&&<div className="od-scene"><h1>Choisis une porte.</h1><div className={'od-doors'+(run.options.length===3?' od-three':'')}>{run.options.map(g=><button key={g} onClick={()=>begin(g)}><ZaikuGlyph id={g}/><strong>{names[g]}</strong></button>)}</div></div>}
 {run&&drift&&phase==='reading'&&<div className="od-scene"><button className="od-contemplate" onClick={advance} aria-label="Poursuivre la contemplation"><div className="od-living-form" style={{"--bloom":.78+run.index*.035} as React.CSSProperties}><ZaikuGlyph id={drift.glyph}/></div><p key={drift.id+run.index} aria-live="polite">{drift.passages[run.index]}</p></button><div className="od-dots">{drift.passages.map((_,i)=><span key={i} className={i<=run.index?'active':''}/>)}</div><button className="od-primary" onClick={advance}>{run.index===drift.passages.length-1?'Laisser résonner':'Poursuivre'} <span>→</span></button><button className="od-subtle" disabled={!run.index} onClick={()=>change({index:Math.max(0,run.index-1)})}>← Précédent</button></div>}
 {run&&drift&&phase==='suspension'&&<div className="od-scene"><div className="od-contemplate"><div className="od-living-form"><ZaikuGlyph id={drift.glyph}/></div><p>{drift.suspension}</p></div><button className="od-primary" onClick={()=>change({phase:'act'})}>Découvrir ma quête <span>→</span></button></div>}
 {run&&drift&&phase==='act'&&<div className="od-scene"><h1>À vivre.</h1><div className="od-act"><ZaikuGlyph id={drift.glyph}/><div className="od-verse">{drift.zaiku.map((t,i)=><p key={i}>{t}</p>)}</div></div><button className="od-primary" onClick={()=>change({phase:'echo',status:'lived'})}>C’est fait</button><button className="od-secondary" onClick={()=>change({phase:'echo',status:'later'})}>Plus tard</button></div>}
 {run&&drift&&phase==='echo'&&<div className="od-scene"><div className="od-contemplate od-echo"><div className="od-living-form"><ZaikuGlyph id={drift.glyph}/></div><p>{drift.rendezvous}</p></div><details className="od-optional"><summary>Garder une trace (facultatif)</summary><textarea value={run.trace} maxLength={500} onChange={e=>change({trace:e.target.value})} placeholder="Quelques mots…" aria-label="Trace personnelle facultative"/></details><button className="od-primary" onClick={cueillir}>Cueillir ma carte <span>✧</span></button></div>}
 {run&&drift&&phase==='find'&&<div className="od-scene"><h1>Une petite trace.</h1><div className="od-mini-glyph"><ZaikuGlyph id={drift.glyph}/></div><textarea value={run.trace} maxLength={500} onChange={e=>change({trace:e.target.value})} placeholder="Ce qui me revient, peut-être…" aria-label="Trace personnelle facultative"/><button className="od-primary" onClick={cueillir}>Cueillir ma carte Poezaï <span>✧</span></button></div>}
 {run&&phase==='reward'&&last&&<div className="od-scene od-reward"><CardFace card={last.card} number={run.cards.length}/><button className="od-primary" onClick={onward}>{run.cards.length===TOTAL?'Révéler ma constellation':'Continuer'} <span>→</span></button><div className="od-actions"><button onClick={()=>void pdf(last.card)}>Imprimer</button><button onClick={()=>void pdf(last.card,true)}>Offrir</button></div></div>}
 {run&&phase==='complete'&&<div className="od-scene"><h1>Ta constellation.</h1><Constellation cards={run.cards} large/><div className="od-final-strip">{run.cards.map(c=><button key={c.id} onClick={()=>{S(c);V('collection')}} aria-label={c.card.title}><ZaikuGlyph id={c.card.glyph}/></button>)}</div><button className="od-primary" onClick={start}>Rejouer <span>→</span></button><button className="od-secondary" onClick={()=>V('collection')}>Mes cartes</button></div>}
 </section>}
 {view==='collection'&&<section className="od-collection"><h1>Mon herbier.</h1><p className="od-muted">{unique.length} / {drifts.length} cartes</p>
 {selected?<><button className="od-secondary" onClick={()=>S(null)}>← Toutes mes cartes</button><CardFace card={selected.card}/>{selected.trace&&<p className="od-trace">{selected.trace}</p>}<div className="od-actions"><button onClick={()=>void pdf(selected.card)}>Imprimer</button><button onClick={()=>void pdf(selected.card,true)}>Offrir</button></div></>:<><div className="od-collection-grid">{drifts.map(d=>{const item=[...all].reverse().find(c=>c.driftId===d.id);return <button key={d.id} disabled={!item} className={item?'owned':'locked'} onClick={()=>item&&S(item)} aria-label={item?item.card.title:'Carte à découvrir'}><ZaikuGlyph id={d.glyph}/>{item&&<small>{item.card.title}</small>}</button>})}</div><h2>Mes odyssées</h2>{[...store.archive,...(run?[run]:[])].filter(r=>r.cards.length).reverse().map(r=><div key={r.id} className="od-memory"><Constellation cards={r.cards}/><div><strong>{r.cards.length===7?'Odyssée complète':'Chemin parcouru'}</strong><p>{r.cards.length} cartes</p>{r.cards.map(c=><button key={c.id} onClick={()=>S(c)}>{c.card.title}</button>)}</div></div>)}{legacy.length>0&&<><h2>Mes anciennes découvertes</h2>{legacy.map(e=><details key={e.id} className="od-legacy"><summary>{e.card?.title||e.text.split('\n')[0]}</summary><p>{e.text}</p>{e.card&&<button className="od-secondary" onClick={()=>void pdf(e.card!)}>Carte PDF</button>}</details>)}</>}</>}
 <button className="od-secondary" onClick={()=>{S(null);V('play')}}>Revenir à mon odyssée</button></section>}
 {view==='about'&&<section className="od-collection"><p className="od-kicker">LA DÉMARCHE</p><h1>Cultiver le merveilleux ordinaire.</h1><p>Poezaï relie le zaï, technique de culture du Sahel, et la patience du bonsaï. Chaque odyssée invite à regarder autrement les petites choses du monde, à vivre un geste poétique et à laisser émerger ses propres échos.</p><p>Sept quêtes à embranchements, 36 cartes à découvrir. Rien à réussir, aucun score, aucun compte. Les parcours et les traces restent sur cet appareil. Le jeu ne prétend ni interpréter ta personnalité ni soigner. Explore-le dans un endroit sûr, sans conduire.</p><button className="od-primary" onClick={()=>V('play')}>Revenir au jeu</button></section>}
 <p className="od-status" role="status">{notice}</p><footer className="od-footer"><button onClick={()=>M(!still)}>{still?'Animer':'Pause animations'}</button><button onClick={()=>{S(null);V(view==='about'?'play':'about')}}>La démarche</button>{run&&phase!=='complete'&&<button onClick={start}>Nouvelle odyssée</button>}</footer></main>
}
