# Karting de Loudun (Bournand, 86)

- Relevé le 01/01/2027. La page https://www.loudun-karting.com/challenges/ contient l'affiche du calendrier 2027 (image) et la billetterie Apex (centre 307) :
  `https://www.apex-timing.com/gokarts/events_booking.php?center=307&language=fr`
- Deux onglets : Vitesse, Endurance. Les 14 dates de l'affiche et de la billetterie concordent. Tout est dans la variable `products` :

```js
Object.values(products).map(c => c.products.map(p => [p.id, p.title, p.date, p.price_text, p.price_by, p.description]))
```

- Fiche directe d'une course : `event_booking.php?center=307&id=<id>`.
- **À vérifier** : les heures des endurances du 17 avril (nocturne affichée à 8h) et du 7 novembre (18h, sans mention nocturne). Elles semblent inversées.
- La cylindrée des Sodi RT10 n'est pas publiée : champ `kart` laissé vide.
- Exclu : compétition 2 temps Kali Kart.
- SWS non consulté (reCAPTCHA).
