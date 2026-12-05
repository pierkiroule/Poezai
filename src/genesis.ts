import {encounters} from './resonanceAI';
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
// Hand-built semantic frames. French agreement is attached to each lexical item.
type Frame={name:string;keys:string;np:string;plural:string;adj:string;verb:string;place:string;trace:string;medium:string;domain:number};
const data:[string,string,string,string,string,string,string,string,string,number][]=[
['eau','pluie goutte flaque rosée vitre eau rivière mer ruissel','une rivière','des rivières','liquide','ruisselle','dans les plis du ciel','un sillage','l’eau',0],
['ciel','ciel nuage vapeur brume souffle fumée buée','un nuage','des nuages','aérien','dérive','au bord du ciel','une éclaircie','la brume',1],
['astre','étoile galaxie lune soleil planète cosmos constellation','une constellation','des constellations','stellaire','gravite','dans la nuit','une orbite','la lumière',1],
['écriture','papier lettre alphabet encre mot phrase page carnet écriture','une lettre','des lettres','manuscrit','se réécrit','entre les lignes','une rature','l’encre',2],
['musique','chant son bruit note musique silence rythme voix partition','une note','des notes','sonore','résonne','entre deux silences','un écho','le silence',3],
['temps','temps instant seconde heure horloge nuit matin soir jour souvenir mémoire','une seconde','des secondes','éphémère','s’attarde','au bord des heures','une empreinte','le temps',4],
['pierre','pierre caillou pavé mur fissure roche montagne minéral','une pierre','des pierres','minéral','s’effrite','dans les fissures','une strie','la poussière',5],
['végétal','arbre plante feuille herbe lichen mousse graine racine sève fleur forêt','une graine','des graines','végétal','germe','sous l’écorce','une nervure','la sève',6],
['oiseau','oiseau merle aile plume vol envol pissenlit','une plume','des plumes','ailé','s’envole','à la lisière du vent','une trajectoire','le vent',6],
['tissu','drap coton linge rideau fil tissu couture voile velours','un fil','des fils','tissé','se dénoue','dans un pli','une couture','le velours',5],
['maison','maison fenêtre porte seuil clé chambre lampe table tasse café verre','une fenêtre','des fenêtres','domestique','s’entrouvre','au creux des maisons','un seuil','la pénombre',7],
['lumière','lumière rayon reflet ombre pénombre éclat couleur or miel','une ombre','des ombres','lumineux','se déplace','à contre-jour','un reflet','la lumière',1],
['voyage','rail train route chemin pas tramway horizon quai passage voyage','un chemin','des chemins','nomade','bifurque','au-delà du dernier virage','une piste','la distance',7],
['cartographie','carte atlas archipel continent île paysage géographie monde','une carte','des cartes','imaginaire','se déplie','aux marges du monde','une frontière','l’horizon',7],
['corps','main doigt peau lèvres corps souffle toucher visage sourire','une paume','des paumes','sensible','frémit','à fleur de peau','une empreinte','la chaleur',8],
['saveur','orange parfum café goût pain saveur fruit écorce odeur','un parfum','des parfums','aromatique','se diffuse','au creux d’une tasse','une volute','le parfum',8],
['relation','rencontre présence deux lien conversation partage absence','une rencontre','des rencontres','intime','se prolonge','entre deux présences','un signe','la voix',8],
['jeu','jeu danse ballet bulle savon rêve enfance','une bulle','des bulles','ludique','vacille','au bord du possible','une pirouette','le rêve',9],
['neige','neige gel glace cristal hiver givre','un cristal','des cristaux','cristallin','fond','dans la lumière froide','une étoile','le givre',0],
['feu','feu braise chaleur flamme cendre étincelle','une braise','des braises','incandescent','couve','sous la cendre','une étincelle','la chaleur',1],
['océan','océan vague marée écume rivage coquille nacre','une vague','des vagues','marin','se retire','entre deux marées','une écume','l’eau',0],
['mémoire','mémoire souvenir oubli histoire passé trace empreinte','un souvenir','des souvenirs','oublié','revient','au fond de l’oubli','une trace','la mémoire',4],
['liberté','liberté possible vertige ouverture départ ailleurs','une échappée','des échappées','libre','s’invente','hors des sentiers','une brèche','l’espace',9],
['sable','sable dune désert grain plage','une dune','des dunes','sablonneux','se déplace','au gré du vent','une ondulation','le sable',5],
['horloge','horloge cadran tic tac minute aiguille','une horloge','des horloges','mécanique','bat','entre deux battements','un intervalle','le temps',4],
['miroir','miroir reflet vitre verre cuillère image','un miroir','des miroirs','réfléchi','se retourne','de l’autre côté du verre','un double','le reflet',1],
['racine','racine germe bourgeon pousse jardin sol terre','une racine','des racines','souterrain','se ramifie','sous la terre','un réseau','la terre',6],
['livre','livre récit histoire chapitre lecture page','une page','des pages','inachevé','se tourne','au milieu du récit','une marge','le papier',2],
['occulte','secret invisible mystère inconnu caché','un secret','des secrets','invisible','se révèle','derrière les apparences','un indice','le mystère',9],
['atelier','pinceau dessin peinture aquarelle pigment couleur toile','un pigment','des pigments','coloré','se dilue','dans les fibres du papier','une tache','la couleur',2],
['architecture','architecture ville bâtiment escalier rue pavés','une façade','des façades','urbain','se dessine','au détour d’une rue','une fissure','la pierre',7],
['jardin','jardin clairière fleur prairie champ forêt','une clairière','des clairières','sauvage','s’ouvre','dans les sous-bois','une floraison','la terre',6],
['vent','vent air souffle rafale brise courant','une brise','des brises','léger','traverse','entre les branches','un mouvement','l’air',1],
['absence','absence manque vide silence blanc attente','un vide','des vides','silencieux','demeure','dans les interstices','une place','le silence',4],
['couture','couture fil aiguille trame maille tisser','une maille','des mailles','entrelacé','se resserre','au bord du tissu','un nœud','le fil',5],
['photographie','photo photographie négatif image cliché','une photographie','des photographies','argentique','apparaît','dans le bain des ombres','un négatif','la lumière',2]
];
const frames:Frame[]=data.map(([name,keys,np,plural,adj,verb,place,trace,medium,domain])=>({name,keys,np,plural,adj,verb,place,trace,medium,domain}));
const keysets=frames.map(f=>new Set(tokens(f.keys+' '+f.name)));
function frameScore(f:Frame,ts:string[]){const keys=keysets[frames.indexOf(f)];return ts.reduce((n,t)=>n+(keys.has(t)?2:[...keys].some(k=>k.length>4&&t.length>4&&(t.startsWith(k)||k.startsWith(t)))?.6:0),0)}
const clean=(s:string)=>s.replace(/^[Uu]ne?\s+|^[Dd]es\s+|^[Ll]a\s+|^[Ll]e\s+|^[Ll]es\s+|^[Ll]['’]/,'').replace(/[.!?]+$/,'').trim();
const cap=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1);
const de=(s:string)=>s.startsWith('le ')?'du '+s.slice(3):s.startsWith('les ')?'des '+s.slice(4):s.startsWith('la ')?'de la '+s.slice(3):s.startsWith('l’')?'de '+s:'de '+s;
const verbal=['apprend à écouter','se souvient','change de rive','cherche sa voix','attend la pluie','invente son horizon','oublie sa pesanteur','se laisse traverser'];
const edge=(a:string,b:string)=>[a,b].sort().join('|');
export function reinforce(m:Mind,parent:string,idea:Idea,sign=1):Mind{
 const weights=[...m.weights];if(idea.op>=0&&idea.op<8)weights[idea.op]=Math.max(-2,Math.min(3,(weights[idea.op]||0)+sign*.16));
 const edges={...m.edges},words={...m.words};const p=tokens(parent),q=tokens(idea.text);for(const x of q){words[x]=Math.max(0,(words[x]||0)+sign);for(const y of p){if(x===y)continue;const k=edge(x,y);edges[k]=Math.max(-2,Math.min(5,(edges[k]||0)+sign*.25));}}
 const keys=Object.keys(edges);if(keys.length>6000){keys.sort((a,b)=>Math.abs(edges[b])-Math.abs(edges[a])).slice(6000).forEach(k=>delete edges[k])}
 return {weights,edges,words,seen:[...m.seen,norm(idea.text)].slice(-1000)};
}
const simple=(text:string,op:number,links:string[]=[],quality=1):Idea=>({text,op,links,quality});
function formulate(a:Frame,b:Frame,op:number,v:number,anchor:string):string{
 const aa=cap(a.np),bb=b.np,ap=cap(a.plural),bp=b.plural;const verb=verbal[v%verbal.length];const tail=b.place;const forms=[
 [aa+' '+tail,cap(a.trace)+' '+de(b.medium),ap+' au rythme '+de(b.medium),cap(b.trace)+' '+a.place],
 [aa+' qui devient '+bb,cap(a.trace)+' devenu '+bb,cap(b.np)+' qui prend la forme '+de(a.medium),ap+' qui se changent en '+clean(bp)],
 [cap(a.trace)+' au goût '+de(b.medium),cap(b.np)+' à écouter du bout des doigts',cap(a.np)+' couleur '+de(b.medium),cap(b.trace)+' à la saveur '+de(a.medium)],
 [aa+' qui '+verb,cap(b.np)+' qui '+a.verb,aa+' qui '+b.verb+' '+tail,cap(a.trace)+' qui apprend à '+['voyager','attendre','respirer','écrire'][v%4]],
 [cap(a.trace)+' des jours qui passent',aa+' qui '+b.verb+' avant l’aube',ap+' '+tail+' avant même leur naissance',cap(b.np)+' où le temps '+a.verb],
 [aa+' à rebours '+de(b.medium),cap(b.np)+' qui '+a.verb+' à l’envers',cap(a.trace)+' avant le premier geste',ap+' qui retrouvent leur source'],
 [cap(b.np)+' au creux '+de(a.medium),cap(a.trace)+' à l’échelle d’un continent',cap(b.np)+' dans le pli d’une seconde',cap(a.np)+' grande comme un battement'],
 [aa+' sans commencement',cap(a.trace)+' de ce qui n’a pas eu lieu',cap(b.np)+' qui '+a.verb+' sans bruit',ap+' qui se souviennent de demain']
 ];return forms[op][v%4];
}
export function generate(tree:Tree,node:Node,m:Mind,graft?:Node,round=0):Idea[]{
 const ts=tokens(node.text+' '+tree.origin+(graft?' '+graft.text:''));const anchorTokens=tokens(node.text);const ranked=frames.map(f=>({f,n:frameScore(f,anchorTokens)*2+frameScore(f,ts)})).sort((a,b)=>b.n-a.n);
 const anchors=ranked.filter(x=>x.n>0).slice(0,4).map(x=>x.f);if(!anchors.length)anchors.push(frames[23],frames[28]);
 const graftFrames=graft?frames.map(f=>({f,n:frameScore(f,tokens(graft.text))})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n).slice(0,4).map(x=>x.f):[];
 const excluded=new Set([...tree.nodes.map(n=>norm(n.text)),...m.seen.slice(-200)]);
 const cells=new Map<string,Idea>();const e=encounters.find(e=>e.detail===tree.origin);
 if(node.parent===null&&!graft&&round===0&&e)for(const o of e.options)if(!excluded.has(norm(o.text)))cells.set('curated'+o.id,simple(o.text,[0,6,2,3,1,4,5,0][o.op]??0,tokens(o.text),3.7));
 // Quality-diversity archive, indexed by operator and semantic domain.
 for(let i=0;i<720;i++){
 const a=anchors[i%anchors.length],b=(graftFrames.length&&i%3!==0?graftFrames:frames)[Math.floor(Math.random()*(graftFrames.length&&i%3!==0?graftFrames.length:frames.length))];if(a===b)continue;
 const op=(i+round)%8,v=Math.floor(Math.random()*8);let text=formulate(a,b,op,v,node.text);if(excluded.has(norm(text)))continue;
 const links=[a.name,b.name];const relation=anchorTokens.reduce((n,t)=>n+Math.min(1,m.edges[edge(t,b.name)]||0),0);
 const semantic=frameScore(a,anchorTokens)>0?1.1:.25;const distance=a.domain===b.domain?.35:1;const score=semantic+distance*.8+Math.max(-.4,Math.min(.6,(m.weights[op]||0)*.24))+Math.min(.5,relation*.2)+(graftFrames.includes(b)?1:0)+Math.random()*.7;
 const k=op+'|'+b.domain;const old=cells.get(k);if(!old||old.quality<score)cells.set(k,simple(text,op,links,score));
 }
 const chosen:Idea[]=[];const usedOps=new Set<number>();const candidates=[...cells.values()].sort((a,b)=>b.quality-a.quality);for(const c of candidates){if(chosen.some(x=>norm(x.text)===norm(c.text))||usedOps.has(c.op))continue;chosen.push(c);usedOps.add(c.op);if(chosen.length===3)break}
 return chosen;
}
export function makeTree(seed:string):Tree{const id=uid();return {id,origin:seed,name:seed,nodes:[{id:uid(),parent:null,text:seed,op:-1,created:Date.now()}],created:Date.now(),lineage:[]}}
export const seeds=encounters.map(e=>e.detail).concat(['Le craquement du pain','Le parfum de la terre après la pluie','Le reflet du soleil sur une cuillère','Le bruit des pas dans la neige','Une miette sur la table','La chaleur d’une pierre au soleil','Les rides d’une pomme','Un rideau qui danse','Une goutte au bord du robinet','Le parfum d’une vieille boîte']);
export function readGarden():Garden{try{const x=JSON.parse(localStorage.getItem(gardenKey)||'null');if(x&&Array.isArray(x.trees)&&Array.isArray(x.mind?.weights)&&x.mind.weights.length===8)return x}catch{}return {trees:[],mind:blank(),active:null}}
export function parseTree(v:any):Tree{if(!v||typeof v.id!=='string'||typeof v.origin!=='string'||typeof v.name!=='string'||v.origin.length>240||v.name.length>240||!Array.isArray(v.nodes)||v.nodes.length<1||v.nodes.length>500)throw Error('Format non reconnu');const seen=new Set<string>();const nodes:Node[]=v.nodes.map((n:any,i:number)=>{if(!n||typeof n.id!=='string'||seen.has(n.id)||typeof n.text!=='string'||!n.text.trim()||n.text.length>500||(i===0?n.parent!==null:typeof n.parent!=='string'||!seen.has(n.parent))||!Number.isInteger(n.op)||n.op< -1||n.op>7)throw Error('Branche invalide');seen.add(n.id);return {id:n.id,parent:n.parent,text:n.text,op:n.op,own:!!n.own,created:Number(n.created)||Date.now(),...(typeof n.graft==='string'?{graft:n.graft.slice(0,100)}:{})}});return {id:v.id,origin:v.origin,name:v.name,nodes,created:Number(v.created)||Date.now(),lineage:Array.isArray(v.lineage)?v.lineage.filter((x:any)=>typeof x==='string').slice(-30).map((x:string)=>x.slice(0,100)):[]}}
export function adopt(g:Garden,source:Tree):Garden{const t={...source,id:uid(),lineage:[...source.lineage,source.id].slice(-30)};let m=g.mind;for(const n of t.nodes){const p=t.nodes.find(x=>x.id===n.parent);if(p)m=reinforce(m,p.text,simple(n.text,n.op),.35)}return {trees:[...g.trees,t],mind:m,active:t.id}}
