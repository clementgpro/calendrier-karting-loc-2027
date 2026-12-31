# Karting en location 2027

Site statique, sans installation : ouvrir `index.html`.

- `data.js` : circuits et courses. C'est le seul fichier à modifier pour ajouter une date.
- `docs/aspiration/` : où trouver les dates de chaque circuit et comment les récupérer.
- `outils/verifier.js` : contrôle des données. `outils/verifier-liens.js` : contrôle des liens.
- `karting-location-2027.xlsx` : les mêmes données pour Google Sheets (Fichier, Importer). Le recréer avec `python outils/exporter-tableur.py`.

## En ligne

https://clementgpro.github.io/calendrier-karting-loc-2027/

Publié par GitHub Pages depuis la branche `main` : chaque `git push` met le site à jour en une ou deux minutes.

Après une modification de `style.css`, `app.js` ou `data.js`, augmenter le `?v=` dans `index.html`, sinon les visiteurs gardent l'ancienne version pendant une dizaine de minutes.
