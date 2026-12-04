# Corpus Poezaï

Le collecteur `scripts/collect_wikisource.py` interroge uniquement des recueils historiques présélectionnés de Baudelaire, Hugo et Verlaine. Les œuvres originales sont dans le domaine public en France. Les transcriptions Wikisource sont réutilisées sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Chaque entrée conserve l’auteur, le recueil, le titre, le lien et la révision source. Les extraits sont sélectionnés et indexés automatiquement ; l’espacement est normalisé. Les mots ne sont pas réécrits. L’index automatique doit être relu pour la qualité éditoriale.

Exécution manuelle : `python -m pip install beautifulsoup4==4.13.4` puis `python scripts/collect_wikisource.py`. Le résultat est écrit dans `src/corpus.generated.json`. La variable `POEZAI_TARGET` définit la cible (1500 par défaut), non une quantité garantie. Ne pas supprimer la base existante si l’API ne répond pas. Le code de l’application est distinct des données sous CC BY-SA.

Le navigateur ne contacte plus l’API Wikisource lors des tirages. Les liens externes restent accessibles volontairement. Le catalogue initial est conservé comme secours.
