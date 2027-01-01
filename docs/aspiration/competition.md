# Compétition : NSK, RMCIT, RMCF, ligues, courses clubs

Relevé le 01/01/2027. Tout se lit avec `curl`, sans connexion.

| Série | Source |
|---|---|
| NSK | https://ns-karting.3mkevents.com/fr/calendar.html (dernier jour du meeting seulement) |
| RMCIT | https://rmcit.3mkevents.com/fr/ |
| RMCF | https://rmcf.3mkevents.com/fr/ (encore sur 2026 le jour du relevé) |
| NSK, RMCIT, RMCF : dates complètes | communiqué 3MK Events : http://mondial-karting.com/evenements2027/3MKEvents2027.pdf |
| Championnat de Ligue | https://ligue-karting-bpl.fr/le-championnat/calendrier-championnat/ |
| Trophée de Bretagne | https://ligue-karting-bpl.fr/trophee-de-bretagne/calendrier/ |

## Championnats de ligue

Point de départ : https://media-kart.com/calendriers-2027-organisateurs/ (un PDF par ligue, parfois une image). Série `Ligue`, région dans le champ `ligue`.

| Ligue | Source qui fait foi | Remarque au 01/01/2027 |
|---|---|---|
| Bretagne et Pays de la Loire | ligue-karting-bpl.fr | championnat et Trophée de Bretagne |
| Normandie | lknormandie.org | son Challenge Normand est classé en `Club` |
| Île-de-France | ligue-de-karting-idf.fr | le PDF Media-Kart est périmé (22-23 mai au lieu de 15-16, manche 2 sans circuit) |
| Hauts-de-France, Rhône-Alpes, PACA, Auvergne | PDF Media-Kart | |
| Centre-Val de Loire | http://www.kartingcentre.org/2027/championnat.html | 2 manches |
| Grand Est et Bourgogne-Franche-Comté | PDF Media-Kart | championnat commun ; **manche 5 (12-13 juin) sans circuit, à ajouter** |
| Occitanie | https://karting-midipyrenees.fr/course-karting/ | Belmont : 17-18 avril sur la page, 10-11 sur l'affiche |
| Nouvelle-Aquitaine Sud | affiche Atlantic Trophée (PDF Media-Kart) | Teyjat : 25 avril sur l'affiche, 18 sur Karting-Sud |
| Nouvelle-Aquitaine Nord | rien trouvé | à surveiller |
| Corse, outre-mer | non relevées | |

## Courses clubs

Chaque club publie (ou non) ses dates. Série `Club` dans `data.js`.

| Club | Source | État au 01/01/2027 |
|---|---|---|
| Lohéac | agenda Google intégré à https://www.askloheac.org/infos-pratiques/calendrier (le texte de la page est resté sur 2026) | Trophée du Halgouët, 9-10 octobre |
| Angerville | https://www.askangerville.fr/le-circuit/calendriers/competitions-2027.html | Trophée Anthoine Hubert, 6-7 mars |
| Normandie (6 manches) | image « calendrier_LKN_2027 » sur https://www.lknormandie.org/, recoupée avec https://www.karting61.com/PDF/2027/calendrier_karting_2027_V3.pdf | Challenge Normand complet |
| Bouzonville (57) | PDF de la Ligue Grand Est | 21-22 août |
| Ancenis | https://www.ask-ancenis.fr/courses-et-disponibilite-circuit/ | encore sur 2026 (Roger Gaillard Trophy : février et octobre), à surveiller |
| Laval | https://www.karting-laval.fr/courses-ffsa/ | calendrier 2027 publié, sans course club |
| Salbris | API `https://www.sologne-karting.com/wp-json/tribe/events/v1/events?start_date=2027-01-01` | planning rempli jusqu'à début mars seulement |
| Plessé, Le Mans, Cholet, Pluméliau, Nord Mayenne, Val d'Argenton | sites des circuits | rien trouvé |

- L'agenda de Lohéac se lit en iCal : décoder en base64 le `src=` de l'iframe, puis `https://calendar.google.com/calendar/ical/<id>/public/basic.ics`. La date de fin y est exclue.
- Le PDF de K61 couvre toute la France, week-end par week-end : très bon recoupement.
- La page https://media-kart.com/calendriers-2027-organisateurs/ regroupe les calendriers de toutes les ligues.
- Le Challenge Normand se court le dimanche, K61 indique aussi le samedi.
- La « Viking Cup » de Laval est du drift, pas du karting.

## Écarts relevés

- NSK Salbris : Kartcom annonce du 3 au 6 mars, 3MK Events du 25 au 28 février. Retenu : 3MK Events, l'organisateur.
- RMCIT : l'ACO annonce du 14 au 17 juillet, 3MK Events du 12 au 17. Retenu : 3MK Events.

## Dans `data.js`

Bloc « Compétition », fonction `compet(serie, base, lignes)`. Une nouvelle série doit aussi être ajoutée à `GROUPES.comp` dans `app.js` et à la liste de `outils/verifier.js`.
