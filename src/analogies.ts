import {subjects,type Regard,type Notebook} from './regard';
import {grounded} from './sensitivePoetry';
import {tokens} from './genesis';
import {normalized} from './zaiLife';
import {morphology,motifs,hash,type Relation} from './morphology';
// Three distinct relations per subject, in the same order as the SVG morphology.
// Original, grammatical images rather than fragments assembled into verses.
const corpus:Record<string,string[][]>={
rain:[
['Deux ruisseaux qui oublient leur séparation en se rejoignant','Un fleuve miniature qui recueille les chemins de l’eau','Des voyageurs transparents qui partagent une même descente','Une rencontre de chemins qui ne laisse qu’une seule rivière'],
['Un alphabet que la gravité invente sur le verre','Une écriture que le ciel efface en l’écrivant','Le brouillon liquide du paysage','Des lignes de passage que personne ne signe'],
['Des étoiles qui auraient fondu sans perdre leur lumière','Une multitude de fenêtres dans une seule fenêtre','Des perles qui emprisonnent chacune un morceau de ciel','Une constellation dont les étoiles ont appris à tomber']],
curtain:[
['La respiration visible d’une maison','Une vague qui aurait oublié la mer','Le vent qui essaie un vêtement','Une danse dont on ne voit que la robe'],
['Une frontière qui laisse passer le souffle du dehors','Une voile tendue entre deux mondes','Une fenêtre qui bat des ailes','Un morceau de ciel pris dans les plis du tissu'],
['Un mouvement qui s’efface en laissant un pli','Une mer qui se retire sans changer de rive','Une phrase du vent qui s’achève dans le silence','Une vague qui se rendort dans le tissu']],
shadow:[
['Un arbre qui voyage sans ses racines','Une seconde peau de la lumière','Un corps dont le double ne pèse rien','Une forêt qui tient dans deux dimensions'],
['Une écriture du soleil sur le mur','Une heure devenue silhouette','Une empreinte qui se déplace sans toucher la pierre','Un dessin que le jour reprend sans cesse'],
['Des chemins qui se divisent à la surface du jour','Une ramure qui pousse sur un mur sans le traverser','Un fleuve sombre aux affluents immobiles','Une généalogie de lumière et d’absence']],
puddle:[
['Une fenêtre ouverte dans le sol','Un monde qui se regarde à l’envers','Un arbre dont les branches descendent vers le ciel','Un horizon renversé au pied du passant'],
['Un lac qui tient dans une empreinte','Un morceau d’infini à portée de chaussure','Une île de ciel entourée de pavés','Une petite frontière de gravier autour du vaste monde'],
['Un paysage que le vent peut froisser','Un miroir qui se défait et se recompose','Une photographie qui respire','Un ciel qui change de forme sans changer de place']],
grass:[
['Une ponctuation verte dans une phrase de pierre','Un printemps à la taille d’une fissure','Une forêt qui commence par un point','Une prairie qui invente son passage'],
['La terre qui entrouvre une paupière','Une frontière que le vivant rend poreuse','Un mince passage de lumière entre deux murailles','Une couture de verdure dans le gris'],
['Une multitude de chemins contenus dans une tige','Une ramure en devenir dans un espace minuscule','Un arbre encore invisible dans un brin d’herbe','Un paysage qui commence à se déplier']],
leaf:[
['Un fleuve qui se partage sans quitter sa source','Une multitude de chemins issus d’un même élan','Un arbre minuscule dessiné à l’intérieur d’une feuille','Des rivières dont chaque détour porte la même lumière'],
['Une carte de chemins que la sève relie','Une écriture dont chaque trait rejoint les autres','Un réseau de rives qui s’échangent le jour','Une dentelle qui fait circuler la lumière'],
['Une lumière qui se distribue en chemins','Un soleil partagé entre des milliers de lignes','Un jour qui se déplie jusqu’au bord du vert','Une source dont le rayonnement devient paysage']],
steam:[
['Un nuage à portée de lèvres','Une géographie que l’air emporte','Un matin qui prend son envol','Des chemins de chaleur qui se dispersent'],
['Une vague qui s’élève sans la mer','Une respiration de porcelaine','Un ruban que l’air déroule puis replie','Une danse sans sol ni danseur visible'],
['Un dessin qui s’efface avant d’être achevé','Un nuage dont il ne reste que le parfum','Une montagne que le moindre souffle dissout','Une forme qui se perd en devenant air']],
bubble:[
['Une planète provisoire sur une peau d’air','Un monde dont la frontière tient dans un souffle','Une seconde devenue sphère','Un horizon qui enveloppe le vide'],
['Un arc-en-ciel qui retient son souffle','Un jardin qui tient tout entier dans un reflet','Une fenêtre courbée autour du ciel','Une constellation de couleurs sans poids'],
['Une petite planète qui disparaît sans tomber','Une frontière qui rend le monde à l’air','Un instant dont le contour s’efface','Un cercle qui restitue au dehors ce qu’il contenait']],
dandelion:[
['Une étoile dont chaque rayon attend son propre vent','Un soleil de soie qui distribue ses voyages','Une constellation rassemblée autour d’une tige','Un bouquet de trajectoires prêtes à partir'],
['Une neige qui remonte vers le ciel','Un archipel qui prend le vent','Des parapluies sans voyageurs','Une géographie confiée au vent'],
['Une place vide qui garde la forme d’un départ','Une tige qui conserve les traces du voyage','Un fil de soie resté au bord du silence','Une carte dont certains chemins se sont envolés']],
lichen:[
['Un archipel qui grandit sans marée','Une mosaïque dont les frontières se rencontrent','Des îles qui partagent la même pierre','Un réseau de continents à hauteur de fourmi'],
['La pierre qui apprend à peindre','Une géographie qui pousse','Une couleur qui trouve sa place dans le minéral','Un paysage qui s’invente sans bruit'],
['Un atlas des lenteurs','Un continent dont la rive est un grain de pierre','Des saisons immobiles au bord d’une tache','Une frontière où le vivant et la roche se touchent']],
frost:[
['Une forêt dessinée par le froid','Des rivières de glace qui se divisent sur le verre','Une feuille que l’hiver invente sans arbre','Une ramure dont les chemins se répètent en miniature'],
['Des étoiles qui ont pris racine','Une dentelle de soleils minuscules','Un rayonnement qui cristallise dans le silence','Des roses de glace nées autour de centres invisibles'],
['Une écriture que la chaleur efface','Une forêt qui redevient rivière','Une dentelle que le jour défait','Un paysage qui disparaît en changeant d’état']],
sand:[
['Une mer qui a gardé ses vagues sans eau','Une partition écrite par le vent','Un drap à l’échelle du désert','Un rythme que le sable rend visible'],
['Une mémoire du passage de l’air','Des rides sur le visage de la terre','Une écriture que le vent relit et transforme','Un paysage qui conserve le mouvement absent'],
['Un rivage minuscule entre deux rides','Une frontière d’ombre qui sépare deux vagues immobiles','Un archipel de grains et de creux','Une crête où la lumière rencontre son envers']],
cloud:[
['Une sculpture qui oublie sa forme','Une montagne qui disparaît sans s’écrouler','Un brouillon que le ciel ne termine jamais','Un paysage qui se défait de ses contours'],
['Des îles qui ignorent la mer','Un archipel sans ancrage','Une géographie que le vent redistribue','Des morceaux de ciel qui partent à leur tour'],
['Un continent qui change de frontières','Une brèche de bleu dans une matière blanche','Une frontière sans ligne entre deux mondes','Une ouverture que le ciel dessine dans sa propre matière']],
bark:[
['Des années pliées les unes contre les autres','Un livre dont chaque page est une strie','Une peau où le temps a pris relief','Une histoire lisible du bout des doigts'],
['Un fleuve dont les chemins sont gravés dans le bois','Une carte qui se ramifie à mesure qu’on s’en approche','Un réseau de sillons qui partage le tronc','Des chemins de pluie inscrits dans la matière'],
['Un paysage de frontières minérales et végétales','Une fissure qui laisse passer un filet de jour','Des écailles entre lesquelles le silence prend place','Une peau qui garde les intervalles de sa croissance']],
web:[
['Un réseau qui partage le poids d’une seule goutte','Une harpe que le moindre souffle fait vibrer','Une constellation cousue de fils invisibles','Un paysage entier qui tremble au bout d’un fil'],
['Des étoiles reliées à un centre invisible','Une lumière qui se distribue le long des fils','Une constellation dont chaque rayon porte une perle','Un soleil dont les rayons retiennent la rosée'],
['Une dentelle qui donne une forme au vide','Des fenêtres sans murs suspendues dans l’air','Une frontière qui recueille sans enfermer','Un filet dont les ouvertures font partie du dessin']],
peel:[
['Une petite galaxie que l’on peut dérouler','Un soleil qui se déplie autour d’un parfum','Un chemin qui revient sans se rejoindre','Une coquille souple que le geste ouvre'],
['Une planète dont on déplie la peau','Un paysage qui apparaît sous un autre','Une frontière parfumée entre le fruit et le monde','Une enveloppe qui conserve la chaleur du soleil'],
['Une spirale qui garde la mémoire du geste','Une ligne qui raconte le mouvement de la main','Un été enroulé sur lui-même','Un ruban qui conserve la forme de son origine']],
stairs:[
['Une coquille que l’on traverse à pied','Un chemin qui s’enroule autour du vide','Une phrase qui monte sans point final','Un retour qui se fait à une autre hauteur'],
['Une architecture qui dessine une place au vide','Une frontière de pierre entre le proche et le lointain','Un espace tenu entre des marches','Une ouverture autour de laquelle le chemin se construit'],
['Une horloge dont les marches sont les heures','Un écho qui remonte le chemin des pas','Une succession de seuils où le jour laisse sa trace','Une spirale qui conserve le rythme de la marche']],
water:[
['Une musique dont on voit les notes','Une danse que l’eau rend visible','Des écailles de soleil qui se déplacent ensemble','Un rythme que le reflet emprunte au vent'],
['Un miroir que le mouvement réinvente','Une fenêtre dont le cadre ne reste jamais en place','Une peau de lumière qui épouse le moindre souffle','Un ciel qui change de visage sans quitter l’eau'],
['Une étoffe tissée de reflets','Un alphabet de lumière sans lettres fixes','Un réseau de chemins lumineux qui se croisent','Une dentelle qui se défait et se recompose à chaque vague']]
};
export type Analogy={text:string;op:number};
const norm=(s:string)=>normalized(s);
const rels:Relation[]=['confluence','branching','oscillation','boundary','dispersion','trace','reflection','network','spiral','emergence','radiance','dissolution'];
const cap=(s:string)=>s.trim().replace(/^c[’']est comme\s*[:….,-]?\s*/i,'').replace(/\s+/g,' ').replace(/^./u,c=>c.toLocaleUpperCase('fr'));
export function analogies(r:Regard,book:Notebook,seen:string[],round:number):Analogy[]{
 const excluded=new Set([...r.images.map(i=>norm(i.text)),...seen.map(norm)]);
 const morph=morphology(r.subject,r.visualSeed||r.id), groups=motifs[r.subject]||[];
 const subject=subjects.find(s=>s.id===r.subject);
 const anchor=tokens(r.seed),pool:{text:string;op:number;kind:number;score:number}[]=[];
 const add=(raw:string,kind:number,op:number,base:number)=>{const text=cap(raw);const key=norm(text);if(!key||text.length>220||excluded.has(key)||pool.some(p=>norm(p.text)===key))return;
 const affinity=Math.min(.65,anchor.reduce((n,a)=>n+tokens(text).reduce((v,b)=>v+(book.mind.edges?.[[a,b].sort().join('|')]||0)*.025,0),0));
 const variation=(hash(text+':'+(r.visualSeed||r.id)+':'+round)%100)/100;
 pool.push({text,kind,op,score:base+affinity+.45*variation+(kind===morph.index ? .18 : 0)})};
 const rows=corpus[r.subject];
 if(rows){rows.forEach((row,i)=>row.forEach(t=>add(t,i,rels.indexOf(groups[i]?.relation)%8,10)));
 subject?.images.forEach((t,i)=>add(t,i%3,i%8,8));}
 else{for(const t of grounded(r.seed,r.seed))add(t.text,t.op%3,t.op,9);}
 const result:Analogy[]=[];
 const similarity=(a:string,b:string)=>{const x=tokens(a),y=new Set(tokens(b));return x.filter(w=>y.has(w)).length/Math.max(1,x.length)};
 for(const k of [morph.index,...[0,1,2].filter(i=>i!==morph.index)]){
 const best=pool.filter(x=>x.kind===k&&!result.some(y=>y.text===x.text)).sort((a,b)=>(b.score-result.reduce((n,p)=>n+similarity(p.text,b.text)*2,0))-(a.score-result.reduce((n,p)=>n+similarity(p.text,a.text)*2,0)))[0];if(best)result.push(best);}
 for(const p of pool.sort((a,b)=>b.score-a.score)){if(result.length>=3)break;if(!result.some(x=>x.text===p.text))result.push(p)}
 return result;
}
