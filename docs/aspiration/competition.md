# Compétition : NSK, RMCIT, RMCF, Ligue de Bretagne

Relevé le 01/01/2027. Tout se lit avec `curl`, sans connexion.

| Série | Source |
|---|---|
| NSK | https://ns-karting.3mkevents.com/fr/calendar.html (dernier jour du meeting seulement) |
| RMCIT | https://rmcit.3mkevents.com/fr/ |
| RMCF | https://rmcf.3mkevents.com/fr/ (encore sur 2026 le jour du relevé) |
| NSK, RMCIT, RMCF : dates complètes | communiqué 3MK Events : http://mondial-karting.com/evenements2027/3MKEvents2027.pdf |
| Championnat de Ligue | https://ligue-karting-bpl.fr/le-championnat/calendrier-championnat/ |
| Trophée de Bretagne | https://ligue-karting-bpl.fr/trophee-de-bretagne/calendrier/ |

## Écarts relevés

- NSK Salbris : Kartcom annonce du 3 au 6 mars, 3MK Events du 25 au 28 février. Retenu : 3MK Events, l'organisateur.
- RMCIT : l'ACO annonce du 14 au 17 juillet, 3MK Events du 12 au 17. Retenu : 3MK Events.

## Dans `data.js`

Bloc « Compétition », fonction `compet(serie, base, lignes)`. Une nouvelle série doit aussi être ajoutée à `GROUPES.comp` dans `app.js` et à la liste de `outils/verifier.js`.
