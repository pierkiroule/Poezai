import {soil,imageDraw,type Grain,type State} from './poezaSoil';
// Each detail has a small editorial constellation; no arbitrary sentence concatenation.
const entries: [string,string,string][]=[
['Le matin','La vapeur du café','Un nuage à portée de lèvres|La météo intime d’une tasse|Un matin qui monte en volutes|Un petit climat entre les mains'],
['Le matin','Le premier rayon sur le mur','Une heure couleur de miel|Le jour à la pointe d’un pinceau|Une fenêtre sans cadre|La lente arrivée de l’or'],
['Le matin','Le bruit de la bouilloire','Une source au cœur de la cuisine|Le chant minuscule de l’eau|Une pluie qui se prépare à l’envers'],
['Le matin','Les plis du drap','Une carte des nuits traversées|Des dunes de coton|La géographie d’un rêve oublié'],
['Le matin','Le pain grillé','Un soleil de mie|La chaleur qui a pris racine dans le pain|Une parcelle d’été sur la table'],
['À la maison','La poussière dans un rayon','Une galaxie domestique|Des astres à hauteur de table|Le ballet secret de l’infime'],
['À la maison','Une cuillère sur la nappe','Un croissant de lune en métal|Un ciel au creux de l’argent|Une petite barque immobile'],
['À la maison','Le linge qui sèche','Des voiles au port immobile|Le vent habillé de blanc|Une chorégraphie de coton'],
['À la maison','Les gouttes sur la vaisselle','Un archipel de perles|Le ciel en miettes sur la faïence|Des lacs à peine formés'],
['À la maison','Le tic-tac de l’horloge','Une couture sonore entre les secondes|Les pas invisibles du temps|Une pluie de petits instants'],
['À la maison','Une fissure dans le mur','Le dessin secret de la pierre|Une rivière sèche dans le plâtre|Une carte que personne n’a tracée'],
['À la maison','Une clé au fond de la poche','Un fragment de seuil emporté partout|Une petite dent de métal|La mémoire d’une porte'],
['À la maison','Le rideau qui bouge','Le souffle visible de la maison|Une vague de tissu|Le vent derrière les paupières'],
['En chemin','Une flaque sur le trottoir','Un morceau de ciel sous les chaussures|Une fenêtre ouverte dans le sol|Une mare où les immeubles se baignent'],
['En chemin','Le feu rouge','Une parenthèse de lumière|Un rubis au milieu du trafic|Une île de secondes'],
['En chemin','Les rails du tramway','Deux lignes d’argent dans la ville|Une portée musicale sans notes|Des fils de lumière tendus vers ailleurs'],
['En chemin','Les fenêtres du train','Des paysages qui tournent leurs pages|Un ruban de monde|Un cinéma de collines'],
['En chemin','Les ombres des passants','Des silhouettes cousues au sol|Une foule de doubles silencieux|Le théâtre mouvant du soleil'],
['En chemin','Une herbe entre les pavés','Une ponctuation verte dans la pierre|Un minuscule continent végétal|Un brin de prairie en exil'],
['En chemin','Les lignes d’un passage piéton','Un clavier blanc sous les pas|Les pages ouvertes de la rue|Une échelle posée à plat'],
['En chemin','Un banc vide','Une place réservée au vent|Un petit quai pour les regards|Une parenthèse de bois'],
['Au travail','Les pages d’un carnet','Des champs de papier|Un jardin de marges|Les chemins laissés blancs'],
['Au travail','Les reflets sur un écran éteint','Un miroir en sommeil|Une chambre derrière la vitre|Le visage du silence numérique'],
['Au travail','Le crayon sur le bureau','Une brindille d’écriture|Un arbre devenu ligne|Une mine de paysages'],
['Au travail','Une pause entre deux tâches','Une clairière dans les heures|Un interstice sans nom|Un blanc entre deux mesures'],
['Au travail','Les voix derrière une porte','Une rivière de syllabes|Un paysage sonore sans visages|Des phrases à demi éclairées'],
['Au travail','La lumière sur le clavier','Une constellation de touches|Un alphabet de petites ombres|Une pluie de lettres immobiles'],
['Dans la nature','La rosée sur une feuille','Une loupe offerte au ciel|Un monde au bord d’une nervure|Une planète sans gravité apparente'],
['Dans la nature','Le chant d’un merle','Une ponctuation dans l’air|Un fil sonore entre deux branches|Le matin sous forme de notes'],
['Dans la nature','Les lichens sur un mur','Un atlas des lenteurs|Des continents de quelques millimètres|Une mosaïque sans artisan'],
['Dans la nature','Les graines d’un pissenlit','Un archipel qui prend le vent|Des parachutes de lumière|Une neige qui remonte'],
['Dans la nature','La pluie sur les feuilles','Un orchestre de surfaces|Des milliers de petites rencontres|Une écriture d’eau'],
['Dans la nature','Les nervures d’une feuille','Un réseau de rivières vertes|Une géographie translucide|Les chemins de la lumière'],
['Dans la nature','Une coquille vide','Une chambre de nacre|Le souvenir spiralé d’une présence|Une oreille de calcaire'],
['Dans la nature','La lune dans une flaque','Un astre descendu à hauteur de fourmi|Le ciel en miniature|Une pièce d’argent dans l’eau'],
['Le soir','Une lampe derrière une fenêtre','Un phare de quartier|Une petite lune habitée|Un carré de chaleur dans la nuit'],
['Le soir','Le dernier bruit de la rue','La dernière note d’un jour|Une vague sonore qui se retire|Un point de suspension dans l’air'],
['Le soir','Le reflet du ciel sur les toits','Une encre de crépuscule|Un archipel de tuiles dans le bleu|Le jour plié sur les maisons'],
['Le soir','Les ombres au plafond','Un théâtre sans acteurs|Des continents de pénombre|Une danse de formes sans nom'],
['Le soir','Le verre d’eau près du lit','Une réserve de ciel immobile|Une lune de verre|Un lac à portée de main'],
['Le soir','Le silence après la musique','Une résonance sans instrument|Le paysage derrière les notes|Une portée restée blanche'],
['Les rencontres','Un sourire dans la foule','Une éclaircie entre deux visages|Un pli de lumière|Une fenêtre furtive'],
['Les rencontres','Deux tasses sur une table','Un archipel à deux îles|Deux climats de chaleur|Une conversation en porcelaine'],
['Les rencontres','Une main qui tient une porte','Un seuil partagé|Une brève architecture de gestes|Un passage offert'],
['Les rencontres','Une voix familière au téléphone','Un fil de présence à travers la distance|Une maison de syllabes|Une proximité sans lieu'],
['Les rencontres','Une lettre manuscrite','Une empreinte de mouvement|Des chemins d’encre vers quelqu’un|Une voix devenue papier'],
['Les petits riens','Une pelure d’orange','Une spirale de soleil|Le parfum d’une constellation|Une écorce de lumière'],
['Les petits riens','Un bouton de manteau','Une lune cousue au tissu|Le petit cercle d’un rituel|Une île au bord du fil'],
['Les petits riens','Une bulle de savon','Une planète provisoire|Un arc-en-ciel sans poids|Le monde sur une pellicule'],
['Les petits riens','Une étiquette qui se décolle','Un coin de papier qui prend le large|Une minuscule voile|Un bord qui change de relief'],
['Les petits riens','Un caillou dans la poche','Une parcelle de montagne|Le poids intime d’un paysage|Un fragment de temps minéral'],
['Les petits riens','La buée sur une vitre','Un ciel à portée de doigt|Une surface où le souffle devient paysage|Des nuages domestiques'],
['Les petits riens','Un reflet dans une cuillère','Un monde courbé|Une pièce miniature de la maison|Un miroir qui déforme les distances'],
['Les petits riens','Une goutte au bord du robinet','Une seconde suspendue|Une petite sphère de gravité|Un départ encore immobile'],
['Les petits riens','Le bruit d’une page tournée','Une aile de papier|Un souffle entre deux mondes|Le froissement d’un ailleurs']
];
export const moments=[...new Set(entries.map(e=>e[0]))];
export const daily:Grain[]=entries.flatMap(([theme,detail,images],i)=>[{id:'daily-'+i,text:detail,theme,kind:'image' as const},...images.split('|').map((text,j)=>({id:'daily-'+i+'-'+j,text,theme,kind:'image' as const,source:detail}))]);
const groups:[string,string][]=[
['Lumière','lumière|soleil|rayon|étoile|lune|or|éclat|reflet|lumine|aube|miel|ciel'],
['Eau','eau|pluie|rivière|mer|marée|goutte|lac|fl(a|o)que|brume|vague|rosée|source|buée|rivage'],
['Vivant','arbre|feuille|herbe|graine|fleur|sève|mousse|oiseau|aile|écorce|lichen|pétale|végétal'],
['Matière','pierre|bois|sable|terre|argile|tissu|coton|papier|verre|métal|plâtre|porcelaine'],
['Silence et sons','silence|chant|bruit|voix|musique|note|sonore|souffle|rythme|mélodie'],
['Passages','seuil|porte|fenêtre|lisière|chemin|pont|rive|horizon|passage|ailleurs|distance'],
['Temps','temps|heure|seconde|instant|mémoire|souvenir|saison|nuit|jour|matin|soir|patine'],
['Présence','main|visage|présence|lien|sourire|partag|rencontre|voisin|tendresse|habité']
];
const normalize=(t:string)=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export const families=(g:Grain)=>groups.filter(([,p])=>new RegExp(normalize(p)).test(normalize(g.text+' '+(g.source||'')))).map(([n])=>n);
export const base=[...daily,...soil.filter(g=>g.kind==='image')];
export type Resonance='émerveillement'|'apaisement'|'élan'|'présence';
export const effects:Resonance[]=['émerveillement','apaisement','élan','présence'];
export type ExtraState=State&{feel?:Record<string,Resonance>;links?:Record<string,number>};
export function suggest(theme:string,s:ExtraState,anchor:Grain|undefined,seen:string[],mode:'daily'|'all'='daily'):Grain[]{
 const recent=new Set(seen.slice(-120));const key=(g:Grain)=>normalize(g.text);
 const list=[...base,...s.personal,...s.blooms.flatMap(b=>b.grains)].filter(g=>g.kind==='image'||g.kind==='personnel');
 const unique=[...new Map(list.map(g=>[key(g),g])).values()];
 const prefs:Record<string,number>={};for(const b of s.blooms)for(const g of b.grains)for(const f of families(g))prefs[f]=(prefs[f]||0)+1;
 const af=anchor?families(anchor):[];
 const related=anchor?imageDraw(theme,s,[anchor],[]).filter(g=>g.id.startsWith('echo-')):[];
 const available=[...new Map([...related,...unique].map(g=>[key(g),g])).values()].filter(g=>g.id!==anchor?.id&&(!anchor||key(g)!==key(anchor)));
 const score=(g:Grain)=>{const gf=families(g);const same=anchor&&((g.source&&g.source===anchor.source)||g.source===anchor.text||anchor.source===g.text);return (same?5:0)+(g.theme===theme?3:0)+(g.id.startsWith('echo-')?4:0)+gf.filter(f=>af.includes(f)).length*1.1+gf.reduce((n,f)=>n+Math.min(.6,(prefs[f]||0)*.06),0)+Math.min(1,(s.weights[g.id]||0)*.2)-Math.min(4,(s.seen[g.id]||0)*.35)+Math.random()*1.8};
 let pool=available.filter(g=>!recent.has(g.id));if(pool.length<5)pool=available;
 if(mode==='daily'&&!anchor){const q=pool.filter(g=>g.theme===theme&&g.id.startsWith('daily-'));if(q.length>=3)pool=q;}
 const ranked=pool.map(g=>({g,n:score(g)})).sort((a,b)=>b.n-a.n).map(x=>x.g);
 const out=ranked.slice(0,3);if(anchor){const surprise=ranked.find(g=>!out.includes(g)&&families(g).some(f=>!af.includes(f)));if(surprise)out.push(surprise);}
 return out;
}
