# Récupérer les dates : méthode

Dernier relevé : 31/12/2026, saison 2027. Une fiche par circuit dans ce dossier.

## Ordre conseillé

1. **SWS d'abord.** Chaque piste a une page `https://www.sodiwseries.com/fr-fr/tracks/<nom>-<id>.html` avec un tableau « Courses programmées » pour toute l'année. C'est du HTML simple, sans connexion. Lettres : S sprint, E endurance, J junior, R Rotax.
2. **Site officiel ensuite** (fiches ci-dessous). Il fait foi en cas d'écart.
3. **Facebook** pour Ancenis, Belleville, Lohéac et L'Île-d'Olonne. Il faut être connecté dans Chrome.
4. Reporter dans `data.js`, puis lancer `node outils/verifier.js` et `node outils/verifier-liens.js`.

| Circuit | Id SWS | Courses 2027 sur SWS au 31/12/2026 | Source officielle | Difficulté |
|---|---|---|---|---|
| [Le Mans](le-mans.md) | 127 | aucune | page Open Kart + Weezevent | moyenne |
| [Laval](laval.md) | 196 | toutes | affiche en image | facile via SWS |
| [JoviKart](jovikart.md) | 398 | presque toutes | page événements | facile |
| [Solokart](solokart.md) | 80 | la plupart | page événements, 5 pages | facile |
| [Cholet](cholet.md) | 457 | sprints + 1 endurance | fiches de la billetterie | facile |
| [Racing Kart Jade](racing-kart-jade.md) | 558 | toutes les courses SWS | articles + affiche | facile |
| [City Kart](city-kart.md) | absent | | page City Kart Race | facile |
| [Ancenis](ancenis.md) | 1039 | aucune | Facebook | moyenne |
| [Val d'Argenton](val-argenton.md) | non trouvé | | billetterie Apex | facile |
| [Loudun](loudun.md) | à relever | | affiche + billetterie Apex | facile |
| [Cap Karting, Mer](cap-karting.md) | à relever | | billetterie Apex | facile |
| [Challans](challans.md) | 146 | aucune | page Endurance | facile |
| [Compétition](competition.md) | sans objet | | Ligue BPL + 3MK Events | facile |
| [Sans date 2027](sans-date.md) | Mecamax 837 | aucune | Facebook surtout | à surveiller |

## Pièges

- **Vérifier l'année avec le jour de la semaine.** Beaucoup de pages gardent l'ancien millésime dans le titre.
- Les recherches web classiques ne trouvent presque rien : aller directement sur les sites.
- Les calendriers sont souvent des images : ouvrir l'URL de l'image seule et la lire.
- SWS peut afficher un reCAPTCHA (vu le 01/01/2027) : à passer soi-même dans le navigateur.
- Instagram demande une connexion. Rien n'en a été tiré pour 2027.
- Avec l'extension Chrome, renvoyer un tableau de petites chaînes (une chaîne est coupée à 1 000 caractères) et utiliser `location.pathname` plutôt que l'URL complète.

## Script pour lire SWS d'un coup

À exécuter dans la console sur `https://www.sodiwseries.com/fr-fr/tracks/` :

```js
const ids = [127, 196, 398, 80, 457, 558, 1039, 146, 837], an = "2027";
const pages = [...new Set([...document.links].map(a => a.pathname))].filter(p => ids.some(i => p.endsWith(`-${i}.html`)));
for (const p of pages) {
  const d = new DOMParser().parseFromString(await (await fetch(p)).text(), "text/html");
  console.log(p, [...d.querySelectorAll("tr")].map(r => r.textContent.replace(/\s+/g, " ").trim()).filter(t => t.includes("/" + an)));
}
```

## Ce qui est exclu

Stages de pilotage et compétitions autres que NSK, RMCIT, RMCF, Championnat de Ligue et Trophée de Bretagne (Championnats et Coupes de France FFSA, IAME, endurance FFSA).

## Ajouter un circuit

Dans `CIRCUITS` de `data.js`, renseigner `lat` et `lon` (OpenStreetMap). La distance se calcule toute seule. La position de MK Racing Cholet est approximative (à 3 ou 4 km près).
