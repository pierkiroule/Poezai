#!/usr/bin/env python3
"""Collect only approved historical editions; keep exact verse lines and permanent provenance."""
import json, re, time, hashlib, unicodedata, pathlib, urllib.parse, urllib.request, os
from bs4 import BeautifulSoup
ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/'src/corpus.generated.json'
API='https://fr.wikisource.org/w/api.php'
# Fixed historical collections, not unrestricted search results.
BOOKS=[
 ('Les Fleurs du mal (1861)','Charles Baudelaire','1821–1867','Les Fleurs du mal','1861','Poète de la modernité, il explore les correspondances entre les sensations et le monde intérieur.'),
 ('Les Contemplations','Victor Hugo','1802–1885','Les Contemplations','1856','Figure du romantisme français, il explore les paysages, la mémoire et les liens humains.'),
 ('Fêtes galantes (1891)','Paul Verlaine','1844–1896','Fêtes galantes','1891','Poète de la musicalité, des nuances et des impressions fugitives.'),
]
# Direct imagery only. No psychological interpretation.
INDEX={
 '0':'lune lunaire croissant clair de lune','1':'plume plumes duvet','2':'pierre pierres roche rocher caillou marbre','3':'vague vagues mer flot flots onde ondes écume océan','4':'braise braises feu flamme flammes ardent','5':'clé clef serrure','6':'miroir miroirs reflet reflets','7':'graine graines semence semences germe','8':'coquillage coquillages conque','9':'papillon papillons','10':'sablier heures temps minute minutes','11':'fil fils soie','12':'soleil solaire rayon rayons','13':'pluie pleut averse gouttes','14':'vent vents souffle brise zéphyr','15':'bougie chandelle cierge','16':'bois bûche branches','17':'feuille feuilles automne','18':'spirale tourbillon','19':'bulle bulles','20':'boussole nord','21':'pont ponts arche','22':'fenêtre fenêtres vitre vitres','23':'porte portes seuil','24':'livre livres page pages','25':'lettre lettres missive','26':'crayon dessin','27':'couleur couleurs peinture peintre palette','28':'violon luth lyre harpe','29':'cloche cloches clochette','30':'cerf-volant','31':'fragment fragments','32':'échelle échelles','33':'panier corbeille','34':'seau','35':'bocal','36':'goutte gouttes rosée','37':'neige flocon flocons','38':'arc-en-ciel iris','39':'nuage nuages nuée','40':'étoile étoiles astre astres','41':'planète planètes','42':'terre sol argile','43':'montagne montagnes mont sommet','44':'île îles îlot','45':'désert sable dune','46':'volcan lave','47':'arbre arbres chêne chênes forêt forêts','48':'herbe herbes gazon prairie','49':'champignon champignons','50':'cactus','51':'lotus nénuphar','52':'blé blés épi épis moisson','53':'bourgeon bourgeons pousse','54':'pomme pommes','55':'citron citrons','56':'raisin raisins vigne','57':'cerise cerises','58':'coco','59':'kiwi','60':'escargot limaçon','61':'tortue tortues','62':'oiseau oiseaux rossignol hirondelle alouette','63':'hibou chouette','64':'flamant','65':'poisson poissons','66':'dauphin dauphins','67':'pieuvre poulpe','68':'méduse','69':'abeille abeilles miel','70':'coccinelle','71':'toile araignée','72':'scarabée','73':'grillon cigale','74':'paon paons','75':'cygne cygnes','76':'perroquet','77':'cerf biche','78':'lapin lièvre','79':'hérisson','80':'ballon','81':'baguette','82':'laine pelote','83':'aiguille couture','84':'épingle','85':'nœud noeud nœuds noeuds','86':'sphère sphères globe','87':'cristal diamant cristal','88':'glace givre gel','89':'thé théière','90':'tasse café','91':'cuillère','92':'bol coupe','93':'chaise siège','94':'barque bateau nacelle','95':'ancre','96':'voile voiles navire','97':'chemin chemins sentier sentiers route routes','98':'cabane chaumière maison','99':'lanterne lampe fanal','100':'horloge heure heures','101':'sablier sable','102':'carillon','103':'note notes','104':'mélodie musique chant chansons','105':'tambour','106':'accordéon','107':'pinceau peintre','108':'encre','109':'parchemin','110':'portrait image photographie','111':'loupe','112':'télescope','113':'éprouvette','114':'aimant','115':'balance','116':'monnaie pièce','117':'cadeau don présent','118':'ours','119':'écharpe','120':'éventail'}
def norm(s):
 return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
def words(s):
 return set(re.findall(r"[a-zœ]+",norm(s)))
def ids(text):
 w=words(text)
 return [k for k,v in INDEX.items() if w & words(v)]
def api(**params):
 params.update(format='json',formatversion=2,maxlag=5)
 for attempt in range(4):
  time.sleep(0.7*(attempt+1))
  try:
   req=urllib.request.Request(API+'?'+urllib.parse.urlencode(params),headers={'User-Agent':'PoezaiCorpus/1.0 (https://github.com/pierkiroule/Poezai)'})
   with urllib.request.urlopen(req,timeout=30) as res: data=json.load(res)
   if 'error' in data: raise RuntimeError(str(data['error']))
   return data
  except Exception as e:
   if attempt==3: print('API error:',str(e));return {}
 return {}
def pages(prefix):
 # Request subpages of explicitly selected collections, no recursive crawl.
 args=dict(action='query',list='allpages',apnamespace=0,apprefix=prefix+'/',aplimit=500)
 while True:
  data=api(**args)
  for page in data.get('query',{}).get('allpages',[]):
   title=page['title']
   tail=title.rsplit('/',1)[-1]
   if not re.search(r'texte entier|préface|table|index|notice|édition|sommaire|annexe|notes|dédicace',tail,re.I):yield title
  if not data.get('continue'):return
  args.update(data['continue'])
def extract(html):
 soup=BeautifulSoup(html,'html.parser')
 for block in soup.select('.poem, .poem-container, .poetry, .verse'):
  if block.find_parent(class_='poem'):continue
  for x in block.select('sup,.reference,.pagenum,.ws-pagenum,.mw-editsection,.noprint,.mw-cite-backlink'):x.decompose()
  paragraphs=block.find_all('p') or [block]
  for para in paragraphs:
   for br in para.find_all('br'):br.replace_with('\n')
   raw=para.get_text(separator='')
   for stanza in re.split(r'\n\s*\n',raw):
    lines=[' '.join(l.split()) for l in stanza.splitlines() if l.strip()]
    # Do not silently drop interior lines, or split a verse.
    if len(lines)<2 or any(len(l)<2 or len(l)>180 for l in lines):continue
    for start in range(0,len(lines),4):
     fragment=lines[start:start+4]
     if len(fragment)<2:continue
     text='\n'.join(fragment)
     if 35<=len(text)<=700 and ids(text):yield text
def main():
 existing=json.loads(OUT.read_text()) if OUT.exists() else []
 result={x['id']:x for x in existing}
 known={norm(x['excerpt']) for x in existing}
 target=int(os.getenv('POEZAI_TARGET','1500'))
 for prefix,author,dates,collection,year,bio in BOOKS:
  count=0
  for title in pages(prefix):
   if len(result)>=target:break
   data=api(action='parse',page=title,prop='text|revid|displaytitle',disableeditsection=1).get('parse',{})
   html=data.get('text','');rev=data.get('revid')
   if isinstance(html,dict):html=html.get('*','')
   if not rev:rev=api(action='query',titles=title,prop='revisions',rvprop='ids').get('query',{}).get('pages',[{}])[0].get('revisions',[{}])[0].get('revid')
   if not html or not rev:
    print('Missing HTML or revision:',title,flush=True);continue
   url='https://fr.wikisource.org/wiki/'+urllib.parse.quote(title.replace(' ','_'),safe='/')
   label=title.rsplit('/',1)[-1]
   for excerpt in extract(html):
    key=norm(excerpt)
    if key in known:continue
    identifier=hashlib.sha256(key.encode()).hexdigest()[:20]
    result[identifier]=dict(id=identifier,author=author,dates=dates,bio=bio,title=label,collection=collection,year=year,url=url,revision=rev,license='CC BY-SA 4.0',excerpt=excerpt,tags=' '.join(sorted(words(excerpt))),symbols=ids(excerpt))
    known.add(key);count+=1
   if len(result)>=target:break
  print(prefix,count,'new fragments',flush=True)
  if len(result)>=target:break
 if not result:raise SystemExit('No verified source fragments collected; existing corpus unchanged')
 OUT.write_text(json.dumps(list(result.values()),ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
 print('Corpus:',len(result),'fragments',flush=True)
if __name__=='__main__':main()
