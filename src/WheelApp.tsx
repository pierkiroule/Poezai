import React,{useEffect,useState} from 'react';
import MineralArt from './MineralArt';
import {hash} from './life';
import {key,load,normalize,fresh,makePlant,shareToken,readToken,poem,type State,type Plant} from './composer';
import {resonate} from './resonance';
import {byId,draw,generate,type Learning} from './symbolWheel';
import './sensitive.css';
import './composer.css';
import './wheel.css';
type Result={text:string;question:string};
const ENGINE_VERSION=4;
type WheelState={engine?:number;circle:string[];chosen:string[];result:Result|null;learning:Learning;compost:number};
type AppState=State&{wheel:WheelState};
const distinct=(a:string[])=>[...new Set(a)];
function initial():AppState{
 const g=load() as AppState,w=g.wheel;
 if(w&&Array.isArray(w.circle)&&w.circle.length===12&&new Set(w.circle).size===12&&w.circle.every(id=>!!byId(id))&&Array.isArray(w.chosen)&&w.chosen.length<=3&&w.chosen.every(id=>w.circle.includes(id))&&w.learning){
 if(w.engine===ENGINE_VERSION)return g;
 if(w.result&&w.chosen.length===3){
 const result=generate(w.chosen,distinct([...g.seen,w.result.text]),distinct([...(g.invitations||[]),w.result.question]));
 if(result)return {...g,wheel:{...w,engine:ENGINE_VERSION,result},invitations:distinct([...(g.invitations||[]),result.question])};
 }
 return {...g,wheel:{...w,engine:ENGINE_VERSION,result:w.chosen.length===0?w.result:null,chosen:w.chosen.length===3?[]:w.chosen}};
 }
 return {...g,wheel:{engine:ENGINE_VERSION,circle:draw(),chosen:[],result:null,learning:{},compost:0}};
}
export default function WheelApp(){
 const [s,S]=useState(initial),[tab,T]=useState<'wheel'|'garden'>('wheel'),[detail,D]=useState<string|null>(null),[notice,N]=useState(''),[share,L]=useState('');
 const w=s.wheel,result=w.result,seed=hash(w.chosen.join('|')+(result?.text||''));
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{N('Stockage local indisponible.')}},[s]);
 useEffect(()=>{const token=location.hash.match(/^#graine=(.+)$/)?.[1];if(!token)return;try{const text=poem(readToken(token));S(g=>{const question=resonate(text,g.invitations||[]).question;return {...g,wheel:{...g.wheel,chosen:[],result:{text,question}}}});history.replaceState(null,'',location.pathname+location.search)}catch{N('Cette graine ne peut pas être ouverte.')}},[]);
 function choose(id:string){S(g=>{const a=g.wheel;if(a.result||!a.circle.includes(id))return g;const chosen=a.chosen.includes(id)?a.chosen.filter(x=>x!==id):[...a.chosen,id];if(chosen.length<3)return {...g,wheel:{...a,chosen}};const result=generate(chosen,g.seen,g.invitations||[]);if(!result)return {...g,wheel:{...a,circle:draw(a.circle,a.learning),chosen:[],result:null}};return {...g,wheel:{...a,chosen,result},invitations:distinct([...(g.invitations||[]),result.question])}});N('')}
 function finish(keep:boolean){S(g=>{const a=g.wheel;if(!a.result)return g;const learning={...a.learning};for(const id of a.chosen){const l=learning[id]||{kept:0,composted:0};learning[id]={kept:l.kept+(keep?1:0),composted:l.composted+(keep?0:1)}}
 const text=a.result.text,duplicate=g.plants.some(p=>normalize(p.poem)===normalize(text));const p={...makePlant([fresh('free',text)]),poem:text,invitation:a.result.question,symbols:[...a.chosen]};
 return {...g,plants:keep&&!duplicate?[p,...g.plants]:g.plants,seen:distinct([...g.seen,text]),wheel:{engine:ENGINE_VERSION,circle:draw(a.circle,learning),chosen:[],result:null,learning,compost:a.compost+(keep?0:1)}}});N(keep?'Cueillie dans ton jardin.':'Confiée au compost.')}
 function renew(){S(g=>({...g,wheel:{...g.wheel,circle:draw(g.wheel.circle,g.wheel.learning),chosen:[],result:null}}));N('')}
 async function offer(p:Plant){const url=location.origin+location.pathname+'#graine='+shareToken([fresh('free',p.poem)]);L(url);try{if(navigator.share){await navigator.share({title:'Un Poezaï pour toi',text:p.poem,url});N('Graine partagée.')}else if(navigator.clipboard){await navigator.clipboard.writeText(url);N('Lien copié.')}}catch{N('Tu peux copier le lien affiché.')}}
 const art=(n:number,growth:number,still=false,bloom=false)=><MineralArt seed={n} hue={n%360} form={Math.floor(n/360)%8} growth={growth} still={still} bloom={bloom}/>;
 return <main className="sg pc wheel-app"><header className="pc-head"><button className="sg-logo" onClick={()=>{T('wheel');L('')}}>Poezaï <i>•°</i></button><button className="pc-nav" onClick={()=>{T(tab==='wheel'?'garden':'wheel');L('');N('')}}>{tab==='wheel'?'Mon jardin · '+s.plants.length:'La ronde'}</button></header>
 {tab==='wheel'?<section className="wheel-screen"><p className="pc-tag">Cultive des Poezaï qui t’apprennent à cultiver ta sensibilité.</p>
 {!result?<><h1 className="wheel-prompt">Choisis trois symboles.</h1><div className="symbol-circle">
 <svg className="wheel-lines" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#b09a73" strokeWidth=".2" strokeDasharray=".6 1.4"/><circle cx="50" cy="50" r="33" fill="none" stroke="#b09a73" strokeWidth=".12"/>{w.chosen.map(id=>{const i=w.circle.indexOf(id),a=i*Math.PI/6-Math.PI/2;return <path key={id} d={'M50 50 Q'+(50+Math.cos(a+.5)*20)+' '+(50+Math.sin(a+.5)*20)+' '+(50+Math.cos(a)*40)+' '+(50+Math.sin(a)*40)} stroke="#d3ba83" strokeWidth=".4" fill="none"/>})}</svg>
 <div className="wheel-center">{art(seed,w.chosen.length*8)}<div className="wheel-count" aria-live="polite">{w.chosen.length}<span> / 3</span></div></div>
 {w.circle.map((id,i)=>{const a=i*Math.PI/6-Math.PI/2,sym=byId(id)!;return <button key={id} className="symbol-button" style={{left:(50+40*Math.cos(a))+'%',top:(50+40*Math.sin(a))+'%'}} aria-label={sym.name} aria-pressed={w.chosen.includes(id)} onClick={()=>choose(id)}>{sym.emoji}</button>})}</div><button className="sg-quiet" onClick={renew}>Renouveler les symboles</button></>:<>
 <div className="wheel-reveal-art">{art(seed,30,false,true)}</div><p className="wheel-selected">{w.chosen.map(id=>byId(id)?.emoji).join('　')}</p><p className="wheel-poem">{result.text}</p><div className="wheel-invitation"><p className="sg-kicker">Et si cette poésie te parlait ?</p><p>{result.question}</p></div><div className="wheel-actions"><button onClick={()=>finish(false)}>Composter</button><button className="pc-plant" onClick={()=>finish(true)}>Cueillir</button></div></>}
 </section>:<section><p className="sg-kicker">Ton jardin poétique</p><h1>Mes Poezaï</h1>{!s.plants.length&&<p>Ton jardin attend sa première cueillette.</p>}<div className="pc-garden">{s.plants.map(p=><article key={p.id}><button className="pc-specimen" onClick={()=>D(detail===p.id?null:p.id)}><div className="pc-thumb">{art(p.seed,30,true)}</div><p>{p.poem}</p></button>{detail===p.id&&<><div className="ritual-private">{p.invitation&&<p>{p.invitation}</p>}{p.reflection&&<p>{p.reflection}</p>}</div><div className="pc-garden-actions"><button onClick={()=>offer(p)}>Offrir</button><button onClick={()=>{S(g=>({...g,plants:g.plants.filter(x=>x.id!==p.id),wheel:{...g.wheel,compost:g.wheel.compost+1}}));D(null);N('Poezaï composté.')}}>Composter</button></div></>}</article>)}</div>{share&&<label>Lien à offrir<textarea readOnly value={share} onFocus={e=>e.target.select()}/></label>}{s.legacy.length>0&&<details className="pc-legacy"><summary>Anciennes poésies · {s.legacy.length}</summary>{s.legacy.map((p,i)=><p key={i}>{p}</p>)}</details>}<p className="pc-hint">{w.compost} poésies compostées</p><button className="pc-plant ritual-next" onClick={()=>T('wheel')}>Retrouver la ronde</button></section>}
 <p className="sg-status" role="status">{notice}</p></main>
}
