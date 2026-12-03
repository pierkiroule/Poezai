import {garden} from './garden';
import {hash,seeds,type Plant,type Gift} from './life';
import type {Mood} from './Bloom';
export const symbols:Record<Mood,string>={light:'☀️',silk:'🪶',spark:'✨',tide:'🌊'};
export const invitations=[
 ['que ferait fleurir l’esprit poétique qui sommeille en toi si je te confiais…',['Un éclat de nuit','Un souffle de liberté','Une larme de ciel'],['tide','light','silk']],
 ['quel secret ferais-tu germer à partir de…',['Une porte entrouverte','Un silence partagé','Une étincelle oubliée'],['light','silk','spark']],
 ['que murmurerais-tu au vent si je lui confiais…',['Un désir de voyage','Un instant suspendu','Une drôle de rencontre'],['tide','silk','spark']],
 ['de quelles couleurs habillerais-tu…',['Un matin sans nom','Une pluie de souvenirs','Un horizon nouveau'],['light','silk','tide']],
 ['quel monde inventerais-tu avec…',['Un morceau de lune','Une poignée de hasard','Une plume de lumière'],['tide','spark','light']],
 ['que deviendrait entre tes feuilles…',['Un petit mystère','Une absence de bruit','Un chemin de traverse'],['spark','silk','tide']],
 ['quelle poésie naîtrait de la rencontre entre…',['Le ciel et une fenêtre','La terre et un murmure','Le feu et une virgule'],['light','silk','spark']],
 ['que voudrais-tu offrir à…',['Un jour qui commence','Une heure sans horloge','Un rêve sans adresse'],['light','silk','tide']]
] as const;
export type Choice={label:string;mood:Mood;symbol:string;key:string;lines:readonly string[]};
export function encounter(p:Plant,offset=0){
 const turn=p.turn+offset,n=hash(p.id+p.soul),idx=(n%invitations.length+turn)%invitations.length;
 const v=invitations[idx],q=garden[(n%garden.length+turn)%garden.length];
 const choices:Choice[]=v[1].map((label,i)=>{const mood=v[2][i] as Mood;const matching=q.s.find(x=>x[1]===mood);return {label,mood,symbol:symbols[mood],key:idx+':'+i,lines:matching?matching.slice(2):[]}});
 return {question:'Ô '+p.name+', '+v[0],choices};
}
const subjects:Record<Mood,string[]>={light:['Le matin','Une étoile','Le soleil','Une fenêtre','Le pollen'],silk:['Une plume','Le silence','Une feuille','La neige','Une étoffe'],spark:['Une étincelle','Un éclair','La braise','Une virgule','Le hasard'],tide:['La lune','Une vague','Le vent','Une méduse','La pluie']};
const verbs=['a cousu','a recueilli','a inventé','a déposé','a suspendu','a dessiné','a prêté','a caché'];
const objects=['un alphabet de lumière','une syllabe sans poids','un horizon minuscule','une minute bleue','un morceau de silence','une saison de papier','un secret transparent','une fenêtre dans le temps'];
const places=['dans la marge du ciel','au revers du matin','entre deux souffles','sur le seuil du monde','dans la poche du vent','au bord des heures','sous une aile de verre'];
const articles=['une','la','un','le'];
export function compose(p:Plant,c:Choice,soil:Gift[],corpus:string[],seen:string[]){
 const n=hash(p.id+':'+p.turn+':'+c.key+':'+p.soul),pick=<T,>(a:readonly T[],s:number)=>a[hash(n+':'+s)%a.length];
 const inherited=soil.flatMap(g=>g.history).filter(Boolean);
 const dna=seeds[pick(p.genes,9)][1];
 const candidates=Array.from({length:14},(_,j)=>{const sub=pick(subjects[c.mood],j+1),obj=pick(objects,j+31),place=pick(places,j+61),verb=pick(verbs,j+91);return j%3===0?sub+' '+verb+' '+obj+' '+place+'.':j%3===1?'Au pays où '+dna+' devient un langage, '+sub.toLowerCase()+' '+verb+' '+obj+'.':sub+' '+verb+' '+obj+'. '+pick(['Le monde en gardait la couleur.','Personne ne connaissait encore cette saison.','Le ciel en fit une ponctuation.','Le vent ne sut jamais où le déposer.'],j+111)});
 const curated=[...c.lines,...garden.flatMap(q=>q.s.filter(s=>s[1]===c.mood).flatMap(s=>s.slice(2)))];
 const pool=[...(n%3===0?curated:[]),...candidates,...curated,...corpus];
 const unused=pool.filter(x=>!seen.includes(x)&&!p.history.includes(x));
 const base=pick(unused.length?unused:pool,131);
 if(inherited.length&&n%4===0){const words=pick(inherited,137).split(/\s+/).filter(w=>w.length>5).map(w=>w.replace(/[^\p{L}-]/gu,'' )).filter(Boolean);if(words.length)return base+' Le vent y murmurait encore « '+pick(words,151)+' ».';
 }
 return base;
}
