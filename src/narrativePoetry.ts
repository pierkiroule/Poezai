// Narrative roles are assigned before language is rendered.
// Each symbol contributes a concrete image, an affordance, or a consequence.
type Seed={id:string;name:string;noun:string;theme:string};
type Lex={s:Seed;kind:string;def:string;ind:string;de:string;at:string;image:string;gift:string};
type Candidate={text:string;question:string;rule:string;score:number};
const classes:Record<string,string>={
 sky:'0 12 38 39 40 41', wing:'1 9 30 62 63 69 74 75 76 80', water:'3 13 36 65 66 68', ground:'2 16 42 43 44 45 46 95', plant:'7 17 47 48 49 50 51 52 53', fruit:'54 55 56 57 58 59', vessel:'8 33 34 35 89 90 91 92 94 113', light:'4 15 87 99', passage:'5 21 22 23 32 97 98', thread:'11 71 82 83 84 85 119', time:'10 100 101', mirror:'6 86 110 111 112', sound:'28 29 73 102 103 104 105 106', art:'24 25 26 27 107 108 109', wind:'14 96 120', animal:'60 61 64 67 70 72 77 78 79', tool:'18 19 20 31 81 88 93 114 115 116 117 118'};
const kind=new Map(Object.entries(classes).flatMap(([k,v])=>v.split(' ').map(id=>[id,k] as const)));
const exceptions:Record<string,string>={'11':'le fil','16':'le bois','19':'la bulle','31':'la pièce de puzzle','48':'le brin d’herbe','53':'la pousse','56':'la grappe','101':'le sablier','108':'l’encre','118':'l’ours en tissu','120':'l’éventail','14':'le souffle','62':'l’oiseau','63':'le hibou','79':'le hérisson','12':'le soleil','42':'la Terre','0':'la lune'};
const place:Record<string,string>={'21':'sur le pont','22':'au bord de la fenêtre','23':'sur le seuil','32':'au pied de l’échelle','97':'au bord du chemin','98':'devant la cabane','34':'au fond du seau','33':'dans le panier','35':'dans le bocal','6':'dans le miroir','110':'sur la photographie','8':'au creux du coquillage','94':'dans la barque','5':'auprès de la serrure','90':'au fond de la tasse','92':'au fond du bol','43':'au pied de la montagne','44':'sur le rivage de l’île','45':'dans le désert','47':'sous l’arbre','2':'sur la pierre','10':'près du sablier','100':'près de l’horloge','101':'près du sablier','89':'dans la théière','91':'dans le creux de la cuillère','113':'dans l’éprouvette','112':'dans le télescope','111':'sous la loupe'};
const images:Record<string,string>={
'0':'un croissant de lumière','1':'une plume légère','2':'un grain de roche','3':'un peu d’écume','4':'une étincelle','5':'une dent de métal','6':'un éclat de reflet','7':'une promesse de pousse','8':'un murmure de mer','9':'une poussière d’aile','10':'un grain de sable','11':'un fil de soie','12':'un rayon de soleil','13':'une goutte de pluie','14':'un souffle d’air','15':'une petite flamme','16':'une veine de bois','17':'une feuille rousse','18':'une courbe sans fin','19':'une bulle irisée','20':'une aiguille aimantée','21':'une arche de pierre','22':'un carré de ciel','23':'un rai de lumière sous une porte','24':'une page blanche','25':'une lettre pliée','26':'un trait de crayon','27':'une couleur encore sans nom','28':'une note de violon','29':'un tintement','30':'un fil tendu vers le ciel','31':'une pièce manquante','32':'un barreau de bois','33':'un brin d’osier','34':'une poignée d’eau','35':'un cercle de verre','36':'une goutte d’eau','37':'un cristal de neige','38':'une bande de couleurs','39':'un morceau de nuage','40':'un point de lumière','41':'un anneau de poussière','42':'une poignée de terre','43':'une ligne de crête','44':'un peu de sable du rivage','45':'un grain de sable chaud','46':'une pierre de lave','47':'une feuille verte','48':'un brin d’herbe','49':'un filament de mycélium','50':'une épine','51':'un pétale de lotus','52':'un grain de blé','53':'une pousse tendre','54':'une peau de pomme','55':'un zeste de citron','56':'un grain de raisin','57':'un noyau de cerise','58':'une fibre de coco','59':'une tranche de kiwi','60':'une traînée d’argent','61':'un dessin de carapace','62':'un battement d’ailes','63':'une plume nocturne','64':'une plume rose','65':'une écaille','66':'un bond au-dessus de l’eau','67':'un nuage d’encre','68':'un voile translucide','69':'un grain de pollen','70':'un point rouge','71':'un fil de rosée','72':'un éclat de carapace','73':'un chant du soir','74':'un œil de plume','75':'une plume blanche','76':'un éclat de couleur','77':'une empreinte dans la terre','78':'une trace de patte','79':'une petite épine','80':'un fil de ballon','81':'une étincelle imaginaire','82':'un fil de laine','83':'un point de couture','84':'un éclat de métal','85':'une boucle de corde','86':'un cercle de lumière','87':'un prisme de couleurs','88':'un peu de glace','89':'un nuage de vapeur','90':'un parfum de café','91':'une goutte au creux du métal','92':'un cercle d’argile','93':'une assise de bois','94':'une rame','95':'un anneau de fer','96':'un pan de toile','97':'une ligne de rails','98':'une planche de bois','99':'une lueur de papier','100':'une seconde','101':'un grain de sable','102':'un tintement de vent','103':'une note suspendue','104':'un fragment de mélodie','105':'un battement sourd','106':'un pli de soufflet','107':'une trace de pigment','108':'une goutte d’encre','109':'un morceau de parchemin','110':'un instant de lumière fixé sur le papier','111':'un cercle de lumière grossie','112':'un éclat d’étoile','113':'une goutte de liquide','114':'un fil de limaille','115':'un grain de poids','116':'un éclat de cuivre','117':'un ruban défait','118':'un morceau de tissu doux','119':'un pan de laine','120':'un pli de papier'};
const gifts:Record<string,string>={sky:'la possibilité de regarder plus loin',wing:'la liberté de partir et de revenir',water:'la liberté de changer de forme',ground:'un appui qui ne devient pas une attache',plant:'le temps de grandir',fruit:'le plaisir de goûter le présent',vessel:'la place de recevoir sans retenir',light:'un regard neuf sur le familier',passage:'la possibilité d’un autre chemin',thread:'un lien qui laisse respirer',time:'le droit de ne pas se presser',mirror:'un autre regard sur ce qui est là',sound:'la liberté de se faire entendre',art:'la possibilité d’inventer la suite',wind:'la liberté de laisser passer',animal:'la liberté de suivre son propre rythme',tool:'la possibilité d’essayer autrement'};
const cap=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1);
function lex(s:Seed):Lex{
 const ind=s.noun.charAt(0).toLowerCase()+s.noun.slice(1),word=ind.replace(/^(un|une|la|le) /,'');
 const def=exceptions[s.id]||(/^[aeiouyàéèêîôùœ]/i.test(word)?'l’'+word:ind.startsWith('une ')||ind.startsWith('la ')?'la '+word:'le '+word);
 const de=def.startsWith('le ')?'du '+def.slice(3):def.startsWith('les ')?'des '+def.slice(4):'de '+def;
 const k=kind.get(s.id)||'tool';
 return {s,kind:k,def,ind,de,at:place[s.id]||'près '+de,image:images[s.id]||ind,gift:gifts[k]};
}
const actor=(x:Lex)=>['animal','wing'].includes(x.kind)&&!['1','30','80'].includes(x.s.id);
const is=(x:Lex,...k:string[])=>k.includes(x.kind);
const exact:Record<string,[string,string][]>={
 '21,27,78':[
 ['Un lapin traverse un pont inachevé en peignant lui-même les couleurs de l’autre rive.','Et si tu pouvais inventer la suite de ton chemin plutôt que la découvrir toute tracée ?'],
 ['Le lapin arrive au milieu du pont : la dernière planche est une couleur qu’il n’a pas encore inventée.','Quelle part de ton avenir aimerais-tu créer plutôt que prévoir ?'],
 ['Un lapin peint une flaque au milieu du pont ; pour la première fois, le ciel relie les deux rives.','Quel passage pourrais-tu imaginer là où tu ne voyais qu’une séparation ?']],
 '59,61,110':[
 ['La tortue a quitté la photographie pour aller goûter le monde.','Quelle part de ta vie aimerais-tu davantage vivre que regarder ?'],
 ['La tortue sort du cadre pour goûter le fruit que l’image ne pouvait lui offrir.','Quelle expérience aimerais-tu vivre plutôt que seulement imaginer ?']],
 '9,34,62':[
 ['Un papillon se pose sur le bord du seau ; dans l’eau, un oiseau continue de voler.','Qu’aimerais-tu accueillir sans chercher à le retenir ?']],
 '0,7,11':[
 ['La lune tire un fil d’argent jusqu’à une graine qui n’a jamais vu le ciel.','Qu’aimerais-tu cultiver sans savoir encore ce qui en naîtra ?']],
 '1,2,4':[
 ['Une plume se pose sur une pierre encore tiède ; la braise a changé de demeure.','Qu’est-ce qui, de ton passé, pourrait encore réchauffer ta vie ?']],
 '3,6,10':[
 ['Le miroir accueille toutes les vagues sans compter leur passage.','Quel instant aimerais-tu vivre sans chercher à le mesurer ?']]
};
export function narrativeCandidates(seeds:Seed[]):Candidate[]{
 const out:Candidate[]=[];
 const add=(rule:string,text:string,question:string,score:number)=>out.push({rule,text,question,score});
 const signature=seeds.map(s=>s.id).sort((a,b)=>+a-+b).join(',');
 for(const [text,question] of exact[signature]||[])add('authored',text,question,60);
 for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
 const [a,b,c]=order.map(i=>lex(seeds[i]));
 const A=cap(a.def),B=cap(b.def),C=cap(c.def);
 if(actor(a)&&is(b,'passage')&&is(c,'art','light','sky')){
  add('invent-path',cap(a.ind)+' s’arrête '+b.at+' ; au lieu d’attendre la suite du chemin, '+(a.ind.startsWith('une ')?'elle':'il')+' la dessine avec '+c.image+'.','Quelle part de ton chemin aimerais-tu inventer au lieu d’attendre qu’elle se dessine ?',30);
  add('unfinished-path',cap(a.ind)+' découvre '+b.at+' un passage qui ne s’ouvre qu’à la couleur '+c.de+'.','Quelle façon toute personnelle d’avancer pourrais-tu explorer ?',27);
 }
 if(actor(a)&&is(b,'mirror','art')&&is(c,'fruit','water','plant')){
  add('leave-image',A+' quitte le paysage '+b.de+' pour retrouver dans le monde '+c.image+'.','Qu’aimerais-tu éprouver plutôt que simplement observer ?',30);
  add('lived-image',cap(a.ind)+' laisse son reflet '+b.at+' et emporte '+c.image+' vers le matin.','Quelle expérience aimerais-tu faire exister au-delà de l’image que tu en as ?',27);
 }
 if(actor(a)&&is(b,'vessel')&&is(c,'wing','sky','wind','water')){
  add('receive-release',cap(a.ind)+' découvre '+b.at+' le reflet '+c.de+' : rien à retenir, tout à regarder.','Qu’aimerais-tu accueillir sans chercher à le retenir ?',29);
 }
 if(actor(a)&&is(b,'ground','plant')&&is(c,'light','sky','wing')){
  add('small-horizon',cap(a.ind)+' s’arrête '+b.at+' ; '+c.image+' suffit à faire de cette halte un autre horizon.','Quel petit appui pourrait t’ouvrir un horizon nouveau ?',25);
 }
 if(actor(a)&&is(b,'time')&&is(c,'fruit','plant','water')){
  add('unmeasured-life',cap(a.ind)+' oublie de compter les instants '+b.at+' en découvrant '+c.image+'.','À quel moment aimerais-tu rendre sa valeur sans le mesurer ?',26);
 }
 if(is(a,'plant')&&is(b,'ground','vessel')&&is(c,'sky','light','water')){
  add('hidden-growth',cap(a.ind)+' commence à pousser '+b.at+' ; '+c.image+' lui dessine un monde que personne ne voit encore.','Qu’aimerais-tu cultiver sans connaître encore le résultat ?',28);
 }
 if(is(a,'thread')&&is(b,'passage','ground')&&is(c,'wing','sky','wind')){
  add('free-connection',A+' relie '+b.def+' à '+c.def+' sans jamais se tendre assez pour retenir le ciel.','Quel lien pourrait te soutenir sans limiter ta liberté ?',27);
 }
 if(is(a,'light')&&is(b,'ground','vessel','mirror')&&is(c,'wing','plant','water')){
  add('borrowed-light',A+' s’éloigne ; '+c.image+' conserve la lumière que '+b.def+' lui a prêtée.','Qu’aimerais-tu recevoir d’une rencontre et faire vivre à ta manière ?',25);
 }
 if(is(a,'water')&&is(b,'ground','vessel','mirror')&&is(c,'time','thread','plant')){
  add('change-shape',A+' traverse le paysage '+b.de+' et laisse derrière son passage '+c.image+' que le courant n’emporte pas.','Qu’aimerais-tu laisser évoluer sans perdre ce qui compte ?',24);
 }
 if(is(a,'sound')&&is(b,'vessel','passage','ground')&&is(c,'wind','wing','water')){
  add('sound-release',A+' se tait '+b.at+' ; '+c.image+' emporte la dernière vibration.','Qu’aimerais-tu laisser résonner sans chercher à le prolonger ?',26);
 }
 if(is(a,'art')&&is(b,'mirror','ground','passage')&&is(c,'plant','sky','water')){
  add('draw-beyond',A+' dessine '+c.image+' là où '+b.def+' semblait marquer la fin du paysage.','Quelle limite pourrais-tu regarder comme le commencement d’autre chose ?',25);
 }
 if(is(a,'time')&&is(b,'plant','water','animal')&&is(c,'light','sky','fruit')){
  add('patient-event',A+' laisse passer une seconde ; '+b.def+' prend le temps de rencontrer '+c.image+'.','Quel instant aimerais-tu vivre pour lui-même plutôt que pour sa durée ?',25);
 }
 // General fallback: a meaningful event in a concrete setting, with the third seed
 // as a sensory trace; no abstract word concatenation or generic corpus lookup.
 if(actor(a)){
  add('traveller-trace',cap(a.ind)+' découvre '+b.at+' '+c.image+' et repart sans l’emporter.','Qu’aimerais-tu pouvoir apprécier sans avoir besoin de le garder ?',14);
  add('traveller-gift',cap(a.ind)+' laisse '+c.image+' '+b.at+' pour celui qui passera après.','Qu’aimerais-tu transmettre sans savoir à qui cela parviendra ?',13);
  add('traveller-discovery',cap(a.ind)+' croyait connaître '+b.def+' ; '+c.image+' lui révèle un paysage inattendu.','Qu’aimerais-tu redécouvrir dans ce qui t’est familier ?',13);
 }
 if(is(a,'vessel','mirror','passage','ground')){
  add('setting-trace',cap(a.at)+', '+b.image+' apparaît dans le reflet '+c.de+' puis disparaît avec la lumière.','Quelle beauté aimerais-tu accueillir même si elle ne dure pas ?',11);
 }
 if(is(a,'art','thread','light','sound','water','wind')){
  add('trace-bridge',A+' laisse '+b.image+' '+c.at+' ; le paysage n’est plus tout à fait le même.','Quel geste, même discret, pourrait changer ta façon d’habiter un lieu ?',12);
 }
 // The symbolic third role is not a random ending: it provides the event's trace.
 add('unexpected-trace',cap(a.at)+', '+b.image+' dessine l’ombre '+c.de+' avant que le jour ne change.','Quel détail inattendu pourrait changer ton regard sur une chose ordinaire ?',5);
 add('gift-in-place',cap(a.at)+', '+b.image+' demeure après le passage '+c.de+'.','Qu’aimerais-tu laisser derrière toi comme une trace de présence ?',5);
 }
 return out;
}
export function generateNarrative(seeds:Seed[],used:Set<string>,qUsed:Set<string>,norm:(s:string)=>string){
 const candidates=narrativeCandidates(seeds).filter(x=>!used.has(norm(x.text)));
 if(!candidates.length)return null;
 const rank=candidates.map(x=>({x,score:x.score+(qUsed.has(norm(x.question))?-2:2)+Math.random()*1.8})).sort((a,b)=>b.score-a.score);
 return rank[0].x;
}
