// Contrôle des données : node outils/verifier.js
// (dates valides, jour de la semaine cohérent avec les liens Weezevent, doublons, courses en semaine)
const { CIRCUITS, COURSES } = require("../data.js");
const J = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
let erreurs = 0; const err = m => { erreurs++; console.log("ERREUR " + m); };
const ids = new Set(), n = {};
for (const c of COURSES) {
  const d = new Date(c.date + "T12:00:00Z");
  if (isNaN(d) || d.toISOString().slice(0, 10) !== c.date) { err("date invalide " + c.id); continue; }
  if (ids.has(c.id)) err("doublon " + c.id);
  ids.add(c.id);
  if (c.fin && c.fin < c.date) err("fin avant début " + c.id);
  if (!/^https:\/\//.test(c.url) || /[{}]/.test(c.url)) err("lien " + c.id);
  if (!["sprint", "endurance", "competition"].includes(c.type)) err("type " + c.id);
  if ((c.type === "competition") !== ["NSK", "Ligue", "RMCIT", "RMCF", "Club"].includes(c.serie)) err("série " + c.id);
  if ((c.serie === "Ligue") !== !!c.ligue) err("région " + c.id);
  if (c.type === "endurance" && !c.h) err("durée manquante " + c.id);
  if (c.circuit === "lemans" && c.type !== "competition" && !c.trace) err("tracé manquant " + c.id);
  const jour = J[d.getUTCDay()], m = c.url.match(/-(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)-(\d+)/);
  if (m && (m[1] !== jour || +m[2] !== d.getUTCDate())) console.log(`à vérifier : ${c.date} (${jour}) mais lien ${m[0]}`);
  if (!["samedi", "dimanche"].includes(jour)) console.log(`en semaine : ${c.date} ${jour} ${CIRCUITS[c.circuit].nom}, ${c.titre}`);
  n[c.circuit] = (n[c.circuit] || 0) + 1;
}
console.log(n, "total", COURSES.length, erreurs ? erreurs + " erreur(s)" : "OK");
process.exit(erreurs ? 1 : 0);
