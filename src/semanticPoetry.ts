// Symbolic meaning precedes the writing. Complete authored poem/question pairs,
// never noun substitution. Each constellation is ranked by coverage of all three seeds.
type Seed={id:string;theme:string};
type Axis='presence'|'memory'|'freedom'|'root'|'change'|'patience'|'sense'|'link'|'space'|'wonder'|'voice'|'direction';
const groups:Record<Axis,string>={
 presence:'0 12 15 19 29 37 63 70 77 90 110 111',
 memory:'2 8 16 24 25 35 100 109 110 118',
 freedom:'1 3 9 14 30 39 62 65 66 75 80 96 120',
 root:'2 7 16 42 43 47 50 61 79 93 95 98',
 change:'4 9 17 18 27 31 37 46 49 53 67 81 83 88 107 113',
 patience:'7 10 17 32 47 51 52 60 61 72 88 101',
 sense:'13 19 36 48 51 54 55 56 57 58 59 64 68 69 73 89 90 91 92 119',
 link:'11 21 25 28 31 33 56 66 69 71 76 82 83 84 85 104 106 114 117 118',
 space:'5 8 22 23 33 34 35 44 45 50 58 79 86 92 94 98',
 wonder:'0 6 19 38 40 41 44 45 63 68 74 81 86 87 111 112',
 voice:'14 24 26 28 29 62 73 76 99 102 103 104 105 106 108 109',
 direction:'5 20 21 22 23 30 32 40 43 60 64 72 77 78 94 95 96 97 112 115 116'
};
const axes=(id:string)=> (Object.keys(groups) as Axis[]).filter(k=>groups[k].split(' ').includes(id));
type Entry={axes:Axis[];text:string;question:string};
const book:Entry[]=[];
function add(a:string, pairs:string[][]){for(const [text,question] of pairs)book.push({axes:a.split(' ') as Axis[],text,question})}
add('memory patience sense presence',[
['La tortue a quitté la photographie pour aller goûter le monde.','Quelle part de ta vie aimerais-tu davantage vivre que regarder ?'],
['Le fruit mûrit hors du cadre ; aucune photographie ne connaît sa saveur.','Quel moment aimerais-tu vivre sans chercher à en garder une trace ?'],
['Un album de souvenirs ne remplacera jamais le parfum du premier matin de printemps.','Qu’aimerais-tu éprouver à nouveau plutôt que simplement te rappeler ?'],
['La lumière a changé depuis que tu as fermé l’album ; dehors, les arbres continuent de grandir.','Quelle place pourrais-tu laisser au présent dans ton histoire ?']
]);
add('freedom space link',[
['Un papillon se pose sur le bord du seau ; dans l’eau, un oiseau continue de voler.','Qu’aimerais-tu accueillir sans chercher à le retenir ?'],
['Une fenêtre ouverte garde mieux le souvenir des oiseaux qu’une cage vide.','Quel lien aimerais-tu laisser respirer davantage ?'],
['Les mains ouvertes ont aussi une façon de tenir les choses.','Que signifie pour toi prendre soin sans posséder ?'],
['La barque ne demande pas à la rivière de rester.','Quel attachement pourrait accompagner un changement sans l’empêcher ?']
]);
add('root freedom direction',[
['Les racines ne demandent pas aux branches de rester près du sol.','Sur quoi aimerais-tu prendre appui pour aller plus loin ?'],
['L’ancre connaît le fond de la mer, mais elle ignore le prochain rivage.','Quel repère aimerais-tu garder sans renoncer à découvrir ?'],
['Un arbre ne choisit pas entre ses racines et le ciel.','Comment pourrais-tu rester fidèle à toi-même tout en évoluant ?'],
['Le chemin emporte un peu de terre sous chaque semelle.','Qu’aimerais-tu emporter de ton histoire dans une nouvelle étape ?']
]);
add('root memory change',[
['La cendre a oublié la forme du bois, mais la terre s’en souvient.','Qu’aimerais-tu transformer sans effacer ce qui a compté ?'],
['Une pierre garde un peu de soleil longtemps après le coucher du jour.','Qu’est-ce qui, de ton passé, pourrait encore réchauffer ta vie ?'],
['Un vieux mur accueille une plante à l’endroit même où une pierre manque.','Quelle autre forme pourrait prendre quelque chose que tu croyais terminé ?'],
['La souche ne ressemble plus à l’arbre ; pourtant la mousse y trouve une demeure.','Qu’aimerais-tu reconnaître dans ce qui a changé ?']
]);
add('patience change direction',[
['La chenille ne dessine pas ses ailes avant de s’endormir.','Quelle évolution pourrais-tu laisser venir sans en prévoir la forme ?'],
['Il faut parfois plusieurs printemps pour qu’une graine trouve son chemin vers le ciel.','À quoi aimerais-tu laisser davantage de temps ?'],
['La rivière ne polit pas ses pierres en une seule nuit.','Quel changement aimerais-tu accompagner à ton propre rythme ?'],
['Le sentier se précise sous les pas, pas sous les cartes.','Quel premier geste pourrais-tu essayer sans connaître la suite ?']
]);
add('wonder patience root',[
['La lune tire un fil d’argent jusqu’à une graine qui n’a jamais vu le ciel.','Qu’aimerais-tu cultiver sans savoir encore ce qui en naîtra ?'],
['Sous la terre, une racine explore un paysage que les yeux ne connaissent pas.','Qu’aimerais-tu laisser grandir loin du regard des autres ?'],
['Une graine porte un paysage que personne n’a encore photographié.','Quelle possibilité aimerais-tu nourrir sans la définir trop vite ?'],
['Le lichen écrit sur la pierre avec une patience que les calendriers ignorent.','Qu’aimerais-tu faire exister sans te soucier de la vitesse ?']
]);
add('presence freedom patience',[
['Le miroir accueille toutes les vagues sans compter leur passage.','Quel instant aimerais-tu vivre sans chercher à le mesurer ?'],
['La mer n’a pas besoin de retenir une vague pour en accueillir une autre.','À quoi aimerais-tu laisser la liberté de passer ?'],
['Le vent traverse le jardin sans emporter le parfum des fleurs.','Qu’aimerais-tu laisser passer sans perdre ce qui compte ?'],
['Le jour ne demande pas à l’oiseau combien de temps durera son chant.','Quel plaisir aimerais-tu retrouver sans lui demander d’être utile ?']
]);
add('sense presence wonder',[
['Une goutte de pluie contient tout un ciel que personne ne regarde.','Quel détail de ton quotidien aimerais-tu redécouvrir ?'],
['La tasse refroidit ; le parfum du thé continue de voyager dans la pièce.','À quelle sensation aimerais-tu offrir un peu plus de présence ?'],
['Le monde tient parfois dans la fraîcheur d’un fruit ouvert.','Qu’est-ce qui rend un instant véritablement vivant pour toi ?'],
['Une fenêtre de buée suffit pour dessiner un autre paysage.','Qu’aimerais-tu regarder avec une curiosité nouvelle ?']
]);
add('link voice space',[
['Deux silences peuvent se tenir compagnie sans inventer de mots.','Que pourrais-tu partager sans avoir besoin de l’expliquer ?'],
['Le violon a besoin d’un espace vide pour que le bois se mette à chanter.','Quelle place aimerais-tu laisser à ce qui ne se dit pas ?'],
['Un fil relie deux rives sans leur demander de devenir une seule terre.','Comment aimerais-tu être proche sans perdre ta singularité ?'],
['La corde vibre parce que ses deux extrémités ne se touchent pas.','Quelle distance pourrait aussi faire vivre un lien ?']
]);
add('space change freedom',[
['Une porte entrouverte suffit parfois à changer la taille d’une pièce.','À quelle possibilité aimerais-tu faire une place ?'],
['Le vent entre par la fenêtre sans demander au paysage de déménager.','Qu’aimerais-tu accueillir de nouveau sans tout bouleverser ?'],
['La clé n’a pas besoin de connaître la maison pour ouvrir une porte.','Quelle exploration aimerais-tu tenter sans tout maîtriser ?'],
['Le papillon ne conserve pas la forme du cocon pour se souvenir d’où il vient.','Quelle forme ancienne pourrais-tu laisser évoluer librement ?']
]);
add('memory voice link',[
['Une lettre peut traverser les années sans perdre la chaleur d’une main.','Qu’aimerais-tu transmettre de ce qui compte pour toi ?'],
['Le coquillage ne conserve pas la mer ; il en prolonge le murmure.','Quelle présence aimerais-tu retrouver autrement ?'],
['Un refrain oublié revient parfois avec le parfum d’une maison.','Quel souvenir te relie encore à quelque chose de vivant ?'],
['Le fil d’un récit passe de main en main et change de couleur.','Quelle histoire aimerais-tu raconter à ta manière ?']
]);
add('sense change wonder',[
['La pluie ne change pas la pierre ; elle lui prête des couleurs invisibles à sec.','Qu’aimerais-tu découvrir sous un regard différent ?'],
['Un fruit coupé révèle une constellation que sa peau ne laissait pas deviner.','Qu’aimerais-tu explorer au-delà des apparences ?'],
['Le pinceau trempé dans l’eau claire dessine encore, mais personne ne voit le trait.','Quel geste créatif aimerais-tu faire sans attendre de reconnaissance ?'],
['La neige donne au jardin un alphabet que le soleil effacera demain.','Quelle beauté éphémère aimerais-tu accueillir ?']
]);
add('direction wonder space',[
['Une boussole ne sait rien de la beauté des détours.','Quel détour pourrais-tu t’autoriser ?'],
['La carte s’arrête au bord du papier, pas le paysage.','Quel possible se trouve peut-être au-delà de tes repères habituels ?'],
['Une étoile indique une direction sans tracer le chemin.','Qu’aimerais-tu prendre comme repère sans en faire une obligation ?'],
['Le télescope rapproche les étoiles sans raccourcir la nuit.','Quelle distance aimerais-tu explorer autrement ?']
]);
add('root space sense',[
['La cabane n’a pas besoin d’être grande pour abriter le bruit de la pluie.','De quel espace simple aimerais-tu prendre soin ?'],
['Au creux d’une pierre, une goutte trouve un refuge à sa mesure.','Qu’est-ce qui te donne le sentiment d’avoir une place ?'],
['Le bol vide attend sans impatience la chaleur des mains.','Qu’aimerais-tu accueillir sans devoir tout remplir ?'],
['L’ombre d’un arbre est un abri qui se déplace avec le jour.','Quel refuge pourrait t’accompagner même lorsque les choses changent ?']
]);
add('voice change wonder',[
['Une note fausse ouvre parfois une porte que la partition ignorait.','Quel écart aimerais-tu accueillir comme une possibilité créative ?'],
['L’encre a débordé ; un oiseau apparaît là où devait finir le trait.','Qu’aimerais-tu faire naître de ce qui ne s’est pas passé comme prévu ?'],
['Un mot oublié laisse dans la phrase assez de place pour un autre monde.','Qu’aimerais-tu exprimer à ta manière plutôt que répéter ?'],
['Le vent joue du carillon sans jamais relire sa partition.','Quelle liberté aimerais-tu retrouver dans ta façon de créer ?']
]);
add('link change patience',[
['On peut recoudre une étoffe sans rendre invisible la couture.','Qu’aimerais-tu réparer sans effacer son histoire ?'],
['Un nœud se défait mieux lorsque les deux fils ont de la place.','Que pourrais-tu aborder avec davantage de douceur et de patience ?'],
['La greffe ne demande pas à deux arbres d’avoir le même passé.','Quelle différence pourrait devenir une richesse dans une relation ?'],
['Les pierres d’un pont ne se ressemblent pas ; elles se soutiennent.','Quelle complémentarité aimerais-tu reconnaître ?']
]);
add('presence memory voice',[
['Le silence après la musique appartient encore un peu à la mélodie.','Qu’aimerais-tu laisser résonner sans chercher à le prolonger ?'],
['Une photographie est muette, mais le jour où elle fut prise ne l’était pas.','Quel souvenir aimerais-tu retrouver par une sensation plutôt que par une image ?'],
['La cloche a fini de sonner ; quelqu’un écoute encore.','À quoi aimerais-tu prêter attention après que le bruit s’est dissipé ?'],
['Le matin écrit sur les vitres des mots que personne ne doit conserver.','Quel instant aimerais-tu accueillir sans le fixer ?']
]);
add('freedom sense change',[
['Le vent ne sait pas quelle couleur prendront les feuilles qu’il soulève.','Quel mouvement aimerais-tu suivre sans connaître d’avance son résultat ?'],
['Un fruit tombe de l’arbre et découvre un autre parfum au contact de la terre.','Qu’aimerais-tu découvrir en changeant de perspective ?'],
['Le papillon ne rapporte aucune preuve de la fleur qu’il vient de visiter.','Quelle expérience aimerais-tu savourer pour elle-même ?'],
['L’eau prend la forme du bol sans oublier comment couler.','Comment aimerais-tu t’adapter sans perdre ta liberté ?']
]);
add('direction link freedom',[
['Deux barques suivent le même courant sans avoir besoin de la même rame.','Quel chemin aimerais-tu partager tout en gardant ton rythme ?'],
['Un pont appartient autant à ceux qui partent qu’à ceux qui reviennent.','Qu’aimerais-tu rendre possible dans un lien ?'],
['Le fil du cerf-volant ne dessine pas la route du vent.','Comment accompagner quelqu’un sans choisir son chemin à sa place ?'],
['Les oiseaux migrateurs changent de place au fil du voyage.','Quelle manière de partager l’effort te conviendrait ?']
]);
add('space presence patience',[
['Le jardin ne pousse pas plus vite quand on ouvre toutes les fenêtres.','À quoi aimerais-tu laisser de l’espace et du temps ?'],
['Une chaise vide n’est pas toujours une absence ; elle peut être une invitation.','Quelle place aimerais-tu laisser libre dans ta journée ?'],
['La nuit n’a pas besoin d’être remplie pour préparer le matin.','Quel moment de disponibilité aimerais-tu préserver ?'],
['Le sable retombe dans le sablier sans demander à la main de le hâter.','Quel rythme te semblerait plus juste aujourd’hui ?']
]);
add('memory direction wonder',[
['Une vieille carte peut devenir le papier d’un bateau neuf.','Qu’aimerais-tu faire de neuf avec ce que tu as déjà vécu ?'],
['La lune éclaire un sentier que les souvenirs ne connaissent pas.','Quelle direction aimerais-tu explorer au-delà du familier ?'],
['Le phare ne garde pas les navires qu’il a guidés.','Quel repère de ton histoire pourrait encore t’aider à avancer ?'],
['Une étoile ancienne éclaire parfois un regard tout neuf.','Qu’aimerais-tu redécouvrir dans ce que tu croyais connaître ?']
]);
export function semanticBook(seeds:Seed[],used:Set<string>,qUsed:Set<string>,norm:(s:string)=>string){
 const profiles=seeds.map(s=>axes(s.id));
 const exact=seeds.map(s=>s.id).sort((a,b)=>+a-+b).join(',');
 const signature:Record<string,string[]>={'59,61,110':['La tortue a quitté la photographie','Le fruit mûrit hors du cadre'],'9,34,62':['Un papillon se pose sur le bord du seau'],'1,2,4':['Une pierre garde un peu de soleil'],'0,7,11':['La lune tire un fil'],'3,6,10':['Le miroir accueille toutes les vagues']};
 const candidates=book.filter(e=>!used.has(norm(e.text))).map(e=>{
 const hits=profiles.map(p=>p.filter(a=>e.axes.includes(a)).length);
 const coverage=hits.filter(Boolean).length;
 const union=new Set(profiles.flat());
 const overlap=e.axes.filter(a=>union.has(a)).length;
 const bonus=(signature[exact]||[]).some(t=>e.text.startsWith(t))?30:0;
 return {e,score:coverage*10+overlap*2+hits.reduce((a,b)=>a+b,0)*.35+bonus+(qUsed.has(norm(e.question))?0:1)+Math.random()*1.8}
 }).sort((a,b)=>b.score-a.score);
 return candidates[0]?.e||null;
}
export const authoredCount=book.length;
