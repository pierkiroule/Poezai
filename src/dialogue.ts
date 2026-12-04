import {garden} from './garden';
import {hash,seeds,type Plant,type Gift} from './life';
import type {Mood} from './Bloom';
export const symbols:Record<Mood,string>={light:'☀️',silk:'🪶',spark:'✨',tide:'🌊'};
const questions=[
 'quelle couleur donnerais-tu à ma journée si j’avais besoin de…',
 'que pourrait m’inspirer ton esprit poétique si je souhaitais accueillir…',
 'aide-moi à remarquer ce que j’oublie parfois de regarder…',
 'quelle poésie m’offrirais-tu pour prendre un peu de distance avec…',
 'comment pourrais-tu m’inspirer pour faire davantage de place à…',
 'quel regard poétique poserais-tu sur mon envie de…',
 'aide-moi à redécouvrir le quotidien avec…',
 'quel poème ferait naître en toi mon envie de contempler…',
 'que m’inspirerais-tu si j’avais besoin de…',
 'quel compagnon imaginaire pourrait nourrir ma journée ?',
 'aide-moi à écouter autrement…',
 'quel poème m’inspirerais-tu pour explorer…'
];
const labels=[
 ['Clarté','Douceur','Élan'],
 ['L’inattendu','Le calme','La curiosité'],
 ['Un détail','Une présence','Un passage'],
 ['La hâte','Le superflu','Les habitudes'],
 ['Un rêve','Une envie','Un souvenir'],
 ['Être plus souple','M’ancrer','Prendre de la hauteur'],
 ['Émerveillement','Humour','Tendresse'],
 ['L’eau','Le papier','L’air'],
 ['Rencontrer','Créer','Me reposer'],
 ['Une étoile','Une plume','Un galet'],
 ['Le silence','Le vivant','La musique'],
 ['Ce qui m’entoure','L’invisible','La nouveauté']
];
export type Choice={label:string;mood:Mood;symbol:string;key:string;lines:readonly string[]};
export function encounter(p:Plant,offset=0){
 const idx=(hash(p.id+p.soul)%garden.length+p.turn+offset)%garden.length;
 const q=garden[idx];
 const choices:Choice[]=q.s.map((s,i)=>({label:labels[idx][i],mood:s[1],symbol:symbols[s[1]],key:idx+':'+i,lines:s.slice(2)}));
 return {question:'Ô '+p.name+', '+questions[idx],choices};
}
const subjects:Record<Mood,string[]>={light:['Le matin','Une étoile','Le soleil','Une fenêtre','Le pollen'],silk:['Une plume','Le silence','Une feuille','La neige','Une étoffe'],spark:['Une étincelle','Un éclair','La braise','Une virgule','Le hasard'],tide:['La lune','Une vague','Le vent','Une méduse','La pluie']};
const bridges=['Dans la marge du ciel','Au revers du matin','Entre deux souffles','Au bord des heures'];
export function compose(p:Plant,c:Choice,soil:Gift[],corpus:string[],seen:string[]){
 const n=hash(p.id+':'+p.turn+':'+c.key+':'+p.soul);
 const unused=c.lines.filter(x=>!seen.includes(x)&&!p.history.includes(x));
 if(unused.length)return unused[n%unused.length];
 // Never substitute an unrelated poem for a meaningful choice.
 // Once its curated lines are exhausted, retain the theme and vary its image.
 const line=c.lines[n%c.lines.length];
 const candidates=Array.from({length:24},(_,j)=>{
 const sub=subjects[c.mood][hash(n+':'+j)%subjects[c.mood].length];
 const opening=bridges[Math.floor(j/subjects[c.mood].length)%bridges.length];
 return opening+', '+sub.toLowerCase()+' semblait murmurer : '+line.charAt(0).toLowerCase()+line.slice(1);
 });
 const fresh=candidates.filter(x=>!seen.includes(x)&&!p.history.includes(x));
 return fresh.length?fresh[n%fresh.length]:line;
}
