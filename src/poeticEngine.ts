import {hash} from './life';
import type {Prompt} from './sensitivity';
const motifs:Record<string,string[]> = {
 perception:['la lumière sur les choses','le murmure du monde','les contours du visible','un détail de l’instant'],
 sensation:['la matière du corps','les lignes du mouvement','le relief des sensations','la texture de l’instant'],
 emotion:['les nuances du jour','les couleurs du dedans','les mouvements du cœur','les saisons intérieures'],
 pensee:['les marges de la pensée','les chemins de l’esprit','les pages invisibles','les contours des idées'],
 besoin:['la place nécessaire','les racines du vivant','la juste mesure','l’espace où grandir'],
 desir:['les horizons possibles','les chemins à venir','les graines du demain','les fenêtres de l’envie'],
 valeur:['les lignes essentielles','les boussoles invisibles','les liens précieux','les pierres de fondation'],
 finalite:['les directions du voyage','les rives à rejoindre','les horizons du sens','les chemins qui comptent'],
 objectif:['les premiers gestes','les pas du jour','les commencements','les petites traversées'],
 moyen:['les chemins de traverse','les points d’appui','les passages discrets','les outils du voyage'],
 ressource:['les abris du vivant','les forces discrètes','les sources cachées','les appuis du chemin'],
 imaginaire:['les paysages impossibles','les songes éveillés','les cartes sans frontières','les alphabets inventés']
};
const subjects=['Une goutte','Une pierre','Une plume','Une graine','Une feuille','Une ombre','Une vague','Une poussière de lune','Une ligne d’encre','Une brindille','Une page','Une étoile','Une coquille','Une brume','Une luciole','Une nervure','Une syllabe','Une île','Une écaille','Une étincelle','Une note','Une empreinte','Une bulle','Une racine'];
const acts=['dessine un passage vers','recueille un fragment de','invente une fenêtre sur','dépose une question parmi','ouvre une clairière dans','cherche une autre manière de traverser','laisse une empreinte sur','tisse un fil entre','offre une marge à','fait une place pour','confie son silence à','écoute ce qui se déplace dans'];
const endings=['sans déplacer le ciel','à la lisière du jour','dans un pli du temps','sans demander de réponse','sous une lumière oblique','entre deux respirations','au revers du silence','à l’heure où les ombres s’allongent','loin du bruit des horloges','sur le bord du monde','dans le grain des heures','au rythme des marées'];
const landscapes=['un archipel de papier','la chambre des marées','un jardin sans clôture','la mémoire des pierres','un alphabet de sable','la rive des heures','une constellation de passages','la transparence du matin','un pli de l’horizon','la bibliothèque des pluies','un pays de lignes mouvantes','la géographie du vent'];
const normalize=(s:string)=>s.normalize('NFKC').toLocaleLowerCase('fr').replace(/[\p{P}\p{Z}\s]+/gu,' ').trim();
export function poemFor(module:string,prompt:Prompt,choice:number,answer:string,used:string[],seed:number,_compost:string[]):string|null{
 const seen=new Set(used.map(normalize));const available=(s:string)=>!seen.has(normalize(s));
 const base=choice<3?prompt.poems[choice]:null;
 if(base&&available(base))return base;
 const local=motifs[module]||motifs.imaginaire;
 // Semantic anchors remain in the authored base; variations use a new image and cadence.
 const recent=used.slice(-20).map(normalize);
 const start=hash(String(seed)+answer),size=subjects.length*acts.length*local.length*endings.length;
 // 13824 combinations per family; odd stride coprime to this space.
 for(let i=0;i<size;i++){let n=(start+i*137)%size;const s=subjects[n%subjects.length];n=Math.floor(n/subjects.length);const a=acts[n%acts.length];n=Math.floor(n/acts.length);const m=local[n%local.length];n=Math.floor(n/local.length);const e=endings[n%endings.length];const place=landscapes[(start+i*7)%landscapes.length];const form=(start+i)%4;
 const line=form===0?s+' '+a+' '+m+', '+e+'.':form===1?'Dans '+place+', '+s.toLowerCase()+' '+a+' '+m+'.':form===2?'Et si '+s.toLowerCase()+' pouvait '+a.replace(/^(dessine|recueille|invente|dépose|ouvre|cherche|laisse|tisse|offre|fait|confie|écoute)/,v=>({dessine:'dessiner',recueille:'recueillir',invente:'inventer',dépose:'déposer',ouvre:'ouvrir',cherche:'chercher',laisse:'laisser',tisse:'tisser',offre:'offrir',fait:'faire',confie:'confier',écoute:'écouter'}[v]||v))+' '+m+' ?':s+' '+a+' '+m+' ; le reste appartient à '+place+'.';
 if(available(line)&&!recent.some(old=>old.includes(normalize(s+' '+a))))return line;
 }
 return null;
}
