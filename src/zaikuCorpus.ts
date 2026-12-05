// Classical Japanese originals, with new French translations for this application.
// Not quotations of modern published translations. Editorial starter selection, not popularity ranking.
export type Poem={id:string;text:string;author:string;source?:string;original?:string;own?:boolean;tags?:string};
const source='https://fr.wikisource.org/wiki/Anthologie_de_la_littérature_japonaise_:_des_origines_au_XXe_siècle';
const entries=[
['Bashō','古池や蛙飛びこむ水の音','Un vieil étang —\nune grenouille y plonge\nle bruit de l’eau','printemps eau silence'],
['Bashō','枯枝に烏のとまりけり秋の暮','Sur une branche sèche\nun corbeau s’est posé\nsoir d’automne','automne oiseau solitude'],
['Bashō','夏草や兵どもが夢の跡','Herbes de l’été —\ntout ce qui reste\ndes rêves des guerriers','été souvenir temps'],
['Bashō','閑さや岩にしみ入る蝉の声','Quel silence —\nle chant des cigales\npénètre les rochers','été silence pierre'],
['Bashō','秋深き隣は何をする人ぞ','L’automne s’approfondit —\nque fait donc\nmon voisin ?','automne solitude lien'],
['Bashō','旅に病んで夢は枯野をかけ廻る','Malade en voyage\nmes rêves courent encore\nsur la lande desséchée','hiver voyage rêve'],
['Bashō','荒海や佐渡によこたふ天河','Mer déchaînée —\nvers l’île de Sado\ns’étend la Voie lactée','automne nuit mer'],
['Bashō','五月雨をあつめて早し最上川','Rassemblant les pluies d’été\ncomme il est rapide\nle fleuve Mogami !','été pluie rivière'],
['Bashō','蛸壺やはかなき夢を夏の月','Pots à poulpes —\ndes rêves éphémères\nsous la lune d’été','été lune rêve'],
['Bashō','名月や池をめぐりて夜もすがら','Pleine lune d’automne —\nfaire le tour de l’étang\ntoute la nuit','automne lune eau'],
['Buson','春の海ひねもすのたりのたりかな','Mer du printemps —\ntout au long du jour\nle lent mouvement des vagues','printemps mer calme'],
['Buson','菜の花や月は東に日は西に','Fleurs de colza —\nla lune à l’est\nle soleil à l’ouest','printemps lumière fleurs'],
['Buson','月天心貧しき町を通りけり','La lune au zénith —\nje traverse\nun quartier pauvre','automne lune ville'],
['Buson','短夜や毛虫の上に露の玉','Nuit si brève —\nsur une chenille\nune perle de rosée','été rosée insecte'],
['Issa','やせ蛙まけるな一茶これにあり','Petite grenouille maigre\nne te laisse pas vaincre\nIssa est avec toi !','printemps courage animaux'],
['Issa','露の世は露の世ながらさりながら','Ce monde de rosée\nest un monde de rosée\net pourtant, pourtant…','automne fragilité deuil'],
['Issa','かたつむりそろそろ登れ富士の山','Escargot\ngravis tout doucement\nle mont Fuji','été patience montagne'],
['Issa','雀の子そこのけそこのけお馬が通る','Moineaux tout jeunes\npoussez-vous, poussez-vous\nle cheval passe !','printemps oiseaux humour'],
['Issa','我と来て遊べや親のない雀','Viens jouer avec moi\npetit moineau\nqui n’as plus de parents','printemps tendresse solitude'],
['Shiki','柿くへば鐘が鳴るなり法隆寺','Je croque un kaki —\nla cloche résonne\ndu temple Hōryūji','automne fruit son'],
['Shiki','いくたびも雪の深さを尋ねけり','Encore et encore\nje demande\nl’épaisseur de la neige','hiver neige attente'],
['Chiyo-ni','朝顔につるべ取られてもらひ水','Le volubilis\ns’est emparé du seau —\nje vais demander de l’eau','été fleurs délicatesse']
];
export const poems:Poem[]=entries.map(([author,original,text,tags],i)=>({id:'classic-'+i,author,original,text,tags,source:'https://ja.wikisource.org/w/index.php?search='+encodeURIComponent(original)}));
export const authorInfo:Record<string,string>={'Bashō':'1644–1694 · Poète voyageur, figure majeure du haïkaï.','Buson':'1716–1784 · Poète et peintre, attentif aux paysages et à la lumière.','Issa':'1763–1828 · Poète des petits êtres et de la fragilité humaine.','Shiki':'1867–1902 · Artisan du renouveau moderne du haïku.','Chiyo-ni':'1703–1775 · Poétesse du quotidien et du vivant.'};
