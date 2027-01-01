(function () {
  "use strict";
  const { CIRCUITS, COURSES, RELEVE } = window.KARTING;
  const $ = s => document.querySelector(s);
  const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const ABR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  const PUBLIC = { adulte: "Adultes", jeunes: "Kid et Junior", entreprises: "Entreprises", famille: "Famille", licencies: "Licenciés" };
  // Valeurs du filtre Type, par groupe de boutons
  const GROUPES = { loc: ["Sprint", "Endurance"], comp: ["NSK", "Ligue", "RMCIT", "RMCF", "Club"] };
  const TYPES = [...GROUPES.loc, ...GROUPES.comp];
  const typeDe = c => c.serie || (c.type === "endurance" ? "Endurance" : "Sprint");
  const COURT = { lemans: "Le Mans", laval: "Laval", cholet: "Cholet", ancenis: "Ancenis", challans: "Challans", loheac: "Lohéac", salbris: "Salbris", angerville: "Angerville", leparc: "Le Parc", mortain: "Mortain", aunay: "Aunay-les-Bois", cabourg: "Cabourg", lessay: "Lessay", anneville: "Anneville" };
  const midi = iso => new Date(iso + "T12:00:00Z");
  const num = iso => +iso.slice(8);
  const mois = iso => +iso.slice(5, 7) - 1;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sansAccent = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const m = new Date();
  const auj = [m.getFullYear(), String(m.getMonth() + 1).padStart(2, "0"), String(m.getDate()).padStart(2, "0")].join("-");
  const finDe = c => c.fin || c.date;
  const nom = k => COURT[k] || CIRCUITS[k].court || CIRCUITS[k].nom;
  const duree = h => Math.floor(h) + "H" + (h % 1 ? Math.round(h % 1 * 60) : ""); // 2.5 : 2H30
  const nombre = s => parseFloat(String(s || "").replace(/\s/g, "").replace(",", ".")) || 0;
  const minutes = s => { const x = /(\d+)h(\d*)/.exec(s || ""); return x ? x[1] * 60 + +(x[2] || 0) : 0; };
  const jourDe = c => JOURS[(midi(c.date).getUTCDay() + 6) % 7];
  const dateTxt = c => !c.fin ? `${num(c.date)} ${ABR[mois(c.date)]}` : mois(c.fin) === mois(c.date)
    ? `${num(c.date)}-${num(c.fin)} ${ABR[mois(c.date)]}` : `${num(c.date)} ${ABR[mois(c.date)]}-${num(c.fin)} ${ABR[mois(c.fin)]}`;
  const VIDE = "(vide)";

  // Distance à vol d'oiseau depuis le point de départ
  const NANTES = { nom: "Nantes", lat: 47.2184, lon: -1.5536 };
  let depart = NANTES, km = {};
  function mesurer() {
    const r = Math.PI / 180;
    Object.keys(CIRCUITS).forEach(k => {
      const c = CIRCUITS[k], a = Math.sin((c.lat - depart.lat) * r / 2) ** 2 + Math.cos(c.lat * r) * Math.cos(depart.lat * r) * Math.sin((c.lon - depart.lon) * r / 2) ** 2;
      km[k] = Math.round(12742 * Math.asin(Math.sqrt(a)));
    });
  }
  mesurer();

  // v : valeur du filtre, t : clé de tri, h : contenu de la cellule, o : ordre des valeurs dans le menu
  const COLS = [
    { k: "date", n: "Date", v: c => MOIS[mois(c.date)], t: c => c.date, o: x => MOIS.indexOf(x), h: c => esc(dateTxt(c)), cl: "d" },
    { k: "jour", n: "Jour", v: jourDe, t: c => JOURS.indexOf(jourDe(c)), o: x => JOURS.indexOf(x), h: c => jourDe(c).slice(0, 3) + "." },
    { k: "circuit", n: "Circuit", v: c => nom(c.circuit), h: c => { const v = CIRCUITS[c.circuit].ville, n = nom(c.circuit); return `<b>${esc(n)}</b>${v === n ? "" : ` <span class="g">${esc(v)}</span>`}`; }, cl: "ci" },
    { k: "km", n: "Distance", sansFiltre: true, v: c => km[c.circuit] + " km", t: c => km[c.circuit] + 1, h: c => km[c.circuit] + " km", cl: "n" },
    { k: "trace", n: "Tracé", v: c => c.trace, h: c => c.trace ? `<span class="p ${c.trace === "À confirmer" ? "confirmer" : c.trace.toLowerCase().replace(" ", "-")}">${esc(c.trace)}</span>` : "" },
    { k: "course", n: "Course", v: c => c.titre, cl: "co", h: c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.titre)}</a>` + (c.verif ? '<span class="averif">à vérifier</span>' : "") },
    { k: "type", n: "Type", v: typeDe, o: x => TYPES.indexOf(x), h: c => `<span class="p ${c.type}">${typeDe(c)}</span>` },
    { k: "ligue", n: "Région", v: c => c.ligue, o: x => Math.min(...base.filter(c => c.ligue === x).map(c => km[c.circuit])), h: c => esc(c.ligue || "") },
    { k: "duree", n: "Durée", v: c => c.h ? duree(c.h) : "", t: c => c.h || 0, o: s => nombre(s.replace(/H30$/, ".5")), h: c => c.h ? duree(c.h) : "", cl: "n" },
    { k: "kart", n: "Kart", v: c => c.kart, h: c => esc(c.kart || "") },
    { k: "heure", n: "Heure", v: c => c.heure, t: c => minutes(c.heure), o: minutes, h: c => esc(c.heure || ""), cl: "n" },
    { k: "prix", n: "Prix", v: c => c.prix, t: c => nombre(c.prix), o: nombre, h: c => c.prix ? esc(c.prix) : '<span class="g">non annoncé</span>' },
    { k: "pour", n: "Pour", v: c => PUBLIC[c.public], h: c => PUBLIC[c.public] }
  ];
  const col = k => COLS.find(c => c.k === k);
  const base = COURSES.filter(c => finDe(c) >= auj);
  // Région ne concerne que les courses de ligue : les autres ne sont jamais filtrées dessus
  const toutes = c => [...new Set(base.map(x => val(c, x)))].filter(v => c.k !== "ligue" || v !== VIDE);
  const val = (c, x) => c.v(x) || VIDE;
  // Tracés de chaque piste (sous-cases du menu Pistes). Un nom de tracé ne doit servir qu'à une seule piste.
  const TRACES = {};
  base.forEach(c => { if (c.trace) (TRACES[nom(c.circuit)] = TRACES[nom(c.circuit)] || new Set()).add(c.trace); });
  Object.keys(TRACES).forEach(p => { TRACES[p] = [...TRACES[p]].sort((a, b) => (a === "À confirmer") - (b === "À confirmer") || a.localeCompare(b, "fr")); });
  const cle = (c, x) => (c.t || (y => sansAccent(c.v(y) || "")))(x);

  // Favoris (le stockage peut être bloqué : le site marche quand même)
  let favs = new Set();
  try { favs = new Set(JSON.parse(localStorage.getItem("karting2027-favs") || "[]")); } catch (e) {}
  const sauver = () => { try { localStorage.setItem("karting2027-favs", JSON.stringify([...favs])); } catch (e) {} };

  // filtres[colonne] = valeurs décochées
  let nbFiltres = 0;
  const libPlus = () => { $("#plus").textContent = document.body.classList.contains("plus") ? "Fermer" : "Filtres" + (nbFiltres ? ` (${nbFiltres})` : ""); };
  let filtres = {}, tri = { k: "date", s: 1 }, seulFav = false, visibles = [];
  // Boutons de type : tout (""), un groupe (loc, comp) ou une seule valeur
  function choisirType(t) {
    const voulu = GROUPES[t] || [t];
    if (t) filtres.type = new Set(toutes(col("type")).filter(v => !voulu.includes(v))); else delete filtres.type;
    if (t !== "Ligue") delete filtres.ligue; // le menu Région n'est visible qu'avec Ligue
  }
  function choisirRegion(r) {
    if (r) filtres.ligue = new Set(toutes(col("ligue")).filter(v => v !== r)); else delete filtres.ligue;
  }
  function typeChoisi() {
    if (!filtres.type) return { groupe: "", seul: "" };
    const tous = toutes(col("type")), v = tous.filter(x => !filtres.type.has(x));
    const groupe = Object.keys(GROUPES).find(g => v.length && v.every(x => GROUPES[g].includes(x)));
    if (!groupe) return { groupe: null, seul: "" };
    const entier = v.length === tous.filter(x => GROUPES[groupe].includes(x)).length;
    return entier || v.length === 1 ? { groupe, seul: entier ? "" : v[0] } : { groupe, seul: null }; // null : choix fait dans le menu Type
  }
  // Filtres dans l'adresse, pour partager une vue
  new URLSearchParams(location.hash.slice(1)).forEach((v, k) => {
    if (k === "q") $("#q").value = v;
    else if (k === "km") { $("#dist").value = v; if ($("#dist").selectedIndex < 0) $("#dist").value = ""; }
    else if (k === "type" && v === "Ligue Bretagne") { choisirType("Ligue"); choisirRegion(base.find(c => c.ligue && c.ligue.startsWith("Bretagne")).ligue); } // ancien lien
    else if (k === "type" && /^!(Sprint|Endurance)$/.test(v)) choisirType(v === "!Sprint" ? "Endurance" : "Sprint"); // liens d'avant la compétition
    else if (col(k)) filtres[k] = new Set(v[0] === "!" ? v.slice(1).split("|") : toutes(col(k)).filter(x => !v.split("|").includes(x)));
  });

  const texte = new Map(base.map(c => [c, sansAccent([c.titre, c.note, CIRCUITS[c.circuit].nom, CIRCUITS[c.circuit].ville, c.trace, c.kart, c.type, c.ligue, c.serie ? c.serie + " compétition licenciés" + (c.serie === "Club" ? " course club" : "") : "location", dateTxt(c), MOIS[mois(c.date)], jourDe(c)].join(" "))]));
  function passe(sauf) {
    const mots = sansAccent($("#q").value).split(/\s+/).filter(Boolean);
    const max = +$("#dist").value;
    return base.filter(c => (!max || km[c.circuit] <= max) && (!seulFav || favs.has(c.id)) && mots.every(w => texte.get(c).includes(w)) &&
      COLS.every(x => x.k === sauf || sauf === "circuit" && x.k === "trace" && c.trace || x.k === "ligue" && !c.ligue || !filtres[x.k] || !filtres[x.k].has(val(x, c))));
  }

  // Avec un type ou un rayon choisi, le menu Pistes ne garde que les pistes concernées
  const pistesUtiles = () => filtres.type || $("#dist").value ? [...new Set(passe("circuit").map(c => nom(c.circuit)))] : toutes(col("circuit"));

  const ENTONNOIR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M4.5 8h7M7 12h2"/></svg>';
  function tetes() {
    $("#tetes").innerHTML = '<th aria-label="Mes courses"></th>' + COLS.map(c => {
      const s = tri.k === c.k;
      return `<th aria-sort="${s ? (tri.s > 0 ? "ascending" : "descending") : "none"}"><button type="button" data-col="${c.k}" class="c-${c.k}${filtres[c.k] ? " actif" : ""}" aria-haspopup="dialog" title="Trier ou filtrer">${c.n}${s ? `<i aria-hidden="true">${tri.s > 0 ? "↑" : "↓"}</i>` : ""}${ENTONNOIR}</button></th>`;
    }).join("") + "<th style=\"padding:0 9px\">Remarque</th>";
  }
  function rendre() {
    const t = col(tri.k);
    visibles = passe().map((c, i) => [c, cle(t, c), i]).sort((a, b) => {
      const va = a[1] === "" || a[1] === 0 && t.k !== "jour", vb = b[1] === "" || b[1] === 0 && t.k !== "jour";
      if (va !== vb) return va ? 1 : -1; // cellules vides à la fin
      return (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0) * tri.s || a[2] - b[2];
    }).map(x => x[0]);
    tetes();
    let av = -1;
    $("#lignes").innerHTML = visibles.map(c => {
      const f = favs.has(c.id), neuf = tri.k === "date" && mois(c.date) !== av; av = mois(c.date);
      return `<tr${neuf ? ' class="mois"' : ""}><td class="e"><button type="button" data-id="${c.id}" aria-pressed="${f}" aria-label="Garder ${esc(c.titre)}, ${dateTxt(c)}">${f ? "★" : "☆"}</button></td>` +
        COLS.map(x => `<td${x.cl ? ` class="${x.cl}"` : ""}>${x.h(c)}</td>`).join("") +
        `<td class="note">${esc(c.note || "")}</td>` +
        `<td class="mob"><a href="${esc(c.url)}" target="_blank" rel="noopener"><span class="md"><b>${esc(dateTxt(c))}</b>${jourDe(c).slice(0, 3)}.</span><span class="mi"><b>${esc(nom(c.circuit))}</b> ${c.trace ? col("trace").h(c) : ""}<span class="g"> ${km[c.circuit]} km</span><br>${esc(c.titre)}<span class="g">${["", c.ligue, c.kart, c.heure, c.prix, !c.serie && c.public !== "adulte" && PUBLIC[c.public]].filter((x, i) => !i || x).map(x => esc(x).replace(/ /g, "\u00a0")).join(" · ")}</span>${c.verif ? `<br><span class="confirmer">À vérifier. ${esc(c.note || "")}</span>` : ""}</span><span class="p ${c.type}">${c.h ? duree(c.h) : typeDe(c)}</span></a></td></tr>`;
    }).join("");
    // Choix courts : on montre ce qui est gardé, sinon ce qui est retiré
    const garde = c => toutes(c).filter(v => !filtres[c.k].has(v));
    const actifs = COLS.filter(c => filtres[c.k]), max = $("#dist").value, q = $("#q").value.trim();
    $("#compte").textContent = visibles.length === base.length ? `${base.length} courses` : `${visibles.length} sur ${base.length} courses`;
    const ty = typeChoisi();
    const regions = ty.seul === "Ligue", gardees = regions && filtres.ligue ? garde(col("ligue")) : [];
    const puces = actifs.filter(c => c.k === "ligue" ? !regions || gardees.length !== 1 : c.k !== "type" || ty.groupe === null || ty.seul === null); // sinon le type se lit déjà sur les boutons
    $("#actifs").innerHTML = puces.map(c => {
      let v = garde(c); const s = [...filtres[c.k]];
      if (c.k === "trace" && v.includes(VIDE)) { // les pistes sans tracé restent affichées
        v = v.filter(x => x !== VIDE);
        return `<button type="button" data-oter="trace" aria-label="Retirer le filtre Tracé">${esc(Object.keys(TRACES).join(", "))} : ${esc(!v.length ? "aucun tracé" : v.length < s.length ? v.join(", ") : "sauf " + s.join(", "))} ×</button>`;
      }
      return `<button type="button" data-oter="${c.k}" aria-label="Retirer le filtre ${c.n}">${c.n} : ${esc(!v.length ? "rien" : v.length <= 3 ? v.join(", ") : s.length <= 3 ? "sauf " + s.join(", ") : v.length + " choix")} ×</button>`;
    }).join("") + (max ? `<button type="button" data-oter="km" aria-label="Retirer le rayon">${max} km autour de ${esc(depart.nom)} ×</button>` : "") + (actifs.length || q || max || seulFav ? '<button type="button" class="tout" data-oter="*">Tout effacer</button>' : "");
    $("#nb").textContent = visibles.length;
    $(".etat").classList.toggle("neutre", !(puces.length || max || q || seulFav));
    nbFiltres = actifs.filter(c => c.k !== "type" && !(c.k === "ligue" && regions)).length + (max ? 1 : 0);
    libPlus();
    $("#fav").setAttribute("aria-pressed", seulFav);
    $("#nb-fav").textContent = favs.size;
    $("#ics").disabled = !visibles.length;
    $("#vide").hidden = !!visibles.length;
    $("#vide").textContent = seulFav && !favs.size ? "Clique sur l'étoile d'une course pour la garder ici." : "Aucune course ne correspond à ces filtres.";
    const p = new URLSearchParams();
    actifs.forEach(c => { const v = garde(c), s = [...filtres[c.k]]; p.set(c.k, v.length && (c.k === "type" || v.length < s.length) ? v.join("|") : "!" + s.join("|")); });
    if (max) p.set("km", max);
    document.querySelectorAll("[data-type]").forEach(b => b.setAttribute("aria-pressed", b.dataset.type === ty.groupe));
    const series = $("#series"), presentes = ty.groupe ? GROUPES[ty.groupe].filter(x => toutes(col("type")).includes(x)) : [];
    series.hidden = presentes.length < 2;
    if (series.dataset.groupe !== String(ty.groupe)) { // reconstruit seulement si le groupe change, pour garder le focus
      series.dataset.groupe = ty.groupe;
      series.setAttribute("aria-label", ty.groupe === "comp" ? "Championnat" : "Format de course");
      series.innerHTML = presentes.map(x => `<button type="button" data-serie="${esc(x)}">${esc(x)}</button>`).join("");
    }
    series.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", !filtres.type.has(b.dataset.serie) && ty.seul !== ""));
    $("#b-region").hidden = !regions;
    if (regions) { // les plus proches d'abord ; « plusieurs » si le choix vient du tableau
      const l = toutes(col("ligue")).sort((a, b) => col("ligue").o(a) - col("ligue").o(b));
      $("#region").innerHTML = `<option value="">toutes (${l.length})</option>` + (filtres.ligue && gardees.length !== 1 ? `<option value="*">${gardees.length || "aucune"}${gardees.length ? " régions" : ""}</option>` : "") + l.map(x => `<option>${esc(x)}</option>`).join("");
      $("#region").value = !filtres.ligue ? "" : gardees.length === 1 ? gardees[0] : "*";
    }
    const lp = pistesUtiles(), tp = lp.length, np = lp.filter(x => !filtres.circuit || !filtres.circuit.has(x)).length;
    $("#b-pistes").textContent = np === tp && !filtres.trace ? `Pistes : toutes (${tp})` : `Pistes : ${np} sur ${tp}`;
    if (q) p.set("q", q);
    try { history.replaceState(null, "", String(p) ? "#" + p : location.pathname + location.search); } catch (e) {}
  }

  // Menu de colonne
  const menu = $("#menu");
  let ouvert = null, ancre = "";
  function fermer(focus) {
    const k = ouvert; ouvert = null; menu.hidden = true;
    if (focus && k) $(ancre).focus();
  }
  function sousCases(p) {
    const l = passe("circuit").filter(x => nom(x.circuit) === p);
    return `<div class="sous" role="group" aria-label="Tracés ${esc(p)}">` + TRACES[p].map(t =>
      `<label><input type="checkbox" value="${esc(t)}" data-piste="${esc(p)}"><span>${esc(t)}</span><small>${l.filter(x => x.trace === t).length}</small></label>`).join("") + "</div>";
  }
  const exclure = (k, v, oui) => {
    const s = filtres[k] || new Set();
    oui ? s.add(v) : s.delete(v);
    if (s.size) filtres[k] = s; else delete filtres[k];
  };
  const exclu = (k, v) => !!filtres[k] && filtres[k].has(v);
  // Menu Pistes : met les cases en accord avec les filtres (case partielle si un tracé manque)
  function cocher() {
    menu.querySelectorAll("input").forEach(i => {
      const p = i.dataset.piste;
      if (p) { i.checked = !exclu("circuit", p) && !exclu("trace", i.value); return; }
      const t = TRACES[i.value] || [], ote = t.filter(x => exclu("trace", x)).length, vu = !exclu("circuit", i.value);
      i.checked = vu && !ote;
      i.indeterminate = vu && ote > 0 && ote < t.length;
    });
  }
  function choisirPiste(i) {
    const p = i.dataset.piste;
    if (!p) { exclure("circuit", i.value, !i.checked); (TRACES[i.value] || []).forEach(t => exclure("trace", t, false)); }
    else {
      if (exclu("circuit", p)) { exclure("circuit", p, false); TRACES[p].forEach(t => exclure("trace", t, true)); } // piste décochée : on ne reprend que ce tracé
      exclure("trace", i.value, !i.checked);
      if (TRACES[p].every(t => exclu("trace", t))) { exclure("circuit", p, true); TRACES[p].forEach(t => exclure("trace", t, false)); }
    }
    cocher();
  }
  function ouvrir(k, sel) {
    ouvert = k; ancre = sel;
    const pistes = sel === "#b-pistes";
    const c = col(k), n = {};
    passe(k).forEach(x => { const v = val(c, x); n[v] = (n[v] || 0) + 1; });
    if (k === "circuit") pistesUtiles().forEach(v => { n[v] = n[v] || 0; });
    if (k === "ligue") delete n[VIDE];
    const loin = {}; if (k === "circuit") base.forEach(x => { loin[nom(x.circuit)] = km[x.circuit]; });
    const vals = Object.keys(n).sort((a, b) => (a === VIDE) - (b === VIDE) || (c.o ? c.o(a) - c.o(b) : 0) || a.localeCompare(b, "fr"));
    const libs = { date: ["Du plus proche au plus loin", "Du plus loin au plus proche"], jour: ["De lundi à dimanche", "De dimanche à lundi"] }[k] || (c.t ? ["Du plus petit au plus grand", "Du plus grand au plus petit"] : ["Trier de A à Z", "Trier de Z à A"]);
    if (pistes) vals.sort((a, b) => loin[a] - loin[b]);
    menu.innerHTML = (pistes ? [] : libs).map((l, i) => `<button type="button" class="tri" data-s="${i ? -1 : 1}" aria-pressed="${tri.k === k && tri.s === (i ? -1 : 1)}">${i ? "↓" : "↑"} ${l}</button>`).join("") +
      (c.sansFiltre ? "" : '<div class="choix"><button type="button" data-tous="1">Tout cocher</button><button type="button" data-tous="0">Tout décocher</button></div><div class="vals">' +
      vals.map(v => `<label><input type="checkbox" value="${esc(v)}" ${!filtres[k] || !filtres[k].has(v) ? "checked" : ""}><span>${esc(v)}${k === "circuit" ? ` <small>${loin[v]} km</small>` : ""}</span><small>${n[v]}</small></label>${k === "circuit" && TRACES[v] ? sousCases(v) : ""}`).join("") + "</div>");
    if (k === "circuit") cocher();
    menu.hidden = false;
    const r = $(sel).getBoundingClientRect(), zone = menu.querySelector(".vals");
    menu.style.left = Math.max(6, Math.min(r.left, innerWidth - 256)) + "px";
    menu.style.top = r.bottom + 2 + "px";
    if (zone) zone.style.maxHeight = Math.max(120, innerHeight - r.bottom - 140) + "px";
    menu.querySelector("button").focus();
  }
  $("#tetes").addEventListener("click", e => {
    const b = e.target.closest("[data-col]");
    if (b) basculer(b.dataset.col, ".c-" + b.dataset.col);
  });
  function basculer(k, sel) { ouvert && ancre === sel ? fermer() : ouvrir(k, sel); }
  $("#b-pistes").addEventListener("click", () => basculer("circuit", "#b-pistes"));
  menu.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.s) { tri = { k: ouvert, s: +b.dataset.s }; rendre(); return fermer(true); }
    if (b.dataset.tous === "1") delete filtres[ouvert]; else filtres[ouvert] = new Set(toutes(col(ouvert)));
    if (ouvert === "circuit") { Object.values(TRACES).forEach(l => l.forEach(t => exclure("trace", t, false))); cocher(); }
    else menu.querySelectorAll("input").forEach(i => { i.checked = b.dataset.tous === "1"; });
    rendre();
  });
  menu.addEventListener("change", e => {
    if (ouvert === "circuit") choisirPiste(e.target); else exclure(ouvert, e.target.value, !e.target.checked);
    rendre();
  });
  document.addEventListener("mousedown", e => { if (ouvert && !menu.contains(e.target) && !e.target.closest("[data-col]")) fermer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && ouvert) fermer(true); });
  $("#f-courses").addEventListener("scroll", () => { if (ouvert) fermer(); });
  addEventListener("resize", () => { if (ouvert) fermer(); });

  // Barre de filtres
  $("#filtres").addEventListener("submit", e => e.preventDefault());
  $(".types").addEventListener("click", e => {
    const t = e.target.dataset.type;
    if (t === undefined) return;
    choisirType(t);
    rendre();
  });
  // Un deuxième appui sur la même valeur revient au groupe entier
  $("#series").addEventListener("click", e => {
    const s = e.target.dataset.serie;
    if (!s) return;
    const ty = typeChoisi();
    choisirType(ty.seul === s ? ty.groupe : s);
    rendre();
  });
  $("#region").addEventListener("change", e => { if (e.target.value !== "*") choisirRegion(e.target.value); rendre(); });
  $("#dist").addEventListener("change", rendre);
  $("#plus").addEventListener("click", () => { $("#plus").setAttribute("aria-expanded", document.body.classList.toggle("plus")); libPlus(); });
  const dire = t => { $("#geo").textContent = t; };
  function partir(p) { demande++; depart = p; $("#ville").value = p.nom; dire(""); mesurer(); rendre(); circuits(); }
  // Villes : service public geo.api.gouv.fr, seul le nom tapé est envoyé
  let villes = [], demande = 0, delai;
  async function chercher(q) {
    const r = await fetch("https://geo.api.gouv.fr/communes?boost=population&limit=6&fields=nom,centre,codeDepartement&nom=" + encodeURIComponent(q));
    if (!r.ok) throw new Error(r.status);
    return (await r.json()).map(v => ({ nom: `${v.nom} (${v.codeDepartement})`, lat: v.centre.coordinates[1], lon: v.centre.coordinates[0] }));
  }
  $("#ville").addEventListener("focus", e => e.target.select());
  $("#ville").addEventListener("input", e => {
    clearTimeout(delai);
    const q = e.target.value.trim(), v = villes.find(x => x.nom === q);
    if (v) return partir(v);
    if (q.length < 2) return;
    const n = ++demande;
    delai = setTimeout(() => chercher(q).then(l => {
      if (n !== demande) return;
      villes = l; $("#villes").innerHTML = l.map(x => `<option value="${esc(x.nom)}">`).join("");
    }).catch(() => {}), 250);
  });
  $("#ville").addEventListener("change", e => {
    const q = e.target.value.trim();
    if (q === depart.nom) return;
    if (!q) return partir(NANTES);
    clearTimeout(delai);
    const n = ++demande;
    chercher(q.replace(/ \(\w+\)$/, "")).then(l => {
      if (n !== demande) return;
      if (l[0]) partir(l.find(x => x.nom === q) || l[0]); else { dire(`Ville introuvable : ${q}`); $("#ville").value = depart.nom; }
    }).catch(() => { if (n === demande) { dire("Recherche de ville indisponible pour l'instant."); $("#ville").value = depart.nom; } });
  });
  $("#moi").addEventListener("click", () => {
    if (!navigator.geolocation) return dire("Ton navigateur ne donne pas la position. Tape une ville.");
    dire("Recherche de ta position…");
    navigator.geolocation.getCurrentPosition(p => {
      if (!$("#dist").value) $("#dist").value = "50";
      partir({ nom: "ma position", lat: p.coords.latitude, lon: p.coords.longitude });
    }, () => dire("Position refusée ou indisponible. Tape une ville."), { timeout: 10000, maximumAge: 600000 });
  });

  $("#q").addEventListener("input", rendre);
  $("#fav").addEventListener("click", () => { seulFav = !seulFav; feuille("courses"); rendre(); });
  $("#actifs").addEventListener("click", e => {
    const k = e.target.dataset.oter;
    if (!k) return;
    if (k === "*") { filtres = {}; seulFav = false; $("#q").value = ""; $("#dist").value = ""; } else if (k === "km") $("#dist").value = ""; else delete filtres[k];
    rendre();
  });
  $("#lignes").addEventListener("click", e => {
    const b = e.target.closest("[data-id]");
    if (!b) return;
    const id = b.dataset.id, f = !favs.has(id);
    f ? favs.add(id) : favs.delete(id);
    sauver();
    if (seulFav) return rendre();
    b.setAttribute("aria-pressed", f); b.textContent = f ? "★" : "☆";
    $("#nb-fav").textContent = favs.size;
  });

  // Export agenda : journées entières, l'heure est dans le titre
  $("#ics").addEventListener("click", () => {
    const t = s => String(s).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
    const plier = l => { // 75 octets max par ligne (RFC 5545)
      const enc = new TextEncoder(); let out = "", n = 0;
      for (const ch of l) { const o = enc.encode(ch).length; if (n + o > 73) { out += "\r\n "; n = 1; } out += ch; n += o; }
      return out;
    };
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Calendrier karting 2027//FR", "CALSCALE:GREGORIAN"];
    visibles.forEach(c => {
      const k = CIRCUITS[c.circuit], fin = midi(finDe(c)); fin.setUTCDate(fin.getUTCDate() + 1);
      L.push("BEGIN:VEVENT", "UID:" + c.id + "@karting-location-2027", "DTSTAMP:" + new Date().toISOString().replace(/[-:]|\.\d+/g, ""),
        "DTSTART;VALUE=DATE:" + c.date.replace(/-/g, ""), "DTEND;VALUE=DATE:" + fin.toISOString().slice(0, 10).replace(/-/g, ""),
        "SUMMARY:" + t(`${c.heure ? c.heure + " " : ""}${c.titre} (${nom(c.circuit)}${c.trace ? ", " + c.trace : ""})`),
        "LOCATION:" + t(k.nom + ", " + k.ville), "DESCRIPTION:" + t([c.ligue, c.kart, c.prix, c.note, c.url].filter(Boolean).join("\n")), "URL:" + c.url, "END:VEVENT");
    });
    L.push("END:VCALENDAR");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([L.map(plier).join("\r\n") + "\r\n"], { type: "text/calendar" }));
    a.download = "karting-2027.ics"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  // Onglets et feuille Circuits
  function feuille(x) {
    fermer();
    document.querySelectorAll("[data-feuille]").forEach(b => b.setAttribute("aria-pressed", b.dataset.feuille === x));
    $("#f-courses").hidden = x !== "courses"; $("#f-circuits").hidden = x !== "circuits";
    $(".etat").hidden = $("#filtres").hidden = x !== "courses";
  }
  $("footer").addEventListener("click", e => { const b = e.target.closest("[data-feuille]"); if (b) feuille(b.dataset.feuille); });
  $("#q").addEventListener("focus", () => feuille("courses"));
  function circuits() {
  $("#circuits").innerHTML = Object.keys(CIRCUITS).sort((a, b) => km[a] - km[b]).map(k => {
    const c = CIRCUITS[k], n = COURSES.filter(x => x.circuit === k).length;
    return `<tr><td class="n">${km[k]} km</td><td><a href="${esc(c.site)}" target="_blank" rel="noopener">${esc(c.nom)}</a></td><td>${esc(c.ville)} (${c.dep})</td><td class="n">${n ? `<button type="button" data-circuit="${k}">${n}</button>` : "0"}</td><td>${esc(c.tel || "")}</td><td class="n">${esc(c.piste || "")}</td><td class="note">${esc(c.attente || c.note || "")}</td></tr>`;
  }).join("");
  }
  circuits();
  $("#circuits").addEventListener("click", e => {
    const k = e.target.dataset.circuit;
    if (!k) return;
    filtres = { circuit: new Set(toutes(col("circuit")).filter(v => v !== nom(k))) }; $("#dist").value = ""; seulFav = false; $("#q").value = ""; feuille("courses"); rendre();
  });
  $("#releve").textContent = `${num(RELEVE)} ${MOIS[mois(RELEVE)]} ${RELEVE.slice(0, 4)}`;
  rendre();
})();
