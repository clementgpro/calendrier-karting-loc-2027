# Val d'Argenton : PKS Loisirs (Argentonnay, 79)

- Le site https://pks-loisirs.fr/courses-stages/ décrit les formats, sans dates. Les dates et les prix sont dans la billetterie Apex intégrée en bas de page (centre 266) :
  `https://www.apex-timing.com/gokarts/events_booking.php?center=266&categories=RU5EVVJBTkNFUw,U01BTEwtUkFDRQ,RU5EVS1SQUNF,Uk9UQVgtUkFDRQ`
- Trois onglets : Small Race (sprint 270), Endu-Race (endurance 270), Rotax Race (sprint 125). Tout est chargé d'un coup dans la variable `products`. Dans la console :

```js
Object.values(products).map(c => c.products.map(p => [p.id, p.title, p.date, p.price_text, p.price_by]))
```

- Fiche directe d'une course : `event_booking.php?center=266&id=<id>`.
- Les visuels peuvent être ceux de l'année d'avant (« 1er mars 2026 » sur la course du 7 février 2027) : se fier à la date écrite.
- Exclus : stages, Coupe de France, NSK et Rotax Max Challenge (licenciés).
