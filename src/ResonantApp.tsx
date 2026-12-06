import React,{useState,useEffect} from 'react';
import ZaikuGlyph from './ZaikuGlyph';
import {glyphNames,questions,chooseZaiku} from './zaikuEngine';
import {readNotebook} from './regard';
import './resonant.css';
type Entry={id:string;glyph:number;text:string;date:number};
const KEY='poezai-resonant-v1';
function load():Entry[]{try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(x)?x.filter(e=>typeof e.text==='string'&&Number.isInteger(e.glyph)&&e.glyph>=0&&e.glyph<12):[]}catch{return []}}
const legacy=()=>{try{return readNotebook().items}catch{return []}};
export default function ResonantApp(){
 const [step,S]=useState(0),[glyph,G]=useState(0),[answers,A]=useState<number[]>([]),[poem,P]=useState(''),[book,B]=useState<Entry[]>(load),[old]=useState(legacy),[view,V]=useState<'ritual'|'book'|'about'>('ritual'),[recent,R]=useState<string[]>([]),[notice,N]=useState(''),[revealed,F]=useState(0);
 useEffect(()=>{if(step!==4)return;F(0);const a=setTimeout(()=>F(1),100),b=setTimeout(()=>F(2),650),c=setTimeout(()=>F(3),1200);return()=>{clearTimeout(a);clearTimeout(b);clearTimeout(c)}},[poem,step]);
 function reset(){S(0);A([]);P('');N('');V('ritual')}
 function answer(i:number){const next=[...answers,i];A(next);N('');if(step===3){const text=chooseZaiku(glyph,next,[...recent,...book.map(x=>x.text)]);P(text);R(v=>[...v.slice(-30),text]);S(4)}else S(step+1)}
 function save(){if(book.some(e=>e.text===poem&&e.glyph===glyph)){N('Déjà dans ton carnet.');return}const next=[{id:Date.now().toString(36),glyph,text:poem,date:Date.now()},...book];try{localStorage.setItem(KEY,JSON.stringify(next));B(next);N('Ton Zaïku est conservé.')}catch{N('Stockage indisponible. Tu peux partager le texte.')}}
 async function share(text:string){try{if(navigator.share){await navigator.share({title:'Poezaï •°',text:text+'\n\nPoezaï •° — https://poezai.vercel.app/'});return}await navigator.clipboard.writeText(text);N('Zaïku copié.')}catch(e){if((e as Error).name!=='AbortError')N('Partage indisponible sur cet appareil.')}}
 const question=step>0&&step<4?questions[step-1]:null;
 const point=(i:number,n:number,r:number)=>({'--x':50+Math.cos(i*Math.PI*2/n-Math.PI/2)*r+'%','--y':50+Math.sin(i*Math.PI*2/n-Math.PI/2)*r+'%'} as React.CSSProperties);
 return <main className="zk-app"><header className="zk-header"><button className="zk-logo" onClick={reset}>Poezaï <i>•°</i></button><button className="zk-nav" onClick={()=>{V(view==='book'?'ritual':'book');N('')}}>{view==='book'?'Revenir':'Mon carnet'}</button></header>
 {view==='ritual'&&<section className="zk-ritual">
 <div className="zk-intro"><p className="zk-kicker">LE ZAÏKU RÉSONANT</p><h1>{step===0?'Un petit rien change le regard.':step===4?'Ton Zaïku.':'Laisse venir ton regard.'}</h1><p className="zk-instruction">{step===0?'Choisis la forme qui résonne avec ton instant.':step===4?'Une invitation à vivre, loin de l’écran.':'Choisis ce qui te parle, sans chercher la bonne réponse.'}</p></div>
 <div className={'zk-wheel zk-step-'+step}>
 <div className="zk-ring"/>
 <div className="zk-center" aria-live="polite">
 {step===0?<><span className="zk-center-title">Un instant<br/>pour toi.</span><small>Quelle forme t’attire ?</small></>:step===4?<><ZaikuGlyph id={glyph} large growth={3}/><div className="zk-poem">{poem.split('\n').map((line,i)=><p key={i} className={revealed>i?'zk-visible':''}>{line}</p>)}</div></>:<><ZaikuGlyph id={glyph} large growth={step-1}/><span className="zk-question">{question?.title}</span></>}
 </div>
 {step===0&&glyphNames.map((name,i)=><button key={i} className="zk-choice zk-symbol" style={point(i,12,39)} aria-label={name} onClick={()=>{G(i);A([]);S(1)}}><ZaikuGlyph id={i}/></button>)}
 {question&&question.choices.map((name,i)=><button key={step+'-'+i} className="zk-choice zk-word" style={point(i,question.choices.length,39)} onClick={()=>answer(i)}>{name}</button>)}
 </div>
 <div className="zk-progress" aria-label={'Étape '+Math.min(step+1,5)+' sur 5'}>{[0,1,2,3,4].map(i=><span key={i} className={i<=step?'active':''}/>)}</div>
 {step===4?<div className="zk-actions"><button className="zk-primary" onClick={save}>Conserver</button><button onClick={()=>void share(poem)}>Offrir</button><button onClick={reset}>Un autre instant</button></div>:step>0?<button className="zk-back" onClick={()=>{S(step-1);A(v=>v.slice(0,-1))}}>← Revenir</button>:<p className="zk-note">Sans bonne ni mauvaise réponse.</p>}
 <p className="zk-status" role="status">{notice}</p>
 </section>}
 {view==='book'&&<section className="zk-page"><p className="zk-kicker">MES INSTANTS</p><h1>Mon carnet.</h1>{!book.length&&!old.length&&<p>Les Zaïkus que tu conserves apparaîtront ici.</p>}{book.map(e=><article className="zk-entry" key={e.id}><ZaikuGlyph id={e.glyph}/><p>{e.text}</p><div><button onClick={()=>void share(e.text)}>Offrir</button><button onClick={()=>{if(!confirm('Retirer ce Zaïku ?'))return;const next=book.filter(x=>x.id!==e.id);try{localStorage.setItem(KEY,JSON.stringify(next));B(next)}catch{N('Impossible de modifier le carnet.')}}}>Retirer</button></div></article>)}{old.length>0&&<><h2>Mes anciens Poezaï</h2>{old.map(e=><article key={e.id} className="zk-entry"><h3>{e.seed}</h3>{e.images.map(i=><p key={i.id}>{i.text}</p>)}<button onClick={()=>void share(e.seed+'\n'+e.images.map(i=>i.text).join('\n\n'))}>Partager</button></article>)}</>}<p role="status">{notice}</p><button className="zk-primary" onClick={reset}>Un nouvel instant</button></section>}
 {view==='about'&&<section className="zk-page"><p className="zk-kicker">ZAÏ · BONSAÏ · RÉSONANCE</p><h1>Observer un petit rien.</h1><p>Le zaï, technique agricole du Sahel, recueille l’eau dans de petites cavités enrichies. Le bonsaï évoque la culture patiente du vivant. Poezaï réunit ces inspirations pour cultiver notre regard poétique.</p><p>Un Zaïku est une invitation en trois lignes à observer un détail du quotidien autrement. Il ne prédit rien, ne définit pas qui tu es et ne donne aucun conseil de santé. Les formes sont ouvertes à tes propres associations.</p><p>Douze dynamiques géométriques et trois choix orientent un répertoire local d’observations. Aucun compte, aucune API, aucun modèle de langage. Le carnet reste sur cet appareil.</p><p>Une démarche transnumériste de Pierre-Henri Garnier, psychologue clinicien et docteur en sciences de l’information et de la communication.</p><button className="zk-primary" onClick={reset}>Revenir à Poezaï</button></section>}
 <footer className="zk-footer"><span>Un instant hors écran.</span><button onClick={()=>V(view==='about'?'ritual':'about')}>La démarche</button></footer></main>
}
