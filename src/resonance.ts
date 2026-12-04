import {normalize} from './composer';
export type Resonance={image:string;question:string;key:string};
type Symbol={id:string;name:string;words:string[];questions:string[]};
const sym=(id:string,name:string,words:string,questions:string[]):Symbol=>({id,name,words:words.split('|'),questions});
const symbols=[
sym('root','l’ancrage','racine|racines|pierre|pierres|galet|galets|argile|terre|lichen|mousse|mousses|caillou|montagne|écorce|écorces',['Qu’est-ce qui te donne le sentiment d’avoir un appui ?','Qu’aimerais-tu cultiver sans avoir à te presser ?','Quel lieu, geste ou souvenir te permet de te retrouver ?']),
sym('motion','le mouvement','danse|danser|traverse|emporte|vent|vagues|vague|marées|marée|rivière|flotter|passage|chemin|chemins|déplace|rive',['Qu’est-ce qui pourrait retrouver du mouvement dans ta vie ?','Quel mouvement te ferait du bien aujourd’hui ?','Vers quoi aurais-tu envie de faire un pas ?']),
sym('light','la lumière','lumière|soleil|lune|aurore|aube|étoile|étoiles|luciole|lucioles|éclat|illumine|bleu|reflets|transparence',['Qu’aimerais-tu regarder sous un autre éclairage ?','Quel détail de ta journée aimerais-tu rendre plus visible ?','Qu’est-ce qui mérite un peu de lumière à tes yeux ?']),
sym('silence','le silence','silence|silences|ombre|ombres|nuit|sommeil|brume|noir|tait|paisible|lent|lenteur',['Quelle place aimerais-tu laisser au silence aujourd’hui ?','Qu’est-ce que tu pourrais remarquer si tu ralentissais un instant ?','Y a-t-il quelque chose que tu aimerais accueillir sans le nommer ?']),
sym('link','le lien','recoud|tisse|fil|coutures|accorde|réconcilie|rassemble|relie|invite|abrite|berce|enveloppe',['Quel lien aimerais-tu nourrir, si tu en as envie ?','Qu’aimerais-tu rapprocher dans ta vie ?','Qu’est-ce que cette image de lien évoque pour toi ?']),
sym('open','l’ouverture','fenêtre|fenêtres|horizon|frontières|porte|ouvre|ailes|ciel|ailleurs|île|archipel|carte|cartes|déplie',['À quoi aimerais-tu faire une place nouvelle ?','Quel horizon aimerais-tu explorer, même un tout petit peu ?','Qu’est-ce que cette ouverture pourrait évoquer dans ton quotidien ?']),
sym('time','le temps','temps|heures|heure|horloge|horloges|jour|matin|soir|dimanche|saison|saisons|minute|minutes|hier|instant',['Quel instant aimerais-tu savourer davantage ?','Qu’aimerais-tu laisser mûrir à son rythme ?','À quoi aimerais-tu consacrer un peu de ton temps ?']),
sym('water','la fluidité','eau|pluie|goutte|gouttes|écume|buée|mer|méduses|flocon|neiger|marées',['Qu’est-ce qui pourrait devenir plus fluide pour toi ?','Quelle sensation cette image d’eau fait-elle naître, si elle en fait naître une ?','Qu’aimerais-tu accueillir sans chercher à le retenir ?']),
sym('create','la transformation','encre|papier|alphabet|page|pages|lettres|syllabe|syllabes|virgule|réinvente|recompose|transforme|dessine|invente|ébauche|éveille|graine|graines|pollen',['Qu’aimerais-tu réinventer à ta manière ?','Quelle petite chose aimerais-tu créer aujourd’hui ?','Qu’est-ce que cette transformation t’invite à imaginer ?']),
sym('sense','la sensation','peau|parfum|soie|velours|froissement|bruissement|musique|violon|caresse|effleure|frôle|voix|souffle|respire|vibrer',['Quelle sensation cette image te rappelle-t-elle ?','Qu’aimerais-tu prendre le temps de percevoir autour de toi ?','Si cette poésie avait une texture, laquelle serait-ce pour toi ?'])
];
const pairs:Record<string,string[]> = {
 'motion|root':['Comment rester ancré tout en explorant de nouveaux chemins ?','Qu’est-ce qui pourrait bouger tout en gardant un point d’appui ?'],
 'open|root':['Qu’aimerais-tu laisser grandir sans perdre tes racines ?','Que serait pour toi un horizon ouvert depuis un lieu familier ?'],
 'motion|silence':['Qu’est-ce qui pourrait se remettre en mouvement, à son propre rythme ?','Quel mouvement pourrait naître d’un moment de calme ?'],
 'light|silence':['Qu’aimerais-tu éclairer sans dissiper tout le mystère ?','Quel détail discret mériterait ton attention ?'],
 'link|silence':['Que pourrait-on partager sans avoir besoin de mots ?','Quelle présence pourrait se vivre simplement dans le silence ?'],
 'open|water':['À quoi aimerais-tu t’ouvrir, sans rien précipiter ?','Qu’est-ce que laisser passer cette image évoque pour toi ?'],
 'create|light':['Qu’aimerais-tu rendre visible en le créant ?','Quelle lumière nouvelle pourrais-tu donner à quelque chose de familier ?'],
 'create|time':['Qu’aimerais-tu transformer à ton propre rythme ?','Quel moment aimerais-tu prolonger par un geste créatif ?'],
 'sense|time':['Quelle sensation aimerais-tu prendre le temps de savourer ?','Quel instant de ta journée pourrait devenir une expérience sensible ?'],
 'link|open':['Quelle rencontre aimerais-tu rendre possible ?','Comment laisser une place à l’autre tout en gardant la tienne ?']
};
const clean=(s:string)=>normalize(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const fallback=['À quel moment de ta vie cette image pourrait-elle faire écho ?','Si cette poésie était un paysage intérieur, qu’y remarquerais-tu ?','Quel mot de cette phrase attire ton attention, et à quoi te fait-il penser ?','Qu’est-ce que cette image t’invite à regarder autrement ?','Si tu pouvais emporter un fragment de cette poésie dans ta journée, lequel choisirais-tu ?'];
export function resonate(text:string,used:string[]=[]):Resonance{
 const words=new Set(clean(text).split(' '));
 const found=symbols.map(s=>({s,score:s.words.filter(w=>words.has(clean(w))).length})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 const options:Resonance[]=[];
 for(let i=0;i<found.length;i++)for(let j=i+1;j<found.length;j++){const a=found[i].s,b=found[j].s,key=[a.id,b.id].sort().join('|');const qs=pairs[key];if(qs)for(const question of qs)options.push({image:'Une rencontre entre '+a.name+' et '+b.name+'.',question,key})}
 for(const {s} of found)for(const question of s.questions)options.push({image:'Une image qui convoque '+s.name+'.',question,key:s.id});
 for(const question of fallback)options.push({image:'Un rapprochement singulier, à explorer librement.',question,key:'free'});
 return options.find(o=>!used.includes(o.question))||options[0];
}
