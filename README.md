# Calendrier karting 2027

Courses de location et de compétition (NSK, championnats de ligue, RMCIT, RMCF, courses clubs).

Site statique, sans installation : ouvrir `index.html`.

- `data.js` : circuits et courses. C'est le seul fichier à modifier pour ajouter une date.
- `docs/aspiration/` : où trouver les dates de chaque circuit et comment les récupérer.
- `outils/verifier.js` : contrôle des données. `outils/verifier-liens.js` : contrôle des liens.

## En ligne

https://clementgpro.github.io/calendrier-karting-loc-2027/

Publié par GitHub Pages depuis la branche `main` : chaque `git push` met le site à jour en une ou deux minutes.

Après une modification de `style.css`, `app.js` ou `data.js`, augmenter le `?v=` dans `index.html`, sinon les visiteurs gardent l'ancienne version pendant une dizaine de minutes.

## Demandes de circuits

Le bouton « Demander un circuit » (onglet Circuits) ouvre un Google Form, sans compte pour le visiteur. Chaque réponse déclenche un mail au propriétaire du formulaire ; toutes les réponses sont dans l'onglet « Réponses » du formulaire.
