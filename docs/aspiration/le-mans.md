# Le Mans : Karting des 24 Heures

- Page : https://www.lemans-karting.com/karting/open-kart/
- Tout est dans le HTML, y compris les dates derrière « Voir plus de sessions ». Chaque catégorie apparaît deux fois (ordinateur et mobile) : dédoublonner.
- **Tracé.** La page dit seulement « Circuit Alain Prost ». Prost A ou B se lit dans le lien Weezevent ou sur la page Weezevent.
- Règle constatée en 2027 : 270cc sur Prost B, 390cc sur Prost A ou CIK, sprints Kid / Junior / Senior sur Prost B ou Indy.
- Weezevent se lit sans navigateur (`curl`). Le champ `startDate` est en UTC : convertir en heure de Paris.
- La Winter Race (fin décembre) a sa propre page : `/karting/winter-race/`. Pas de date pour décembre 2027.

## Écarts relevés

- 6H 270cc : le lien dit 10 juillet, la page et Weezevent disent **17 juillet**. Retenu : 17.
- Rotax du 30 octobre : Prost sur le calendrier, CIK dans le titre Weezevent. À confirmer.
- Sprint 390 du 12 décembre : CIK sur le calendrier, Prost A sur Weezevent. À confirmer.

## Prix

- Source : les règlements PDF liés en bas de la page Open Kart (`/wp-content/uploads/2026/11/reglement-2027-6-4-3-2.pdf`, `-24h-270`, `-24h-390`, `-sprint`, `-rotax`). `pdftotext -table` sort les tableaux dans le bon ordre, `-layout` mélange les colonnes.
- Recoupement : la page Weezevent contient l'adresse du cadre `widget.weezevent.com/ticket/E…`. L'ouvrir dans un navigateur, les tarifs sont dans la page même repliés. Elle n'affiche que le tarif en cours. Pour les 24H elle n'affiche que les arrhes (1 000 €).
