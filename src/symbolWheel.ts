import {normalize} from './composer';
export type SymbolSeed={id:string;emoji:string;name:string;noun:string;action:string;image:string;theme:string;question:string};
const raw=[
['🌙','lune','La lune','veille sur','la clarté de la nuit','mystère','laisser mûrir dans le silence'],
['🪶','plume','Une plume','effleure','la légèreté du monde','légèreté','porter avec davantage de légèreté'],
['🪨','pierre','Une pierre','ancre','la mémoire du chemin','ancrage','retrouver comme point d’appui'],
['🌊','vague','Une vague','déplace','le rythme des marées','mouvement','laisser circuler plus librement'],
['🔥','braise','Une braise','ravive','la chaleur des possibles','élan','raviver dans ton quotidien'],
['🗝️','clé','Une clé','entrouvre','le secret des passages','ouverture','rendre possible'],
['🪞','miroir','Un miroir','reflète','la lumière des reflets','regard','regarder autrement'],
['🌱','graine','Une graine','cultive','la patience des commencements','croissance','voir grandir'],
['🐚','coquillage','Un coquillage','écoute','la rumeur du lointain','écoute','écouter plus attentivement'],
['🦋','papillon','Un papillon','transforme','la fragilité des métamorphoses','transformation','transformer à ton rythme'],
['⏳','sablier','Un sablier','mesure','le passage des heures','temps','laisser prendre son temps'],
['🧵','fil','Un fil de soie','relie','la finesse des liens','lien','relier dans ta vie'],
['☀️','soleil','Un soleil','illumine','la chaleur du matin','lumière','éclairer d’un regard nouveau'],
['🌧️','pluie','Une pluie','abreuve','la douceur des gouttes','renouvellement','laisser se renouveler'],
['🌬️','souffle','Un souffle','soulève','la liberté de l’air','liberté','laisser respirer'],
['🕯️','bougie','Une bougie','éclaire','la lueur des veillées','présence','accueillir dans l’instant'],
['🪵','bois','Un morceau de bois','abrite','la mémoire des arbres','ancrage','préserver de ton histoire'],
['🍂','feuille','Une feuille','libère','la danse des saisons','détachement','laisser partir sans te presser'],
['🌀','spirale','Une spirale','enroule','le retour des chemins','cycle','retrouver sous une forme nouvelle'],
['🫧','bulle','Une bulle','suspend','la transparence de l’instant','fragilité','savourer même brièvement'],
['🧭','boussole','Une boussole','oriente','la direction des voyages','orientation','choisir comme direction'],
['🌉','pont','Un pont','rapproche','la distance entre deux rives','lien','rapprocher dans ton quotidien'],
['🪟','fenêtre','Une fenêtre','cadre','la promesse du dehors','ouverture','accueillir du monde extérieur'],
['🚪','porte','Une porte','protège','la liberté des seuils','limite','ouvrir ou préserver'],
['📖','livre','Un livre','raconte','la mémoire des pages','récit','raconter autrement'],
['✉️','lettre','Une lettre','confie','la douceur des mots','expression','mettre en mots'],
['✏️','crayon','Un crayon','dessine','la liberté des lignes','création','inventer à ta manière'],
['🎨','palette','Une palette','colore','la variété des nuances','création','nuancer dans ta façon de voir'],
['🎻','violon','Un violon','accorde','la vibration des cordes','harmonie','accorder dans ta vie'],
['🔔','cloche','Une cloche','réveille','la clarté des résonances','attention','remarquer davantage'],
['🪁','cerf-volant','Un cerf-volant','entraîne','la liberté des hauteurs','liberté','explorer sans perdre tes repères'],
['🧩','puzzle','Une pièce de puzzle','complète','la beauté des fragments','composition','assembler autrement'],
['🪜','échelle','Une échelle','rapproche','la mesure des hauteurs','progression','essayer pas à pas'],
['🧺','panier','Un panier','recueille','la richesse des petites choses','récolte','recueillir de précieux'],
['🪣','seau','Un seau','contient','la fraîcheur des sources','ressource','puiser dans tes ressources'],
['🫙','bocal','Un bocal','préserve','la transparence des souvenirs','mémoire','conserver de cet instant'],
['💧','goutte','Une goutte','désaltère','la délicatesse de l’eau','fluidité','laisser couler naturellement'],
['❄️','flocon','Un flocon','adoucit','la singularité du froid','singularité','accueillir dans ta singularité'],
['🌈','arc-en-ciel','Un arc-en-ciel','nuance','la rencontre des couleurs','diversité','voir dans toute sa diversité'],
['☁️','nuage','Un nuage','enveloppe','la lenteur du ciel','rêverie','imaginer sans contrainte'],
['⭐','étoile','Une étoile','guide','la clarté du lointain','orientation','garder comme repère'],
['🪐','planète','Une planète','attire','la distance des mondes','ailleurs','découvrir au-delà du familier'],
['🌍','terre','La Terre','porte','la ronde du vivant','appartenance','honorer dans tes liens au vivant'],
['🏔️','montagne','Une montagne','surplombe','la grandeur des reliefs','perspective','observer avec du recul'],
['🏝️','île','Une île','accueille','la solitude des rivages','espace','préserver comme espace personnel'],
['🏜️','désert','Un désert','révèle','la richesse du dépouillement','essentiel','retrouver d’essentiel'],
['🌋','volcan','Un volcan','soulève','la force des profondeurs','énergie','mettre en mouvement avec douceur'],
['🌳','arbre','Un arbre','abrite','la patience des racines','croissance','nourrir dans la durée'],
['🌿','herbe','Un brin d’herbe','frôle','la souplesse du vivant','souplesse','aborder avec souplesse'],
['🍄','champignon','Un champignon','dévoile','la richesse des sous-bois','invisible','remarquer derrière les apparences'],
['🌵','cactus','Un cactus','préserve','la réserve des terres sèches','préservation','préserver pour toi'],
['🪷','lotus','Un lotus','déplie','la délicatesse des eaux','émergence','laisser émerger'],
['🌾','épi','Un épi','égrène','la générosité des moissons','abondance','reconnaître de déjà présent'],
['🍃','feuillage','Une pousse','berce','la fraîcheur des feuillages','renouveau','accueillir de nouveau'],
['🍎','pomme','Une pomme','offre','la saveur des récoltes','saveur','savourer pleinement'],
['🍋','citron','Un citron','réveille','la vivacité des saveurs','vivacité','retrouver de vivant'],
['🍇','raisin','Une grappe','rassemble','la générosité des grappes','ensemble','partager avec d’autres'],
['🍒','cerise','Une cerise','colore','la surprise des récoltes','plaisir','t’offrir comme petit plaisir'],
['🥥','noix de coco','Une noix de coco','abrite','le secret des écorces','intimité','garder pour toi'],
['🥝','kiwi','Un kiwi','dévoile','la surprise des textures','découverte','redécouvrir'],
['🐌','escargot','Un escargot','explore','la lenteur des voyages','rythme','faire à ton propre rythme'],
['🐢','tortue','Une tortue','porte','la sagesse des carapaces','protection','protéger tout en restant ouvert'],
['🐦','oiseau','Un oiseau','traverse','la liberté des chants','liberté','exprimer plus librement'],
['🦉','hibou','Un hibou','observe','la finesse des regards nocturnes','observation','observer autrement'],
['🦩','flamant','Un flamant','équilibre','la grâce des appuis','équilibre','équilibrer avec délicatesse'],
['🐟','poisson','Un poisson','sillonne','la fluidité des courants','fluidité','laisser évoluer naturellement'],
['🐬','dauphin','Un dauphin','accompagne','la joie des traversées','compagnie','partager comme une traversée'],
['🐙','pieuvre','Une pieuvre','explore','la multiplicité des gestes','possibles','explorer parmi tes possibilités'],
['🪼','méduse','Une méduse','suspend','la transparence des profondeurs','souplesse','laisser flotter un instant'],
['🐝','abeille','Une abeille','butine','la générosité du pollen','échange','faire circuler autour de toi'],
['🐞','coccinelle','Une coccinelle','parsème','la surprise des détails','attention','remarquer dans les petites choses'],
['🕸️','toile','Une toile','tisse','la finesse des connexions','lien','tisser avec patience'],
['🪲','scarabée','Un scarabée','déplace','la ténacité des petits gestes','persévérance','poursuivre à ton rythme'],
['🦗','grillon','Un grillon','rythme','la musique du soir','rythme','écouter de ton propre rythme'],
['🦚','paon','Un paon','déploie','la richesse des couleurs','expression','laisser s’exprimer'],
['🦢','cygne','Un cygne','effleure','la grâce des surfaces','grâce','aborder avec douceur'],
['🦜','perroquet','Un perroquet','réinvente','la diversité des voix','expression','dire avec tes propres mots'],
['🦌','cerf','Un cerf','traverse','la quiétude des clairières','présence','accueillir avec attention'],
['🐇','lapin','Un lapin','frôle','la douceur des passages','douceur','approcher avec douceur'],
['🦔','hérisson','Un hérisson','protège','la tendresse des refuges','limite','préserver sans te refermer'],
['🎈','ballon','Un ballon','soulève','la légèreté des envols','légèreté','alléger un peu'],
['🪄','baguette','Une baguette','métamorphose','la surprise des possibles','transformation','imaginer autrement'],
['🧶','pelote','Une pelote','dénoue','la patience des entrelacs','dénouement','dénouer avec patience'],
['🪡','aiguille','Une aiguille','recoud','la délicatesse des coutures','réparation','rapprocher avec délicatesse'],
['🧷','épingle','Une épingle','retient','la fragilité des assemblages','attention','maintenir avec soin'],
['🪢','nœud','Un nœud','assemble','la complexité des attaches','lien','relier ou délier'],
['🔮','sphère','Une sphère','reflète','la profondeur des transparences','mystère','laisser demeurer mystérieux'],
['💎','cristal','Un cristal','réfracte','la pluralité des éclats','nuance','regarder sous plusieurs angles'],
['🧊','glace','Un glaçon','rafraîchit','la lenteur du dégel','transition','laisser évoluer doucement'],
['🫖','théière','Une théière','réchauffe','la douceur des infusions','accueil','accueillir dans un moment tranquille'],
['☕','tasse','Une tasse','contient','la chaleur des gestes ordinaires','quotidien','savourer dans l’ordinaire'],
['🥄','cuillère','Une cuillère','recueille','la mesure des petites choses','mesure','accueillir en petite quantité'],
['🥣','bol','Un bol','abrite','la rondeur des récipients','accueil','faire entrer dans ton quotidien'],
['🪑','chaise','Une chaise','soutient','la simplicité des appuis','repos','t’accorder comme moment de repos'],
['🛶','barque','Une barque','traverse','la patience des traversées','voyage','traverser à ton rythme'],
['⚓','ancre','Une ancre','stabilise','la fidélité des profondeurs','ancrage','garder comme appui'],
['⛵','voile','Une voile','accueille','la force des vents','adaptation','accueillir sans tout maîtriser'],
['🛤️','voie','Une voie','dessine','la continuité des chemins','direction','explorer comme chemin'],
['🛖','cabane','Une cabane','abrite','la chaleur des refuges','refuge','préserver comme refuge'],
['🏮','lanterne','Une lanterne','éclaire','la douceur des veilles','lumière','éclairer avec douceur'],
['🕰️','horloge','Une horloge','égrène','la mesure des instants','temps','vivre sans compter'],
['⌛','clepsydre','Un autre sablier','recueille','la lenteur des grains','patience','laisser venir sans hâte'],
['🎐','carillon','Un carillon','accorde','la musique du vent','écoute','entendre autrement'],
['🎵','note','Une note','fait vibrer','la présence des mélodies','résonance','laisser résonner'],
['🎶','mélodie','Une mélodie','relie','la continuité des sons','harmonie','harmoniser en toi'],
['🥁','tambour','Un tambour','rythme','la pulsation des instants','rythme','écouter dans ton rythme'],
['🪗','accordéon','Un accordéon','déplie','la respiration des sons','souffle','laisser respirer davantage'],
['🖌️','pinceau','Un pinceau','effleure','la douceur des pigments','création','colorer de ton imaginaire'],
['🖋️','encre','Une plume d’encre','trace','la liberté des alphabets','écriture','écrire à ta manière'],
['📜','parchemin','Un parchemin','conserve','la profondeur des récits','mémoire','transmettre de ton histoire'],
['📷','photographie','Une photographie','retient','la lumière des instants','attention','remarquer avant que cela ne passe'],
['🔍','loupe','Une loupe','agrandit','la richesse des détails','curiosité','examiner avec curiosité'],
['🔭','télescope','Un télescope','rapproche','la distance des étoiles','exploration','explorer au-delà du visible'],
['🧪','éprouvette','Une éprouvette','mélange','la surprise des rencontres','expérimentation','expérimenter sans certitude'],
['🧲','aimant','Un aimant','attire','la force des affinités','affinité','reconnaître comme affinité'],
['⚖️','balance','Une balance','équilibre','la délicatesse des mesures','équilibre','rééquilibrer à ta façon'],
['🪙','pièce','Une pièce','reflète','la valeur des petits trésors','valeur','reconnaître comme précieux'],
['🎁','cadeau','Un cadeau','enveloppe','la joie des surprises','don','offrir librement'],
['🧸','ours','Un ours de tissu','berce','la tendresse des souvenirs','tendresse','accueillir avec tendresse'],
['🧣','écharpe','Une écharpe','enveloppe','la douceur des étoffes','chaleur','entourer de douceur'],
['🪭','éventail','Un éventail','déploie','la fraîcheur des souffles','ouverture','laisser se déployer']
];
export const symbols:SymbolSeed[]=raw.map(([emoji,name,noun,action,image,theme,question],i)=>({id:String(i),emoji,name,noun,action,image,theme,question}));
export const byId=(id:string)=>symbols.find(s=>s.id===id);
export type Learning=Record<string,{kept:number;composted:number}>;
export function draw(previous:string[]=[],learning:Learning={}):string[]{
 const old=new Set(previous);return symbols.map(s=>({id:s.id,score:Math.random()*5+(old.has(s.id)?-8:0)+Math.min(3,learning[s.id]?.kept||0)*.13-Math.min(3,learning[s.id]?.composted||0)*.08})).sort((a,b)=>b.score-a.score).slice(0,12).map(s=>s.id)
}
const frames=[
 (a:SymbolSeed,b:SymbolSeed,c:SymbolSeed,k:string)=>a.noun+' '+b.action+' '+c.image+' '+k+'.',
 (a:SymbolSeed,b:SymbolSeed,c:SymbolSeed,k:string)=>'Entre '+a.name+' et '+b.name+', '+c.noun.toLowerCase()+' invente un passage '+k+'.',
 (a:SymbolSeed,b:SymbolSeed,c:SymbolSeed,k:string)=>a.noun+' confie à '+b.image+' un peu de '+c.image.replace(/^l[ae] |^les |^l’/,'')+' '+k+'.',
 (a:SymbolSeed,b:SymbolSeed,c:SymbolSeed,k:string)=>'Si '+a.noun.toLowerCase()+' rencontrait '+b.image+', '+c.noun.toLowerCase()+' pourrait en faire un paysage '+k+'.',
 (a:SymbolSeed,b:SymbolSeed,c:SymbolSeed,k:string)=>a.noun+' se souvient de '+b.image+' tandis que '+c.noun.toLowerCase()+' dessine une autre rive '+k+'.',
 (a:SymbolSeed,b:SymbolSeed,c:SymbolSeed,k:string)=>'Dans '+b.image+', '+a.noun.toLowerCase()+' découvre '+c.image+' '+k+'.',
 (a:SymbolSeed,b:SymbolSeed,c:SymbolSeed,k:string)=>a.noun+' et '+b.noun.toLowerCase()+' se rencontrent : '+c.image+' prend une forme nouvelle '+k+'.',
 (a:SymbolSeed,b:SymbolSeed,c:SymbolSeed,k:string)=>'Il suffit parfois de '+a.image+' pour que '+b.noun.toLowerCase()+' révèle '+c.image+' '+k+'.'
];
const tails=['au revers du jour','entre deux silences','dans la marge du monde','sans troubler le ciel','à la lisière du matin','loin des horloges','sur un chemin encore invisible','dans la lumière oblique','sans presser les saisons','au creux d’un instant','dans un pli du temps','à l’ombre des possibles','au fil des heures','entre ciel et terre','sans retenir le vent','à travers les ombres'];
export function generate(ids:string[],seen:string[],questions:string[]){
 const chosen=ids.map(byId).filter((s):s is SymbolSeed=>!!s);if(chosen.length!==3)return null;
 const used=new Set(seen.map(normalize)),qUsed=new Set(questions.map(normalize));
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].sort(()=>Math.random()-.5);
 const candidates:string[]=[];
 // Explicitly mention the second symbol even when its verb alone would not identify it.
 for(const order of perms){const [a,b,c]=order.map(i=>chosen[i]);for(let f=0;f<frames.length;f++){if(f===0||f===2)continue;for(const tail of tails)candidates.push(frames[f](a,b,c,tail))}}
 const fresh=candidates.filter(t=>!used.has(normalize(t)));
 if(!fresh.length)return null;
 const text=fresh[Math.floor(Math.random()*fresh.length)];
 const [a,b,c]=chosen;const qs=[
 'Entre '+a.theme+', '+b.theme+' et '+c.theme+', qu’aimerais-tu '+c.question+' ?',
 'Que pourrait t’inspirer la rencontre entre '+a.name+', '+b.name+' et '+c.name+' pour la suite de ta journée ?',
 'Si '+a.name+', '+b.name+' et '+c.name+' devenaient trois invitations, laquelle aimerais-tu explorer dans ta vie ?',
 'Qu’aimerais-tu '+a.question+', tout en laissant une place à '+b.theme+' et à '+c.theme+' ?',
 'Quel rapprochement entre '+a.theme+', '+b.theme+' et '+c.theme+' fait écho à ce que tu vis aujourd’hui ?',
 'Dans ta vie, quelle place aimerais-tu donner à '+a.theme+', à '+b.theme+' et à '+c.theme+' ?'
 ];
 // Use natural article constructions and keep the invitation open, rather than a prediction.
 const natural=[...qs.filter((_,i)=>i===1||i===2), 'Qu’aimerais-tu '+c.question+' en laissant cette image de '+a.name+' et de '+b.name+' t’accompagner ?', 'Que pourrait changer dans ton regard sur la vie cette rencontre entre '+a.name+', '+b.name+' et '+c.name+' ?', 'Si cette poésie ouvrait un passage dans ton quotidien, qu’aimerais-tu y découvrir ?', 'À quel moment de ton existence ces trois images pourraient-elles faire écho ?'];
 const available=natural.filter(q=>!qUsed.has(normalize(q)));
 const question=(available.length?available:natural)[Math.floor(Math.random()*(available.length||natural.length))];
 return {text,question};
}
