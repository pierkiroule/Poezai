import React,{useEffect,useState} from 'react';
import MineralArt from './MineralArt';
import {hash} from './life';
import {key,load,normalize,poem,fresh,nourish,makePlant,shareToken,readToken,patterns,suggest,type Fragment,type Plant,type State} from './composer';
import {resonate} from './resonance';
import './sensitive.css';
import './composer.css';
type Ritual=NonNullable<State['ritual']>;
const unique=(a:string[])=>[...new Set(a)];
function newRitual(g:State,recent:string[]=[]):Ritual{
 const pattern=patterns[Math.floor(Math.random()*patterns.length)];
 return {pattern,chosen:[],options:suggest(pattern[0],[],g.soil,g.plants,recent,g.seen,false),recent:recent.slice(-50),phase:'choose',text:'',reflection:'',invitation:'',symbolic:'',original:''};
}
function revealed(g:State,parts:Fragment[]):Ritual{
 const text=poem(parts),r=resonate(text,g.invitations||[]);
 return {pattern:parts.map(p=>p.role),chosen:parts,options:[],recent:[],phase:'reveal',text,reflection:'',invitation:r.question,symbolic:r.image,original:text};
}
function initial():State{
 const g=load();
 if(g.ritual&&Array.isArray(g.ritual.pattern)&&Array.isArray(g.ritual.chosen)&&Array.isArray(g.ritual.options))return g;
 return {...g,ritual:newRitual(g),invitations:g.invitations||[]};
}
export default function ComposerApp(){
 const [s,S]=useState(initial),[tab,T]=useState<'compose'|'garden'>('compose'),[detail,D]=useState<string|null>(null),[notice,N]=useState(''),[share,L]=useState(''),[editing,E]=useState(false),[reflect,F]=useState(false);
 const r=s.ritual!,step=r.chosen.length,duplicate=s.seen.some(p=>normalize(p)===normalize(r.text)),valid=!!normalize(r.text);
 const current=s.plants.find(p=>p.id===r.plantedId);
 const seed=hash(r.phase==='planted'?(current?.poem||r.text):r.phase==='reveal'?r.text:r.chosen.map(p=>p.text).join('|')||'zai');
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{N('Stockage local indisponible.')}},[s]);
 useEffect(()=>{const token=location.hash.match(/^#graine=(.+)$/)?.[1];if(!token)return;try{const p=readToken(token);S(g=>{const ritual=revealed(g,p);return {...g,ritual,invitations:unique([...(g.invitations||[]),ritual.invitation])}});window.history.replaceState(null,'',location.pathname+location.search);N('Une graine voyageuse à faire pousser.')}catch{N('Cette graine ne peut pas être ouverte.')}},[]);
 function patch(p:Partial<Ritual>){S(g=>({...g,ritual:{...g.ritual!,...p}}))}
 function choose(text:string){S(g=>{const a=g.ritual!;if(a.phase!=='choose'||!a.options.includes(text))return g;const role=a.pattern[a.chosen.length];const chosen=[...a.chosen,fresh(role,text)],recent=unique([...a.recent,...a.options]).slice(-60);
 if(chosen.length===a.pattern.length){const rr=revealed(g,chosen);return {...g,ritual:{...rr,recent},invitations:unique([...(g.invitations||[]),rr.invitation])}}
 const options=suggest(a.pattern[chosen.length],chosen,g.soil,g.plants,recent,g.seen,chosen.length===a.pattern.length-1);
 return {...g,ritual:{...a,chosen,recent,options}}});N('')}
 function reroll(){S(g=>{const a=g.ritual!;const recent=unique([...a.recent,...a.options]).slice(-60);return {...g,ritual:{...a,recent,options:suggest(a.pattern[a.chosen.length],a.chosen,g.soil,g.plants,recent,g.seen,a.chosen.length===a.pattern.length-1)}}})}
 function back(){S(g=>{const a=g.ritual!,chosen=a.chosen.slice(0,-1);return {...g,ritual:{...a,phase:'choose',chosen,options:suggest(a.pattern[chosen.length],chosen,g.soil,g.plants,a.recent,g.seen,chosen.length===a.pattern.length-1)}}});E(false);F(false)}
 function restart(compost=false){S(g=>{const a=g.ritual!,seen=compost&&a.text.trim()?unique([...g.seen,a.original,a.text].filter(Boolean)):g.seen;const next={...g,seen,soil:compost?nourish(g.soil,a.chosen,.15):g.soil};return {...next,ritual:newRitual(next,a.recent)}});E(false);F(false);N(compost?'Les fragments rejoignent ton terreau.':'')}
 function plant(){if(!valid||duplicate)return;S(g=>{const a=g.ritual!;if(a.phase!=='reveal'||g.seen.some(x=>normalize(x)===normalize(a.text)))return g;
 const changed=normalize(a.original)!==normalize(a.text);const parts=changed?[fresh('free',a.text.trim())]:a.chosen;
 const p={...makePlant(parts),poem:a.text.trim(),seed:hash(normalize(a.text)),original:a.original,reflection:a.reflection.trim(),invitation:a.invitation,symbolic:a.symbolic};
 const soil=nourish(nourish(g.soil,a.chosen),changed?parts:[],1);
 return {...g,plants:[p,...g.plants],soil,seen:unique([...g.seen,a.original,p.poem]),ritual:{...a,phase:'planted',plantedId:p.id}}});E(false);F(false);N('')}
 function resume(p:Plant){S(g=>{const rr=revealed(g,p.parts.map(x=>fresh(x.role,x.text)));return {...g,ritual:{...rr,text:p.poem,original:p.poem},invitations:unique([...(g.invitations||[]),rr.invitation])}});T('compose');E(true);F(false);L('')}
 async function offer(p:Plant){const url=location.origin+location.pathname+'#graine='+shareToken(p.parts);L(url);try{if(navigator.share){await navigator.share({title:'Un Poezaï pour toi',text:p.poem,url});N('Graine partagée.')}else if(navigator.clipboard){await navigator.clipboard.writeText(url);N('Lien copié.')}}catch{N('Tu peux copier le lien affiché.')}}
 const art=(n:number,growth:number,still=false,bloom=false)=><MineralArt seed={n} hue={n%360} form={Math.floor(n/360)%8} growth={growth} still={still} bloom={bloom}/>;
 return <main className="sg pc ritual"><header className="pc-head"><button className="sg-logo" onClick={()=>{T('compose');L('')}}>Poezaï <i>•°</i></button><button className="pc-nav" onClick={()=>{T(tab==='compose'?'garden':'compose');N('');L('')}}>{tab==='compose'?'Mon jardin · '+s.plants.length:'Composer'}</button></header>
 {tab==='compose'?<section className="pc-composition">
 <p className="pc-tag">Cultive des Poezaï qui t’apprennent à cultiver ta sensibilité.</p>
 <div className={'pc-art ritual-art '+(r.phase==='choose'?'growing':'revealed')}>{art(seed,r.phase==='choose'?step*5:30,false,r.phase==='planted')}</div>
 {r.phase==='choose'?<>
 <div className="ritual-progress" aria-label={'Fragment '+(step+1)+' sur '+r.pattern.length}>{r.pattern.map((_,i)=><span key={i} className={i<=step?'on':''}/>)}</div>
 <h1 className="ritual-prompt">{step===0?'Choisis ce qui t’attire.':'Quel fragment t’appelle ?'}</h1>
 <div className="ritual-options" key={step+':'+r.options.join('|')}>{r.options.map(v=><button key={v} onClick={()=>choose(v)}>{v}</button>)}</div>
 {!r.options.length&&<p>Cette piste a déjà été explorée. Essaie un autre fragment.</p>}
 <div className="ritual-tools"><button onClick={reroll}>Autres fragments</button>{step>0&&<button onClick={back}>Précédent</button>}{!r.options.length&&<button onClick={()=>restart()}>Recommencer</button>}</div>
 </>:r.phase==='reveal'?<>
 <p className="sg-kicker">Ta poésie</p>
 {editing?<textarea className="ritual-poem-edit" aria-label="Réécrire ta poésie" maxLength={1200} value={r.text} onChange={e=>patch({text:e.target.value})}/>:<p className="ritual-poem">{r.text}</p>}
 <button className="sg-quiet" onClick={()=>{if(editing){const rr=resonate(r.text,s.invitations||[]);S(g=>({...g,ritual:{...g.ritual!,invitation:rr.question,symbolic:rr.image},invitations:unique([...(g.invitations||[]),rr.question])}))}E(!editing)}}>{editing?'Terminer':'Réécrire ou compléter'}</button>
 <div className="ritual-mirror"><p className="sg-kicker">Sa résonance symbolique</p><p>{r.symbolic}</p><p className="ritual-question">{r.invitation}</p><button className="sg-quiet" onClick={()=>F(!reflect)}>{reflect?'Masquer mes mots':r.reflection?'Relire mes mots':'Ce que ça m’évoque…'}</button>{reflect&&<textarea aria-label="Ce que cette poésie évoque pour toi" maxLength={2000} value={r.reflection} onChange={e=>patch({reflection:e.target.value})} placeholder="Quelques mots pour toi, si tu le souhaites."/>}<small>Une invitation à explorer, pas une interprétation de toi.</small></div>
 <div className="ritual-actions"><button className="pc-plant" disabled={!valid||duplicate||editing} onClick={plant}>Planter</button><button className="sg-quiet" onClick={()=>restart(true)}>Composter</button></div>{duplicate&&<p className="pc-hint">Cette poésie a déjà été rencontrée. Tu peux la réinventer.</p>}
 </>:<><p className="sg-kicker">Un nouveau Poezaï est né</p><p className="ritual-poem">{current?.poem||r.text}</p><button className="pc-plant ritual-next" onClick={()=>restart()}>Semer à nouveau</button><button className="sg-quiet" onClick={()=>T('garden')}>Contempler mon jardin</button></>}
 </section>:<section><p className="sg-kicker">Ton jardin poétique</p><h1>Mes Poezaï</h1>{!s.plants.length&&<p>Ton jardin attend sa première composition.</p>}<div className="pc-garden">{s.plants.map(p=><article key={p.id}><button className="pc-specimen" onClick={()=>D(detail===p.id?null:p.id)}><div className="pc-thumb">{art(p.seed,30,true)}</div><p>{p.poem}</p></button>{detail===p.id&&<><div className="ritual-private">{p.invitation&&<p>{p.invitation}</p>}{p.reflection&&<p>{p.reflection}</p>}</div><div className="pc-garden-actions"><button onClick={()=>resume(p)}>Bouturer</button><button onClick={()=>offer(p)}>Offrir</button><button onClick={()=>{S(g=>({...g,plants:g.plants.filter(x=>x.id!==p.id),soil:nourish(g.soil,p.parts,.15)}));D(null);N('Poezaï composté.')}}>Composter</button></div></>}</article>)}</div>{share&&<label>Lien à offrir<textarea readOnly value={share} onFocus={e=>e.target.select()}/></label>}{s.legacy.length>0&&<details className="pc-legacy"><summary>Anciennes poésies · {s.legacy.length}</summary>{s.legacy.map((p,i)=><p key={i}>{p}</p>)}</details>}<button className="pc-plant ritual-next" onClick={()=>{T('compose');L('')}}>Composer</button></section>}
 <p className="sg-status" role="status">{notice}</p></main>
}
