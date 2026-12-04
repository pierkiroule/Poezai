export type Prompt={q:string;choices:[string,string,string];poems:[string,string,string]};
type Module={id:string;name:string;label:string;hue:number;form:number;prompts:Prompt[]};
const p=(q:string,choices:Prompt['choices'],poems:Prompt['poems']):Prompt=>({q,choices,poems});
export const modules:Module[]=[
{id:'perception',name:'Perceptive',label:'Perception',hue:185,form:0,prompts:[
p('Autour de toi, qu’est-ce qui attire ton attention ?', ['Un son','Une lumière','Un mouvement'],['Le monde glisse une syllabe entre deux silences.','La lumière voyage sans déplacer les choses.','Même l’immobile connaît des manières de danser.']),
p('Quel détail aurais-tu envie de regarder de plus près ?', ['Une couleur','Une texture','Une ombre'],['Une couleur suffit à changer la saison d’un regard.','Sous les doigts, le monde retrouve son alphabet.','L’ombre dessine ce que la lumière ne sait pas garder.']),
p('Quel son remarques-tu, sans chercher à le modifier ?', ['Un son proche','Un son lointain','Un silence relatif'],['Le proche tient parfois tout entier dans une vibration.','Le lointain dépose une syllabe au creux de l’oreille.','Entre les bruits, le monde laisse des marges.'])]},
{id:'sensation',name:'Sensitive',label:'Sensation',hue:28,form:1,prompts:[
p('Si tu en as envie, remarque une sensation dans ton corps. Laquelle ?', ['Une chaleur','Une tension','Une lourdeur'],['Un petit soleil a trouvé refuge sous la peau du monde.','Un fil tendu porte une note encore silencieuse.','La terre connaît mille façons de porter le poids des choses.']),
p('Que remarques-tu dans tes appuis ?', ['De la stabilité','Un balancement','Une légèreté'],['La pierre et le sol partagent une conversation sans mots.','Entre deux rives, le roseau invente sa danse.','Une plume connaît des chemins que la carte ignore.']),
p('Quelle qualité décrit le mieux une sensation présente ?', ['Douce','Vive','Diffuse'],['Le velours du jour ne fait aucun bruit.','Une étincelle dessine un instant dans la matière.','L’encre voyage sans tracer de frontière.'])]},
{id:'emotion',name:'Émotive',label:'Émotion',hue:290,form:2,prompts:[
p('Quelle émotion reconnais-tu en cet instant ?', ['De la joie','De la tristesse','De l’inquiétude'],['Une lumière déborde de sa propre fenêtre.','La pluie dessine des jardins que le soleil ne connaît pas.','Les hirondelles tracent des questions dans le ciel.']),
p('Qu’est-ce qui accompagne ton humeur aujourd’hui ?', ['De la colère','De la tendresse','De la sérénité'],['La braise porte une couleur que la cendre ne peut effacer.','Une main peut devenir un paysage pour une autre.','Le ciel laisse chaque nuage suivre son chemin.']),
p('Quelle émotion aimerais-tu accueillir sans la juger ?', ['De la peur','De la surprise','De la gratitude'],['Le seuil possède aussi son côté éclairé.','Une virgule ouvre soudain un autre paysage.','Une goutte garde le souvenir du nuage.'])]},
{id:'pensee',name:'Pensante',label:'Pensée',hue:220,form:3,prompts:[
p('Quelle forme prennent tes pensées en ce moment ?', ['Des souvenirs','Des anticipations','Des idées éparses'],['Le passé voyage dans des enveloppes de lumière.','L’horizon esquisse des cartes encore blanches.','Les mots épars attendent une constellation.']),
p('Que remarques-tu dans le rythme de tes pensées ?', ['Un retour fréquent','Un défilement rapide','Des pauses'],['La rivière retrouve parfois le même galet.','Les nuages tournent des pages sans les lire.','Entre deux phrases, le papier respire.'])]},
{id:'besoin',name:'Essentielle',label:'Besoin',hue:145,form:4,prompts:[
p('De quoi aurais-tu besoin aujourd’hui ?', ['De repos','De présence','De liberté'],['Même les rivières ont des berges où déposer leur mouvement.','Certaines présences font pousser des fenêtres dans les murs du silence.','Le vent traverse le jardin sans emporter ses racines.']),
p('Qu’aimerais-tu voir davantage respecté ?', ['Ma tranquillité','Ma sécurité','Mon autonomie'],['La neige ménage une place au silence.','La coquille abrite un océan minuscule.','Une branche découvre sa propre direction.']),
p('Quel besoin aimerais-tu reconnaître aujourd’hui ?', ['De compréhension','De reconnaissance','De lien'],['Une lettre trouve enfin une oreille où se poser.','La lumière révèle les nervures qu’on ne voyait pas.','Deux racines se rencontrent sans perdre leur chemin.'])]},
{id:'desir',name:'Désirante',label:'Désir',hue:45,form:5,prompts:[
p('Qu’aimerais-tu voir apparaître dans ta vie ?', ['Une découverte','Une rencontre','Une aventure'],['Une carte attend un pays qui n’a pas encore de nom.','Deux jardins se rencontrent par une graine.','Un chemin découvre la forme des pas.']),
p('Vers quoi ton envie te porte-t-elle ?', ['Créer','Explorer','Partager'],['Une tache d’encre invente son propre alphabet.','Une fenêtre ignore encore tous ses paysages.','Une lumière se multiplie sans perdre sa couleur.'])]},
{id:'valeur',name:'Précieuse',label:'Valeur',hue:55,form:6,prompts:[
p('Qu’est-ce qui compte particulièrement pour toi ?', ['La liberté','La solidarité','La créativité'],['Le ciel ne possède pas les ailes qu’il accueille.','Les racines tissent des ponts dans l’obscurité.','Une marge blanche contient mille commencements.']),
p('Quelle valeur aimerais-tu honorer davantage ?', ['Le respect','La sincérité','La bienveillance'],['Chaque pierre laisse une place à sa voisine.','L’eau montre le ciel sans en changer la couleur.','Une feuille offre son ombre sans choisir le voyageur.'])]},
{id:'finalite',name:'Orienteuse',label:'Finalité',hue:68,form:7,prompts:[
p('Qu’aimerais-tu que tes activités rendent possible, au fond ?', ['Apprendre','Transmettre','Savourer la vie'],['La question entrouvre une fenêtre dans le mur des certitudes.','Une graine traverse le temps de main en main.','Le jour tient parfois dans une bouchée de lumière.']),
p('Quelle direction donnerait davantage de sens à tes journées ?', ['Contribuer','Découvrir','Être en lien'],['Une goutte ne connaît pas toute la rivière qu’elle rejoint.','L’horizon garde une place pour les cartes inachevées.','Les arbres partagent le ciel sans le diviser.'])]},
{id:'objectif',name:'Pousseuse',label:'Objectif',hue:105,form:0,prompts:[
p('Quel petit changement aimerais-tu réaliser aujourd’hui ?', ['Prendre une pause','Terminer une tâche','Contacter quelqu’un'],['Une virgule fait respirer la phrase.','Un dernier trait transforme l’esquisse en chemin.','Une voix traverse la distance comme une graine légère.']),
p('Quel geste concret voudrais-tu essayer ?', ['Marcher un peu','Écrire quelques mots','Préparer un moment agréable'],['Le chemin se dessine sous les pas.','Le papier accueille les oiseaux de l’encre.','Une heure se prépare un coin de soleil.'])]},
{id:'moyen',name:'Cheminante',label:'Moyen',hue:205,form:1,prompts:[
p('Sur quoi pourrais-tu prendre appui pour avancer vers ton objectif ?', ['Un petit pas','Un temps réservé','Une aide extérieure'],['La première pierre ne porte pas tout le pont.','Une minute trouve sa place au milieu des heures.','Deux branches inventent un appui commun.']),
p('Quel moyen pourrais-tu expérimenter ?', ['Demander de l’aide','Changer mon organisation','Essayer autrement'],['Une porte s’ouvre parfois du côté de l’autre.','Le jardin redessine ses allées.','Le détour possède sa propre lumière.'])]},
{id:'ressource',name:'Ressourçante',label:'Ressource',hue:160,form:2,prompts:[
p('Qu’est-ce qui peut te soutenir en ce moment ?', ['Une personne','Une expérience passée','Une activité appréciée'],['Une présence agrandit la pièce sans déplacer les murs.','Le galet garde la douceur du voyage.','Une mélodie laisse une fenêtre après son passage.']),
p('Quelle qualité pourrais-tu mobiliser ?', ['Ma curiosité','Mon humour','Ma patience'],['La question possède des ailes invisibles.','Une horloge se mit à rire de tourner en rond.','Sous la terre, les racines travaillent sans horloge.'])]},
{id:'imaginaire',name:'Imaginaire',label:'Imaginaire',hue:320,form:3,prompts:[
p('Quel rapprochement aimerais-tu explorer ?', ['Le ciel et une tasse','Le vent et un livre','La pluie et une horloge'],['Une tasse contenait assez de ciel pour désaltérer un nuage.','Le vent tournait les pages d’un livre sans alphabet.','La pluie comptait les secondes en gouttes de verre.']),
p('Quel regard aimerais-tu expérimenter ?', ['L’émerveillement','La fantaisie','La curiosité'],['La poussière rend visible le voyage du soleil.','Une chaise rêvait d’être un bateau.','Une question ouvrit une fenêtre dans une autre question.'])]}
];
export const moduleById=(id:string)=>modules.find(m=>m.id===id)||modules[0];
