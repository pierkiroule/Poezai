// Original, open-ended imagery: no generated conclusions or therapeutic claims.
export type Grain={id:string;text:string;theme:string;kind:'image'|'geste'|'mot'|'fragment'|'personnel';source?:string};
const rows: [string,string,string,string][]=[
['L’incertitude','Une carte sans légende|La brume entre deux rives|Un escalier dans la pénombre|Le vol hésitant d’un papillon|Une porte entrouverte|Des étoiles derrière les nuages','Tâtonner|Entrouvrir|S’aventurer|Laisser une marge','Lisière|Possible|Vertige|Mystère'],
['Le changement','Une peau de serpent abandonnée|La rivière après la crue|Des meubles déplacés par la lumière|Un bourgeon sous l’écorce|Une dune qui voyage|Une maison sans ses anciens rideaux','Muer|Déplacer|Traverser|Délier','Métamorphose|Passage|Sillage|Émergence'],
['La fatigue','Un oiseau posé sur un fil|La marée basse|Une tasse encore tiède|Un champ en jachère|Une couverture de mousse|Le dernier pli d’un drap','Déposer|S’allonger|Suspendre|Ralentir','Repos|Abri|Souffle|Silence'],
['La solitude','Une fenêtre éclairée au loin|Une île à marée haute|Le bruit des pas dans la neige|Une chaise tournée vers le ciel|Un phare sans bateau|Un coquillage à l’oreille','Écouter|Habiter|Appeler|Se tenir','Présence|Écho|Distance|Intimité'],
['La liberté','Une cage dont la porte bat au vent|Le linge sur une corde|Un sentier sans clôture|Un cerf-volant au fil lâche|Une plume dans un courant d’air|Des chaussures au bord de l’eau','Dénouer|Dévier|Déployer|Choisir','Amplitude|Élan|Ailleurs|Indépendance'],
['L’attente','Une graine sous la neige|Le quai avant le premier train|Une enveloppe non ouverte|L’ombre du cadran solaire|Un fruit encore vert|La lampe avant la nuit','Veiller|Guetter|Mûrir|Différer','Intervalle|Latence|Impatience|Patience'],
['Le temps','Les cernes du bois|La poussière sur une photographie|Une horloge sans aiguilles|Les traces de pas effacées par la pluie|Une vieille pierre polie par les mains|Le ciel entre deux saisons','Se souvenir|Effleurer|Transmettre|Mesurer','Éphémère|Durée|Empreinte|Instant'],
['Vieillir','La lumière de septembre|Un tronc aux rides profondes|Une écorce devenue refuge|Le dernier fruit sur la branche|Une étoffe adoucie par les lavages|Une lente fermentation','Sédimenter|Transmettre|Feuilleter|Élaguer','Maturation|Mémoire|Patine|Saisons'],
['L’amour','Deux ombres qui se rejoignent|Une tasse laissée au chaud|Deux arbres aux racines voisines|Un manteau partagé sous la pluie|Une lettre pliée dans un livre|Un refrain à deux voix','Accueillir|Frôler|Offrir|Rejoindre','Tendresse|Alliance|Proximité|Élan'],
['La perte','Une place vide à table|Un nid après l’envol|Un parfum dans une écharpe|Le creux laissé dans le sable|Une empreinte sous la poussière|Un bouquet séché dans un livre','Évoquer|Déposer|Porter|Se recueillir','Absence|Trace|Souvenir|Manque'],
['L’espoir','Une fente dans les nuages|Un fil d’or sous la porte|Une pousse dans le pavé|Le premier cri du matin|Une lanterne derrière la pluie|Une île à l’horizon','Chercher|Rallumer|Attendre|Lever les yeux','Aube|Éclaircie|Promesse|Possible'],
['La peur','Une ombre plus grande que son arbre|La mer derrière une vitre|Une porte qui tremble|Un abri sous les branches|Un souffle dans la nuit|Un pont dans le brouillard','Observer|S’abriter|Approcher|Reculer','Vigilance|Inconnu|Frisson|Appui'],
['La douleur','Un galet dans une chaussure|Une pierre chauffée au soleil|Un tissu sur une peau sensible|Un arbre contre le vent|Une eau trouble qui décante|Le contour d’une cicatrice','Entourer|Ajuster|Déposer|Protéger','Sensibilité|Limite|Rugosité|Douceur'],
['Le courage','Un pas sur une passerelle|Une brindille dans le courant|Une petite flamme au vent|Des racines dans le roc|Un navire quittant le quai|Une main sur une poignée','Oser|Tenir|Franchir|Recommencer','Élan|Appui|Audace|Fragilité'],
['La confiance','Un pont de corde entre deux arbres|Un oiseau sur une branche flexible|Deux mains ouvertes|Un refuge au détour du chemin|Une barque attachée au rivage|La terre sous les pieds','Confier|S’appuyer|Relâcher|Recevoir','Ancrage|Lien|Appui|Ouverture'],
['Le lâcher-prise','Un poing qui s’ouvre|Une feuille au fil de l’eau|Un nœud défait|Une voile sans tension|Un ballon qui s’éloigne|Le sable entre les doigts','Desserrer|Laisser passer|Délier|Dériver','Fluide|Espace|Retrait|Souplesse'],
['La colère','Une eau qui bout|Une corde trop tendue|Le ciel avant l’orage|Un tambour sous un manteau|Un rouge qui traverse le papier|Une digue face aux vagues','Tracer|Exprimer|Délimiter|Écarter','Ardeur|Frontière|Chaleur|Tension'],
['La joie','Une pluie de pétales|Un rayon sur un verre|Des jambes qui dansent|Une orange ouverte|Une bulle au soleil|Des oiseaux au-dessus d’une cour','Danser|Rire|Partager|Bondir','Éclat|Légèreté|Élan|Abondance'],
['L’émerveillement','Une goutte contenant le ciel|La géométrie d’une fougère|Une luciole dans l’herbe|Un cristal de sel|L’envers nacré d’une feuille|Un reflet sur une aile','Contempler|Découvrir|S’approcher|S’étonner','Merveille|Frémissement|Infime|Éclat'],
['Le désir','Une fenêtre vers la mer|Le parfum d’un fruit mûr|Une voile gonflée|Un escalier vers un toit|Une étoile derrière les branches|Une main qui se tend','Explorer|Approcher|Inventer|Tendre','Aspiration|Élan|Aimant|Horizon'],
['La gratitude','Un bol rempli par une autre main|Une ombre offerte par un arbre|Un banc au bout du chemin|Une source fraîche|Un bouton recousu|Le goût du pain chaud','Recevoir|Remercier|Reconnaître|Savourer','Don|Hospitalité|Suffisance|Présent'],
['Le lien','Des fils de mycélium sous terre|Deux rives et un pont|Un tissu de fils différents|Une chorale derrière une porte|Une constellation|Une poignée de main silencieuse','Relier|Tisser|Partager|Répondre','Entrelacs|Réciprocité|Résonance|Présence'],
['La fragilité','Une coquille fendue|Un pétale sous la pluie|Une coupe en verre mince|Le duvet d’un oisillon|Un cristal de givre|Une feuille en dentelle','Abriter|Effleurer|Soutenir|Recueillir','Délicatesse|Vulnérabilité|Précarité|Soin'],
['La paix','Un étang à l’aube|Une chambre aux rideaux blancs|Une neige sans traces|Une pierre au fond de l’eau|Une forêt après la pluie|Une respiration entre deux vagues','Respirer|Écouter|Se poser|Apaiser','Accalmie|Silence|Trêve|Clarté'],
['Le sens','Une étoile dans un carnet de route|Un fil rouge dans un tissu|Un chemin qui rejoint une source|Une boussole sous un ciel couvert|Une graine dans une paume|Un dessin inachevé','Orienter|Questionner|Relier|Chercher','Direction|Valeur|Mystère|Intention'],
['Le corps','Une peau qui se souvient du soleil|Le rythme d’une marée|Une main dans l’argile|Le poids d’un manteau|Un souffle sur une vitre|Un pied nu sur la mousse','Sentir|Éprouver|S’étirer|Habiter','Texture|Souffle|Rythme|Chaleur'],
['Le renouveau','Une fissure dans la glace|Une pousse après le feu|Une page retournée|Un toit lavé par la pluie|La première hirondelle|Une terre fraîchement remuée','Reprendre|Ouvrir|Germer|Réinventer','Éveil|Printemps|Naissance|Essor'],
['La créativité','Une encre qui se diffuse|Des morceaux de mosaïque|Un instrument désaccordé|Un caillou dans un cadre vide|Des ombres superposées|Une carte dessinée à l’envers','Détourner|Assembler|Improviser|Déformer','Invention|Accident|Jeu|Sérendipité'],
['Le quotidien','Une ombre sur la nappe|Une cuillère dans un rayon de soleil|Le bruit des clés|Un rideau gonflé par le vent|Une flaque sur le trottoir|Un parfum de savon','Remarquer|Savourer|Répéter|Écouter','Ordinaire|Rituel|Détail|Présent'],
['La nostalgie','Un ticket au fond d’une poche|Une chanson à travers un mur|Un fruit au goût d’enfance|Une maison vue depuis le train|Un cahier jauni|Une odeur de pluie sur les pierres','Retrouver|Évoquer|Feuilleter|Revenir','Écho|Enfance|Lointain|Mémoire'],
['La nature','Une nervure de feuille|Un insecte sous une pierre|Le langage des lichens|Une mousse sur un toit|Un ruisseau sous la glace|Le pollen dans un rayon','Observer|S’accorder|Explorer|S’émerveiller','Vivant|Cycle|Interdépendance|Sève'],
['L’altérité','Une langue entendue dans un rêve|Deux fenêtres sur le même ciel|Un visage dans un reflet d’eau|Une graine venue d’ailleurs|Une musique derrière une cloison|Un chemin croisé au hasard','Rencontrer|Écouter|Se décentrer|Inviter','Différence|Curiosité|Hospitalité|Étrangeté']
];
export const themes=rows.map(r=>r[0]);
export const soil:Grain[]=rows.flatMap(([theme,...groups],i)=>groups.flatMap((group,j)=>group.split('|').map((text,k)=>({id:'s-'+i+'-'+j+'-'+k,text,theme,kind:(['image','geste','mot'] as const)[j]}))));
export type Bloom={id:string;theme:string;grains:Grain[];date:number};
export type State={blooms:Bloom[];personal:Grain[];weights:Record<string,number>;seen:Record<string,number>};
export const key='poezai-soil-v1';
export const empty=():State=>({blooms:[],personal:[],weights:{},seen:{}});
export function load():State{try{const s=JSON.parse(localStorage.getItem(key)||'null');return s&&Array.isArray(s.blooms)&&Array.isArray(s.personal)?{...empty(),...s}:empty()}catch{return empty()}}
export function draw(theme:string,s:State,held:Grain[],previous:Grain[]=[]):Grain[]{
 const excluded=new Set([...held,...previous].map(g=>g.id));
 const pool=[...soil,...s.personal,...s.blooms.flatMap(b=>b.grains)].filter((g,i,a)=>a.findIndex(x=>x.text.toLowerCase()===g.text.toLowerCase())===i&&!excluded.has(g.id));
 const chosen:Grain[]=[];
 function pick(test:(g:Grain)=>boolean){const ranked=pool.filter(g=>test(g)&&!chosen.some(x=>x.id===g.id)).map(g=>({g,n:Math.random()*3+Math.min(1.7,(s.weights[g.id]||0)*.25)-Math.min(2,(s.seen[g.id]||0)*.22)+(held.some(h=>h.theme===g.theme)? .35:0)})).sort((a,b)=>b.n-a.n);if(ranked[0])chosen.push(ranked[0].g)}
 pick(g=>g.theme===theme&&g.kind==='image');pick(g=>g.theme===theme);pick(g=>g.theme!==theme&&g.kind==='image');pick(g=>g.kind==='mot'||g.kind==='geste');pick(g=>g.kind==='personnel'||g.kind==='fragment');while(chosen.length<5){const n=chosen.length;pick(()=>true);if(n===chosen.length)break}
 return chosen;
}

const norm=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const bridges:[string,string,string][]=[
['étoil|ciel|lune','brume|nuage|voile','Une géographie de l’invisible|Un ciel à demi effacé|La lumière hors de vue'],
['brume|rive|brouillard','vertige|lisière|précarité','Le vertige horizontal|Une rive qui rêve de l’autre|Un équilibre suspendu à un fil de brume'],
['étoil|ciel|constellation','vertige|précarité|incert','Une constellation de points d’interrogation|Des astres sans point d’appui'],
['lisière|seuil|frontière|rive','incert|précarité|mystère','L’hospitalité de l’indéterminé|Un territoire au conditionnel'],
['bois|écorce|tronc|racine','temps|mémoire|vieill|patine','Une mémoire de sève|Les archives de l’écorce|Une saison inscrite dans le bois'],
['eau|rivière|marée|vague','temps|attente|mémoire','Une horloge de marées|La mémoire des remous'],
['pierre|rocher|roc|galet','souffle|vent|silence|voix','La respiration minérale|Un silence à grain de pierre'],
['oiseau|aile|plume|nid','absence|solitude|manque|distance','Un nid de silence|Le poids d’une plume absente'],
['fil|tissu|étoffe|corde','lien|distance|absence|fragil','Une couture entre les rives|Les fils d’une présence invisible'],
['lumière|rayon|soleil|aube','ombre|nuit|silence|fatigue','Une lumière en veille|La pénombre des commencements'],
['graine|pousse|bourgeon|sève','attente|hiver|neige|temps','Une saison sous la saison|Des calendriers de sève'],
['peau|corps|main|cicatrice','mémoire|trace|temps|souvenir','Une cartographie tactile|La mémoire sans alphabet'],
['porte|fenêtre|seuil','liberté|désir|ailleurs|horizon','Un ailleurs à hauteur de poignée|Un horizon dans l’embrasure'],
['mer|océan|rivage|vague','fragil|précarité|vertige|limite','Une frontière liquide|Le poids d’un horizon'],
['cage|fil|corde|nœud','liberté|élan|ouverture|délier','La mécanique de l’envol|Un espace entre les mailles'],
['mousse|lichen|herbe|terre','silence|repos|fatigue|lente','Une lenteur végétale|Les heures de mousse'],
['lettre|livre|page|cahier','absence|nostalgie|mémoire|souvenir','Une bibliothèque des absences|Des marges habitées'],
['fissure|fente|fendu|cicatrice','lumière|éclat|fragil|renouveau','La lumière des interstices|Une géométrie des fissures'],
['étoil|ciel|lune','eau|étang|rivière|mer','Un ciel à la dérive|Une astronomie des rives'],
['pluie|goutte|rosée','temps|fragil|mémoire|instant','Un instant liquide|Des traces de pluie dans le temps'],
['fruit|fleur|pétale','temps|attente|vieill|éphémère','Une horloge de pétales|Un parfum sans calendrier'],
['maison|chambre|refuge|abri','solitude|lien|présence|absence','Une architecture de l’absence|Un seuil pour deux silences'],
['neige|givre|glace','souvenir|trace|silence|empreinte','Une mémoire blanche|Un alphabet de givre'],
['chemin|sentier|carte|boussole','incert|inconnu|désir|mystère','Une carte des hésitations|La latitude des questions'],
['vent|souffle|air','temps|mémoire|absence|trace','Une empreinte sans matière|Les archives du vent'],
['ombre|reflet|miroir','identité|altérité|lien|différence','Une rencontre de reflets|Le double à la lisière'],
['argile|terre|sable','main|corps|temps|trace','Un relief de présence|Des formes provisoires'],
['oiseau|aile|envol','vent|liberté|élan|désir','Une écriture aérienne|La grammaire des courants'],
['musique|chant|refrain|voix','silence|absence|attente|lien','Une portée de silence|Le rythme des intervalles'],
['pont|rive|rivage','lien|distance|rencontr|altérité','La mesure entre deux rives|Les distances habitables']
];
const matches=(s:string,p:string)=>p.split('|').some(w=>norm(s).includes(norm(w)));
export function imageDraw(theme:string,s:State,held:Grain[],previous:Grain[]=[]):Grain[]{
 const excluded=new Set([...held,...previous].map(g=>norm(g.text)));
 const pool=[...soil.filter(g=>g.kind==='image'),...s.personal,...s.blooms.flatMap(b=>b.grains).filter(g=>g.kind==='image'||g.kind==='personnel')].filter((g,i,a)=>a.findIndex(x=>norm(x.text)===norm(g.text))===i&&!excluded.has(norm(g.text)));
 const echoes:Grain[]=[];
 bridges.forEach(([a,b,images],i)=>{
 const left=held.filter(g=>matches(g.text,a)),right=held.filter(g=>matches(g.text,b));
 if(!left.length&&!right.length)return;
 const pair=left.some(l=>right.some(r=>r.id!==l.id));
 if(!pair&&!(left.length&&matches(theme,b))&&!(right.length&&matches(theme,a)))return;
 images.split('|').forEach((text,j)=>{if(!excluded.has(norm(text)))echoes.push({id:'echo-'+i+'-'+j,text,theme,kind:'image'})});
 });
 const score=(g:Grain)=>Math.random()*1.5+Math.min(1.5,(s.weights[g.id]||0)*.3)-Math.min(3,(s.seen[g.id]||0)*.35);
 const ranked=(a:Grain[])=>a.map(g=>({g,n:score(g)})).sort((a,b)=>b.n-a.n).map(x=>x.g);
 const out:Grain[]=[];
 const add=(a:Grain[],n:number)=>{for(const g of ranked(a)){if(n<=0)break;if(!out.some(x=>norm(x.text)===norm(g.text))){out.push(g);n--}}};
 add(echoes,2);add(pool.filter(g=>norm(g.theme)===norm(theme)),Math.min(3,5-out.length));
 add(pool.filter(g=>g.kind==='personnel'||held.some(h=>h.theme===g.theme)),Math.min(1,5-out.length));
 add(pool,5-out.length);return out;
}
