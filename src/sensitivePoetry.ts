// Each family is a sensory property, not an arbitrary pair of nouns.
// The surface forms are complete, grammatical French images.
type Family={id:string;keys:string;images:string[]};
const rows:[string,string,string][]=[
['ondulation','rideau danse vague voile linge ondul flott balanc houle','Une vague qui aurait oublié la mer|Le vent qui essaie un vêtement|Une voile pour voyager immobile|La respiration visible d’une maison|Une fenêtre qui bat des ailes|Un morceau de silence qui prend le large|Le corps du vent sous une étoffe|Une chorégraphie pour un invité invisible'],
['souffle','vent souffle brise vapeur air buée respir volute','Le dessin que l’air laisse derrière lui|Un nuage qui tient dans une main|La buée d’un paysage encore endormi|Le vent qui emprunte une voix|Une présence dont on ne voit que le passage|Une respiration à l’échelle du ciel'],
['écoulement','pluie goutte rivière ruissel coule écoul averse','Une écriture que personne ne peut retenir|Des chemins d’eau à la recherche de leur mer|Le ciel qui laisse filer ses fils|Une portée musicale dont les notes glissent|Une carte en train de s’effacer|Des secondes qui ne savent pas rester en place'],
['reflet','reflet miroir flaque vitre verre cuillère image','Une fenêtre ouverte de l’autre côté du monde|Un paysage qui tient sur une surface|Le ciel qui se penche pour se regarder|Une deuxième lumière derrière la première|Un horizon qui change de place avec nos pas|Une photographie que le moindre souffle efface'],
['lumière','soleil rayon lumière éclair lampe scintill étoile lueur','Une poussière d’or que le jour ne peut retenir|Le jour qui se glisse par une couture|Une petite saison de lumière|Un chemin que seuls les yeux peuvent emprunter|Une chaleur qui a trouvé sa couleur|Une ouverture dans le tissu des ombres'],
['ombre','ombre pénombre nuit silhouette obscur sombre','Une seconde peau tissée par la lumière|Un dessin qui marche sans crayon|Une présence que le soleil déplace|Une silhouette qui change de taille avec les heures|Un morceau de nuit resté dans le jour|Le négatif mouvant du paysage'],
['trace','trace empreinte souvenir mémoire ride pli patine strie','Une écriture que les années ont déposée|Le relief d’un geste disparu|Une carte des passages invisibles|Un fragment de temps resté à la surface|Une histoire lisible du bout des doigts|Le passé qui a laissé son grain'],
['ramification','nervure feuille racine arbre branche fissur réseau veine','Une rivière dont les affluents remontent vers la source|Une carte dessinée par la croissance|Des chemins qui inventent leurs destinations|Une écriture sans ligne droite|Une géographie à fleur de peau|Un paysage entier au creux d’une feuille'],
['fragilité','bulle savon cristal givre fragile rosée goutte éphémère','Un monde dont la frontière tient dans un souffle|Une seconde devenue transparente|Un arc-en-ciel qui ne pèse presque rien|Une lumière qui ne sait pas combien de temps elle restera|Une planète à la durée d’un regard|Un petit équilibre entre l’air et l’eau'],
['son','bruit chant note musique voix silence son froiss craqu merle','Un fil que l’oreille seule peut suivre|Une vibration qui dessine l’espace|Une ponctuation dans la matière du silence|Le relief sonore d’un geste|Une présence qui voyage sans corps|Un paysage dont les contours sont des échos'],
['texture','drap coton tissu velours peau toucher rugueux grain mousse','Un paysage à lire avec la paume|Une géographie sans carte ni frontière|Des reliefs à la mesure d’un doigt|Une étoffe qui garde la mémoire des gestes|Le grain des jours sous la peau|Une matière qui parle sans mots'],
['parfum','parfum odeur senti café orange terre aromat','Une couleur dont le nez connaît le chemin|Un paysage qui entre sans ouvrir la porte|Une présence qui arrive avant son nom|Un souvenir sans photographie|Un sillage que les yeux ne peuvent suivre|Une saison qui tient dans une respiration'],
['saveur','goût saveur pain fruit sucré amer dégust mie','Un paysage qui fond sur la langue|Une chaleur dont la bouche connaît la couleur|Un été caché dans une bouchée|Une mémoire qui se réveille sans mots|Une géographie au bout de la langue|Un instant dont le goût reste après le départ'],
['chaleur','chaud chaleur tiède tasse braise feu brûl','Un petit climat entre les mains|Une lumière que la peau peut lire|Un soleil qui a trouvé refuge dans la matière|Une saison que l’on tient au creux des paumes|Une présence qui demeure après le geste|Le jour mis en réserve pour plus tard'],
['froid','froid neige gel glace hiver givre','Une lumière qui a pris corps|Le silence sous forme de cristal|Une page blanche posée sur le monde|Des étoiles venues se poser sur la terre|Un paysage qui retient son souffle|Une saison écrite en petites facettes'],
['passage','porte seuil clé chemin train rails passage escalier','Un morceau d’ailleurs à portée de main|Une ligne qui ne sait pas encore où elle mène|Un futur plié dans un petit objet|Une frontière qui peut s’entrouvrir|Un paysage en attente de nos pas|Une invitation dont le chemin reste à inventer'],
['temps','temps seconde heure instant horloge attente pause jour','Une clairière dans le calendrier|Un battement entre deux paysages|Le temps qui laisse une marge blanche|Un instant dont les bords restent ouverts|Une durée à la taille d’un souffle|Une petite île dans le courant des heures'],
['écriture','écri lettre page carnet papier alphabet encre mot phrase','Des chemins noirs sur une terre blanche|Une voix qui a trouvé un corps de papier|Un paysage entre les lignes|Des traces de pas qui se lisent sans bruit|Une petite architecture de silence et de signes|Une pensée qui voyage sans son auteur'],
['croissance','herbe plante graine pousse bourgeon fleur lichen racine','Une forêt qui commence par un point|Une fissure qui devient un chemin|Une lumière qui apprend à prendre racine|La terre qui ouvre une petite fenêtre|Une île verte au milieu de la pierre|Un printemps à l’échelle d’un interstice'],
['envol','aile oiseau plume envol pissenlit vol neige remonte','Une petite géographie confiée au vent|Une neige qui remonte vers le ciel|Un départ plus léger que son ombre|Des îles qui changent de continent|Un chemin sans empreintes|Une invitation à quitter le sol'],
['distance','horizon distance loin voyage paysage rive mer','Un ailleurs qui commence au bord du regard|Une ligne que les pas ne peuvent rejoindre|Un paysage qui recule à mesure qu’on avance|Un seuil entre le visible et le possible|Une étendue qui tient dans les yeux|Deux rives reliées par le seul regard'],
['intimité','maison chambre tasse table présence rencontre deux partage sourire','Un petit port au milieu des heures|Une lumière que l’on peut habiter|Deux îles reliées par un geste|Une place laissée à l’autre dans le paysage|Un climat qui naît entre deux présences|Une maison dont les murs sont des voix'],
['spirale','spirale pelure orange coquille boucle cercle','Un chemin qui tourne autour de son secret|Une petite galaxie que l’on peut dérouler|Une ligne qui revient sans se répéter|Une mémoire enroulée sur elle-même|Un horizon qui tient dans un cercle|Une architecture construite autour du vide'],
['poussière','poussière poussiere particule miette grain sable','Un archipel à l’échelle d’un grain|Une constellation à hauteur de table|Une géographie que le souffle peut déplacer|Des mondes minuscules en suspension|Le relief de l’infime|Un ciel qui s’est dispersé en grains'],
['silence','silence absence vide blanc calme immobile','Une place que rien ne vient remplir|Le blanc entre deux mesures|Un paysage où les bruits ont laissé leurs contours|Une respiration entre deux phrases|Une chambre ouverte à l’inattendu|Une présence sans contour'],
['pli','pli drap ride froiss feuille plie','Une vallée qui tient dans une étoffe|La carte des nuits traversées|Une montagne que la main peut défaire|Un paysage replié sur lui-même|Le relief laissé par un geste|Une ligne où la matière change de direction']
];
const normalize=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const families:Family[]=rows.map(([id,keys,images])=>({id,keys:normalize(keys),images:images.split('|')}));
export type Grounded={text:string;op:number;links:string[];quality:number};
function match(s:string){const tokens=normalize(s).match(/[a-z]+/g)||[];return families.map(f=>({f,score:f.keys.split(' ').reduce((n,k)=>n+(tokens.some(t=>t===k||(k.length>=4&&t.startsWith(k)))?1:0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score)}
const special:Record<string,string[]>={
 'un rideau qui danse':rows[0][2].split('|'),
 'la pluie sur une vitre':['Un ciel qui apprend à écrire','Des secondes qui glissent','Des rivières miniatures à la verticale','Une partition liquide','Une carte du ciel qui se défait','Des lettres sans destinataire','Une mer qui se tient debout','Le brouillon transparent d’un orage'],
 'une vague qui aurait oublie la mer':['Une marée sans rivage','Le mouvement d’un océan dans une étoffe','Une mer qui voyage sans eau','Une écume devenue geste','Un départ qui revient sans cesse','Un horizon plié dans le vent'],
 'le vent qui essaie un vetement':['Une étoffe à la taille de l’invisible','Un corps que seul le tissu dessine','Une silhouette cousue dans l’air','Un souffle qui emprunte des manches','Un habit dont personne ne connaît le corps','La garde-robe des courants d’air'],
 'la respiration visible d’une maison':['Un mur qui laisse passer le souffle','Un poumon de lumière entre deux murs','Une pièce qui inspire le ciel','Le rythme secret des fenêtres','Une maison dont le vent mesure les battements','Un intérieur qui se mêle au dehors']
};
const grafts:[string,string,string[]][]=[
 ['ondulation','écriture',['Une phrase que le vent déroule','Une calligraphie faite de plis','Un alphabet dont les lettres dansent']],
 ['ondulation','temps',['Une étoffe tissée de secondes','Des heures qui ondulent sans avancer','Le temps qui essaie une voile']],
 ['ondulation','reflet',['Un miroir qui se froisse au passage du vent','Un paysage qui danse sur son reflet','Une vague faite de lumière']],
 ['écoulement','écriture',['Une phrase qui ruisselle avant de trouver sa fin','Une encre qui invente son propre lit','Un alphabet de gouttes sans ordre imposé']],
 ['écoulement','trace',['Des souvenirs qui ruissellent sur les vitres','Une empreinte que la pluie réécrit','Le passé qui change de forme au fil de l’eau']],
 ['croissance','pierre',['Une forêt qui emprunte les fissures du mur']],
 ['son','lumière',['Une lumière dont les éclats font des notes','Un rayon qui traverse une portée musicale','Un écho visible à travers la pénombre']],
 ['trace','temps',['Un calendrier que les doigts peuvent lire','Des années déposées en fines strates','Une seconde qui laisse une empreinte']],
 ['parfum','trace',['Une mémoire que l’air transporte','Un souvenir qui revient avant son image','Une époque retrouvée dans un parfum']]
];
export function grounded(anchor:string,origin:string,graft?:string):Grounded[]{
 const a=match(anchor),b=graft?match(graft):[],root=match(origin);const out:Grounded[]=[];
 function add(text:string,op:number,links:string[],quality:number){if(normalize(text)!==normalize(anchor)&&!out.some(x=>normalize(x.text)===normalize(text)))out.push({text,op,links,quality})}
 if(graft){for(const [x,y,images] of grafts){if(a.some(z=>z.f.id===x)&&b.some(z=>z.f.id===y)||a.some(z=>z.f.id===y)&&b.some(z=>z.f.id===x))images.forEach((t,i)=>add(t,i%8,[x,y],12-i*.1))}
 // No invented fusion when no bridge is known. Offer separate paths instead.
 if(out.length)return out;
 }
 const exact=special[normalize(anchor).replace(/’/g,"'")]||special[normalize(anchor)];if(!graft)exact?.forEach((t,i)=>add(t,i%8,['image précise'],10-i*.12));
 const active=a.length?a:root;
 for(const {f,score} of active.slice(0,4)){f.images.forEach((t,i)=>add(t,i%8,[f.id],5+Math.min(score,3)*.4-i*.035))}
 if(graft)for(const {f,score} of b.slice(0,2))f.images.forEach((t,i)=>add(t,i%8,[f.id],3+score*.2));
 return out;
}
