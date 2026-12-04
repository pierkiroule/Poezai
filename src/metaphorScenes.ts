// A scene is a complete metaphor: its invitation belongs to the same image.
type Seed={id:string;name:string;noun:string};
type Scene={text:string;questions:string[];rule:string;score:number};
type Lex={def:string;ind:string;de:string;in?:string;kind:string};
const groups:Record<string,string>={
 sky:'0 12 38 39 40 41', flight:'1 9 30 62 63 69 74 75 76 80', water:'3 13 36 65 66 68', earth:'2 16 42 43 44 45 46 95', growth:'7 17 47 48 49 50 51 52 53 54 55 56 57 58 59', vessel:'8 33 34 35 89 90 91 92 94 113', light:'4 15 87 99', threshold:'5 21 22 23 32 97 98', thread:'11 71 82 83 84 85 119', time:'10 100 101', mirror:'6 86 110 111 112', voice:'28 29 73 102 103 104 105 106', trace:'24 25 26 27 107 108 109', wind:'14 96 120', journey:'20 60 61 64 67 70 72 77 78 79', change:'18 19 31 81 88 114 115 116 117 118 93'};
const kinds=new Map(Object.entries(groups).flatMap(([k,v])=>v.split(' ').map(id=>[id,k] as const)));
const names:Record<string,string>={'4':'la braise','8':'le coquillage','11':'le fil','14':'le souffle','16':'le bois','19':'la bulle','31':'la pièce de puzzle','48':'le brin d’herbe','53':'la pousse','56':'la grappe','81':'la baguette','86':'la sphère','101':'le sablier','108':'l’encre','118':'l’ours en tissu','120':'l’éventail'};
function lex(s:Seed):Lex{
 const ind=s.noun.charAt(0).toLowerCase()+s.noun.slice(1);
 const word=ind.replace(/^(un|une|la|le) /,'');
 const def=names[s.id]||(/^[aeiouyhàéèêîôùœ]/i.test(word)?'l’'+word:ind.startsWith('une ')||ind.startsWith('la ')?'la '+word:'le '+word);
 const de=def.startsWith('le ')?'du '+def.slice(3):def.startsWith('la ')?'de '+def:def.startsWith('l’')?'de '+def:'de '+def;
 const inside:Record<string,string>={'8':'au creux du coquillage','33':'au fond du panier','34':'au fond du seau','35':'dans le bocal','89':'dans la théière','90':'au fond de la tasse','91':'dans le creux de la cuillère','92':'au fond du bol','94':'dans la barque','113':'dans l’éprouvette','6':'dans le miroir','86':'dans la sphère','110':'sur la photographie','111':'sous la loupe','112':'dans le télescope'};
 return{def,ind,de,in:inside[s.id],kind:kinds.get(s.id)||'change'};
}
const cap=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1);
const q={
 freedom:['Qu’aimerais-tu accueillir sans chercher à le retenir ?','À quoi aimerais-tu laisser la liberté de passer ?','Quel lien pourrait rester précieux sans devenir une attache ?'],
 anchor:['Sur quoi pourrais-tu prendre appui sans renoncer à avancer ?','Qu’est-ce qui pourrait te soutenir dans ce qui change ?','Quel repère aimerais-tu garder en explorant autre chose ?'],
 time:['Qu’aimerais-tu vivre sans chercher à en mesurer la durée ?','À quoi aimerais-tu laisser le temps de mûrir ?','Quel instant mériterait d’être vécu pour lui-même ?'],
 change:['Qu’est-ce qui pourrait changer de forme sans perdre son sens pour toi ?','Qu’aimerais-tu réinventer plutôt que recommencer à l’identique ?','Quelle part de l’inconnu serais-tu curieux d’explorer ?'],
 attention:['Qu’aimerais-tu apprendre à voir autrement ?','Quel détail de ta vie mériterait un regard nouveau ?','Qu’est-ce qui devient visible quand tu prends le temps de regarder ?'],
 passage:['Quel passage aimerais-tu ouvrir sans connaître encore la destination ?','Vers quoi aurais-tu envie de faire un premier pas ?','Quelle possibilité aimerais-tu laisser entrouverte ?'],
 link:['Qu’aimerais-tu rapprocher sans effacer ce qui les distingue ?','Quel lien aimerais-tu nourrir avec davantage de liberté ?','Qu’est-ce qui pourrait se rejoindre dans ta vie sans devoir se confondre ?'],
 growth:['Qu’aimerais-tu cultiver sans savoir encore ce qui en naîtra ?','À quoi aimerais-tu donner de la place pour grandir ?','Qu’aimerais-tu nourrir sans en attendre un résultat immédiat ?'],
 warmth:['Qu’est-ce qui, de ton passé, pourrait encore réchauffer ta vie ?','Quelle présence aimerais-tu faire durer autrement ?','Qu’aimerais-tu transmettre sans avoir à le conserver intact ?'],
 voice:['Qu’aimerais-tu entendre au-delà du bruit ordinaire ?','Quelle part de toi aimerais-tu laisser s’exprimer à sa manière ?','À quel silence aimerais-tu prêter attention ?'],
 space:['À quoi aimerais-tu faire une place sans devoir tout remplir ?','Quel espace aimerais-tu préserver pour ce qui n’est pas encore connu ?','Que pourrais-tu accueillir sans devoir aussitôt lui donner un sens ?']
};
const special:Record<string,Scene[]>={
 '9,34,62':[{text:'Dans un seau rempli de ciel, un papillon vient boire au reflet d’un oiseau.',questions:q.freedom,rule:'special-flight',score:30},{text:'Un papillon se pose sur le bord du seau ; dans l’eau, un oiseau continue de voler.',questions:q.freedom,rule:'special-flight',score:30}],
 '2,4,1':[{text:'Une plume se pose sur une pierre encore tiède ; la braise a changé de demeure.',questions:q.warmth,rule:'special-warmth',score:30}],
 '0,7,11':[{text:'La lune tire un fil d’argent jusqu’à une graine qui n’a jamais vu le ciel.',questions:q.growth,rule:'special-growth',score:30}],
 '3,6,10':[{text:'Le miroir accueille toutes les vagues sans compter leur passage.',questions:q.time,rule:'special-time',score:30}]
};
export function scenes(seeds:Seed[]):Scene[]{
 const out:Scene[]=[];
 const set=new Set(seeds.map(s=>s.id));
 for(const [ids,rows] of Object.entries(special))if(ids.split(',').every(id=>set.has(id)))out.push(...rows);
 const add=(rule:string,text:string,questions:string[],score=8)=>out.push({rule,text,questions,score});
 for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
 const [a,b,c]=order.map(i=>lex(seeds[i]));
 const A=cap(a.def),B=cap(b.def),C=cap(c.def);
 if(a.kind==='vessel'){
  add('vessel-reflection',cap(a.in||'dans '+a.def)+', '+b.def+' tient tout entier dans le reflet '+c.de+'.',q.space,9);
  // No gender agreement: the verb carries the image, not adjectives.
  add('vessel-release',A+' recueille le reflet '+b.de+' ; '+c.def+' n’a rien à y enfermer.',q.freedom,8);
  if(b.kind==='flight'||b.kind==='sky')add('vessel-sky',cap(a.in||'dans '+a.def)+', '+b.def+' rencontre le ciel que '+c.def+' ne peut retenir.',q.freedom,12);
 }
 if(a.kind==='mirror'){
  add('mirror-double',cap(a.in||'dans '+a.def)+', '+b.def+' emprunte la forme '+c.de+' sans cesser d’exister.',q.change,11);
  add('mirror-view',A+' ne garde que le reflet '+b.de+' ; '+c.def+' reste hors du cadre.',q.attention,11);
  if(c.kind==='time')add('mirror-time',A+' laisse passer '+b.def+' sans demander à '+c.def+' d’en compter les instants.',q.time,14);
 }
 if(a.kind==='thread'){
  add('thread-link',A+' dessine entre '+b.def+' et '+c.def+' un chemin qui ne les attache pas.',q.link,12);
  add('thread-mend',A+' recoud l’ombre '+b.de+' à celle '+c.de+' ; les deux formes restent libres.',q.link,10);
 }
 if(a.kind==='threshold'){
  add('threshold-shadow',A+' ouvre un passage à l’ombre '+b.de+' ; de l’autre côté, '+c.def+' attend la lumière.',q.passage,10);
  add('threshold-reflect',A+' laisse entrer le reflet '+b.de+' sans déplacer '+c.def+'.',q.space,10);
 }
 if(a.kind==='time'){
  add('time-pause',A+' laisse tomber une seconde ; '+b.def+' en fait un abri pour le reflet '+c.de+'.',q.time,12);
  add('time-free',A+' ne sait pas combien de temps '+b.def+' met à rejoindre l’ombre '+c.de+'.',q.time,11);
 }
 if(a.kind==='light'){
  add('light-shadow',A+' prête à '+b.def+' une ombre où '+c.def+' peut prendre une autre forme.',q.change,11);
  add('light-memory',A+' s’éloigne ; sur '+b.def+' demeure une lueur à peine plus grande que '+c.def+'.',q.warmth,10);
 }
 if(a.kind==='growth'){
  add('growth-light',A+' grandit dans la lumière que '+b.def+' laisse entrevoir à travers '+c.def+'.',q.growth,9);
  if(b.kind==='earth'||b.kind==='water'||b.kind==='sky')add('growth-root',A+' trouve dans l’ombre '+b.de+' assez de place pour rêver '+c.de+'.',q.growth,11);
 }
 if(a.kind==='voice'){
  add('voice-echo',A+' laisse une note sur '+b.def+' ; '+c.def+' en recueille le silence.',q.voice,11);
  add('voice-absence',A+' se tait, mais entre '+b.def+' et '+c.def+' quelque chose continue de vibrer.',q.voice,12);
 }
 if(a.kind==='trace'){
  add('trace-blank',A+' garde une place blanche entre le dessin '+b.de+' et celui '+c.de+'.',q.space,10);
  add('trace-rewrite',A+' ne fixe pas '+b.def+' : il reste une marge pour le passage '+c.de+'.',q.change,10);
 }
 if(a.kind==='earth'&&(b.kind==='flight'||b.kind==='wind'||b.kind==='water')){
  add('anchor-motion',A+' reste immobile ; '+b.def+' y dépose une trace à peine visible, semblable à l’ombre '+c.de+'.',q.anchor,13);
 }
 if(a.kind==='flight'&&(b.kind==='earth'||b.kind==='vessel'||b.kind==='growth')){
  add('flight-rest',A+' trouve un instant de repos près '+b.de+' ; le reflet '+c.de+' demeure libre de partir.',q.anchor,11);
 }
 if(a.kind==='water'){
  add('water-trace',A+' emporte le reflet '+b.de+' mais laisse sur '+c.def+' la trace de son passage.',q.change,10);
 }
 // Universal visual relations: concrete shadows, reflections and contours, no abstract noun salad.
 add('shadow-room','L’ombre '+a.de+' rejoint celle '+b.de+' ; entre elles, il reste juste assez de place pour '+c.def+'.',q.space,3);
 add('light-distance','La lumière passe entre '+a.def+' et '+b.def+' et vient dessiner sur le sol le contour '+c.de+'.',q.attention,2);
 add('trace-inverse','À côté '+a.de+', '+b.def+' dessine une ombre qui ressemble à '+c.def+'.',q.attention,2);
 }
 return out;
}
