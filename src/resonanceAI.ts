import {daily,families,type ExtraState} from './poezaDaily';
import type {Grain} from './poezaSoil';
export const operations=[
['Analogie','Rapprocher des formes, des structures ou des mouvements.','Cherche ailleurs une forme ou un mouvement semblable.'],
['Échelle','Faire se rencontrer le minuscule et l’immense.','Imagine ce détail comme un paysage entier, ou un monde minuscule.'],
['Synesthésie','Faire dialoguer plusieurs sens.','Quelle couleur, texture ou saveur pourrait avoir ce que tu perçois ?'],
['Personnification','Prêter un geste ou une voix à une chose.','Si cette chose avait un geste ou une voix, lesquels ?'],
['Métamorphose','Faire apparaître une chose dans une autre.','En quoi ce détail pourrait-il se métamorphoser ?'],
['Temps sensible','Donner une forme perceptible au temps ou à l’absence.','Quelle trace visible pourrait laisser un instant ?'],
['Inversion','Déplacer ou inverser une relation habituelle.','Et si le haut devenait le bas, le départ une arrivée ?'],
['Décontextualisation','Transporter un détail dans un autre univers.','Dans quel autre paysage ce détail pourrait-il trouver sa place ?']
] as const;
export type Op=number;
export type Option={id:string;text:string;op:Op;domains:string[]};
export type Encounter={id:string;detail:string;theme:string;options:Option[]};
export type Event={id:string;detail:string;choice:string;op:number|null;domains:string[];offered:Option[];date:number;personal?:boolean};
export type Model={w:number[];domains:Record<string,number>;events:Event[];seen:Record<string,number>};
export type ResonantState=ExtraState&{model?:Model};
export const initial=():Model=>({w:Array(8).fill(0),domains:{},events:[],seen:{}});
const rows:[string,string,[string,number][]][]=[
['À la maison','La poussière dans un rayon de soleil',[['Une galaxie domestique',1],['Un ballet de l’invisible',0],['Des secondes en suspension',5],['Une pluie silencieuse de lumière',2]]],
['Le matin','La vapeur du café',[['Un nuage à portée de lèvres',1],['Un matin qui prend son envol',3],['Une montagne de chaleur sans poids',2],['La météo intime d’une tasse',7]]],
['En chemin','Une flaque sur le trottoir',[['Une fenêtre ouverte dans le sol',6],['Un morceau de ciel sous les chaussures',1],['Un miroir qui attend les nuages',3],['Un lac dans le creux de la ville',7]]],
['À la maison','Les plis du drap',[['Des dunes de coton',0],['La carte des nuits traversées',5],['Un paysage qui se replie sur lui-même',4],['Le relief silencieux du sommeil',2]]],
['Dans la nature','Les nervures d’une feuille',[['Des rivières vues du ciel',0],['Un continent au creux de la main',1],['Une lettre écrite par la sève',3],['Des chemins de lumière verte',4]]],
['À la maison','La pluie sur une vitre',[['Un ciel qui apprend à écrire',3],['Des secondes qui glissent',5],['Des chemins qui cherchent leur rivière',0],['Une partition liquide',2]]],
['En chemin','Une herbe entre les pavés',[['Un continent vert de quelques millimètres',1],['Une ponctuation dans la pierre',7],['La ville qui entrouvre une paupière',3],['Une fissure devenue prairie',4]]],
['Le soir','Le silence après la musique',[['Une portée restée blanche',0],['Le velours de la dernière note',2],['Une note qui continue sans bruit',6],['L’empreinte d’un instant sonore',5]]],
['Les petits riens','Une pelure d’orange',[['Une spirale de soleil',0],['Le parfum d’une constellation',2],['Un astre qui perd son écorce',3],['Une petite planète déroulée',1]]],
['En chemin','Les rails du tramway',[['Une portée musicale sans notes',0],['Deux fils cousant la ville',4],['Un horizon qui vient vers nous',6],['Une rivière d’acier',7]]],
['Le soir','Une lampe derrière une fenêtre',[['Un phare de quartier',7],['Une petite lune habitée',1],['Un carré de chaleur dans la nuit',2],['Une maison qui veille',3]]],
['Les rencontres','Deux tasses sur une table',[['Un archipel à deux îles',1],['Une conversation en porcelaine',2],['Deux petites sources face à face',0],['Deux instants qui se tiennent compagnie',5]]],
['Les petits riens','Une bulle de savon',[['Une planète provisoire',1],['Un arc-en-ciel qui retient son souffle',3],['Une seconde devenue sphère',5],['Un monde que le vent porte',4]]],
['Dans la nature','Les lichens sur un mur',[['Un atlas des lenteurs',5],['Des continents minuscules',1],['Une mosaïque sans artisan',0],['La pierre qui se met à peindre',3]]],
['Au travail','Une pause entre deux tâches',[['Une clairière dans les heures',5],['Un blanc entre deux mesures',0],['Une poche de silence',2],['Une petite île sans horloge',7]]],
['Les petits riens','Le bruit d’une page tournée',[['Une aile de papier',0],['Le froissement d’un ailleurs',2],['Un instant qui change de peau',5],['Un arbre qui apprend à voler',4]]],
['Le matin','La buée sur une vitre',[['Un ciel à portée de doigt',1],['Le souffle devenu paysage',4],['Une fenêtre qui rêve',3],['Un nuage enfermé dedans',6]]],
['Dans la nature','Les graines d’un pissenlit',[['Une neige qui remonte',6],['Un archipel qui prend le vent',1],['Des parachutes de lumière',0],['Une plante qui distribue ses voyages',3]]],
['En chemin','Les ombres des passants',[['Des silhouettes cousues au sol',4],['Une foule de doubles silencieux',7],['Le soleil qui dessine des marcheurs',3],['Une danse noire sans musique',2]]],
['Les rencontres','Une lettre manuscrite',[['Une voix devenue papier',2],['Des chemins d’encre vers quelqu’un',0],['Un instant qui a laissé sa peau',5],['Une présence pliée dans une enveloppe',4]]],
['À la maison','Une clé au fond de la poche',[['Une petite dent de métal',0],['Un seuil que l’on emporte',7],['La mémoire d’une porte',5],['Un morceau de maison réduit à quelques grammes',1]]],
['Le soir','Le verre d’eau près du lit',[['Un lac à portée de main',1],['Une lune de verre',0],['Une réserve de silence liquide',2],['Une petite mer qui ne connaît pas la marée',6]]],
['Dans la nature','Le chant d’un merle',[['Une ponctuation dans l’air',7],['Un fil sonore entre deux branches',2],['Le matin sous forme de notes',4],['Un arbre qui prend la parole',3]]],
['Au travail','Les pages d’un carnet',[['Des champs de papier',7],['Un jardin de marges',0],['Des heures encore blanches',5],['Un paysage qui attend ses chemins',3]]]
];
function domains(text:string){return families({id:'',text,theme:'',kind:'image'} as Grain)}
export const encounters:Encounter[]=rows.map(([theme,detail,opts],i)=>({id:'r-'+i,theme,detail,options:opts.map(([text,op],j)=>({id:'r-'+i+'-'+j,text,op,domains:domains(text)}))}));
const curated=new Set(rows.map(r=>r[1]));
for(const g of daily.filter(g=>!g.source&&!curated.has(g.text))){
 const opts=daily.filter(x=>x.source===g.text);
 // Untagged legacy images are not used to infer creative operations.
 if(opts.length)continue;
}
const clamp=(x:number)=>Math.max(-3,Math.min(3,x));
function score(m:Model,o:Option){return (m.w[o.op]||0)+o.domains.reduce((a,d)=>a+(m.domains[d]||0),0)/Math.max(1,o.domains.length)}
export function learn(m:Model,e:Encounter,chosen:Option|null,personal?:string,personalOp?:number):Model{
 const w=[...m.w],d={...m.domains};const picked=chosen||(personal&&personalOp!==undefined?{id:'personal',text:personal,op:personalOp,domains:domains(personal)}:null);
 // Pairwise logistic ranking: only explicit preference updates the model.
 if(picked){const alternatives=e.options.filter(o=>o.id!==picked.id&&o.op!==picked.op);for(const other of alternatives){const p=1/(1+Math.exp(-(score(m,picked)-score(m,other))));const step=.24*(1-p)/Math.max(1,alternatives.length);w[picked.op]=clamp(w[picked.op]+step);w[other.op]=clamp(w[other.op]-step);for(const f of picked.domains)d[f]=clamp((d[f]||0)+step*.45/Math.max(1,picked.domains.length));for(const f of other.domains)d[f]=clamp((d[f]||0)-step*.45/Math.max(1,other.domains.length));}}
 const event:Event={id:crypto.randomUUID?.()||String(Date.now()),detail:e.detail,choice:chosen?.text||personal||'',op:picked?.op??null,domains:picked?.domains||domains(personal||''),offered:e.options,date:Date.now(),personal:!!personal};
 return {w,domains:d,events:[...m.events,event],seen:{...m.seen,[e.id]:(m.seen[e.id]||0)+1}};
}
export function encounter(m:Model,previous?:Encounter,explore=false):Encounter{
 const recent=new Set(m.events.slice(-8).map(x=>x.detail));const pool=encounters.filter(e=>e.id!==previous?.id&&!recent.has(e.detail));const list=pool.length?pool:encounters.filter(e=>e.id!==previous?.id);
 const rank=list.map(e=>{const values=e.options.map(o=>score(m,o));return {e,n:(explore?-Math.min(...values):Math.max(...values))*.55-(m.seen[e.id]||0)*1.5+Math.random()*1.8}}).sort((a,b)=>b.n-a.n);
 const e=rank[0].e;return {...e,options:[...e.options].map(o=>({o,r:Math.random()})).sort((a,b)=>a.r-b.r).map(x=>x.o)};
}
export function atlas(m:Model){const counts=Array(8).fill(0),offered=Array(8).fill(0);for(const e of m.events){for(const op of new Set(e.offered.map(o=>o.op)))offered[op]++;if(e.op!==null)counts[e.op]++}return operations.map(([name,description,prompt],i)=>({name,description,prompt,i,count:counts[i],offered:offered[i],weight:m.w[i]||0}));}
export function invitation(m:Model,op:number|null){const a=atlas(m).filter(x=>x.i!==op).sort((a,b)=>a.count-b.count||a.weight-b.weight);return a[0]}
