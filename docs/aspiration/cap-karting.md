# Cap Karting (Mer, 41)

- Relevé le 01/01/2027. La page https://www.capkarting.com/evenements n'affiche que la billetterie Apex (centre 2) :
  `https://www.apex-timing.com/gokarts/events_booking.php?center=2&language=fr_FR`
- Trois onglets : Endurance, Sprint, Sprint Junior. Tout est dans la variable `products` :

```js
Object.values(products).map(c => c.products.map(p => [p.id, p.title, p.date, p.price_text, p.price_by, p.description]))
```

- Fiche directe d'une course : `event_booking.php?center=2&id=<id>`. Elle est parfois plus détaillée que la liste.
- **À vérifier** : 12H à 1 350 € (texte de la fiche : 1 400 €) ; 100 Tours à 310 € affichés « par personne » pour une course par équipe.
- Le Trophée Rotax parle de 4 courses, seules 3 dates sont en ligne. La quatrième est à surveiller.
- SWS non consulté (reCAPTCHA).
