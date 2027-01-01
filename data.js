/* Calendrier karting 2027, location et compétition : toutes les données du site.
   Pour ajouter une course : une ligne dans le bon bloc, puis `node outils/verifier.js`.
   Dates au format MM-JJ (année 2027). Relevé du 31/12/2026. */
(function (root) {
  var ANNEE = 2027;
  var RELEVE = "2026-12-31";

  // lat, lon : position de la piste (OpenStreetMap), sert au filtre de distance.
  var LKN = "https://www.lknormandie.org/"; // Ligue de Normandie : calendrier 2027 en page d'accueil
  var CIRCUITS = {
    jovikart:  { nom: "JoviKart", ville: "Le Bignon", dep: "44", lat: 47.1234, lon: -1.4972, site: "https://www.jovikart.com/event/", tel: "02 40 26 19 19", piste: "900 m" },
    citykart:  { nom: "City Kart", ville: "Sautron", dep: "44", lat: 47.2641, lon: -1.7017, site: "https://www.city-kart.fr/evenements-nantes/city-kart-race/", tel: "02 85 52 20 40", piste: "700 m", note: "Les 4H30 de City Kart sont annoncées pour 2027, sans date pour l'instant." },
    ancenis:   { nom: "Plein Gaz Karting", ville: "Ancenis", dep: "44", lat: 47.3957, lon: -1.186, site: "https://www.pleingazkarting44.fr/evenements", tel: "02 40 96 29 26", piste: "1 170 m", note: "Courses clubs Roger Gaillard Trophy : dates 2027 pas encore publiées par l'ASK Ancenis. En 2026 : février et octobre." },
    solokart:  { nom: "Solokart", ville: "Plessé", dep: "44", lat: 47.5248, lon: -1.8393, site: "https://www.solokart.com/calendrier-animations-evenements/", piste: "1 350 m" },
    rkj:       { nom: "Racing Kart Jade", ville: "Saint-Michel-Chef-Chef", dep: "44", lat: 47.1689, lon: -2.1448, site: "https://rkj.fr/calendrier-des-evenements/", tel: "02 40 82 11 12", piste: "1 000 m" },
    challans:  { nom: "Karting de Challans", ville: "Challans", dep: "85", lat: 46.8507, lon: -1.8486, site: "https://www.karting-challans.fr/index.php/challenge-trophee/trophee-course-endurance", tel: "02 51 93 33 44", note: "Une seule date 2027 publiée. Les 300 Tours (octobre) et le Téléthon (décembre) ont eu lieu en 2026." },
    cholet:    { nom: "MK Racing", ville: "Cholet", dep: "49", lat: 47.0578, lon: -0.9789, site: "https://www.kartingcholet.fr/catalogue/evenements/", tel: "06 88 88 98 46", piste: "816 m" },
    argenton:  { nom: "Val d'Argenton", ville: "Argentonnay", dep: "79", lat: 46.9848, lon: -0.4446, site: "https://pks-loisirs.fr/courses-stages/", tel: "05 49 80 28 11", piste: "1 280 m" },
    laval:     { nom: "Circuit Beausoleil", ville: "Laval", dep: "53", lat: 48.0363, lon: -0.7429, site: "https://www.karting-laval.fr/courses-ffsa/", tel: "02 43 49 15 95", piste: "1 224 m" },
    lemans:    { nom: "Karting des 24 Heures", ville: "Le Mans", dep: "72", lat: 47.9394, lon: 0.2121, site: "https://www.lemans-karting.com/karting/open-kart/", tel: "02 43 40 80 01" },
    loudun:    { nom: "Karting de Loudun", ville: "Bournand (Loudun)", dep: "86", lat: 47.0648, lon: 0.0716, site: "https://www.loudun-karting.com/challenges/", tel: "05 49 98 75 12", piste: "1 150 m" },
    mer:       { nom: "Cap Karting", ville: "Mer", dep: "41", lat: 47.7287, lon: 1.4891, site: "https://www.capkarting.com/evenements", tel: "02 54 81 39 02", piste: "1 500 m" },
    alliot:    { nom: "Circuit Philippe Alliot", ville: "Belleville-sur-Vie", dep: "85", lat: 46.7735, lon: -1.4296, site: "https://karting-philippealliot.com/", tel: "02 51 41 05 05", piste: "916 m", attente: "Pas de date 2027 publiée. En 2026 : endurances d'Halloween et de Noël, annoncées sur Facebook." },
    mecamax:   { nom: "Mecamax", ville: "L'Île-d'Olonne (Les Sables)", dep: "85", lat: 46.5769, lon: -1.7745, site: "https://mecamax.com/evenement/", tel: "02 51 33 11 82", attente: "Pas de date 2027 publiée. En 2026 : course de Noël le 18 décembre." },
    loheac:    { nom: "Actarus Karting", ville: "Lohéac", dep: "35", lat: 47.867, lon: -1.897, site: "https://www.facebook.com/kartingLoheacActarus", tel: "02 99 34 13 13", piste: "1 250 m", note: "Pas de date de location 2027 publiée. En 2026 : Sprint Cup en mai, GP d'Halloween, 5 h de Noël début décembre." },
    salbris:   { nom: "Sologne Karting", ville: "Salbris", dep: "41", lat: 47.3602, lon: 2.0498, site: "https://ns-karting.3mkevents.com/fr/calendar.html", tel: "02 54 97 28 40", piste: "1 500 m", note: "Compétition seulement : les courses de location n'ont pas été relevées." },
    angerville: { nom: "Circuit Anthoine Hubert", ville: "Angerville", dep: "91", lat: 48.2904, lon: 2.0057, site: "https://www.askangerville.fr/", note: "Compétition seulement : les courses de location n'ont pas été relevées." },
    leparc: { nom: "Circuit du Parc", ville: "Le Parc", dep: "50", lat: 48.7643, lon: -1.2846, site: LKN, piste: "900 m", note: "Compétition seulement : les courses de location n'ont pas été relevées." },
    mortain: { nom: "Circuit du Mortainais", ville: "Le Neufbourg (Mortain)", dep: "50", lat: 48.6682, lon: -0.942, site: LKN, piste: "770 m", note: "Compétition seulement : les courses de location n'ont pas été relevées." },
    aunay: { nom: "Circuit d'Aunay-les-Bois", ville: "Aunay-les-Bois", dep: "61", lat: 48.5525, lon: 0.2745, site: LKN, note: "Compétition seulement : les courses de location n'ont pas été relevées." },
    cabourg: { nom: "Circuit de Cabourg", ville: "Cabourg", dep: "14", lat: 49.2767, lon: -0.1372, site: LKN, note: "Compétition seulement : les courses de location n'ont pas été relevées." },
    lessay: { nom: "Circuit de la Manche", ville: "Lessay", dep: "50", lat: 49.2043, lon: -1.511, site: LKN, piste: "1 005 m", note: "Compétition seulement : les courses de location n'ont pas été relevées." },
    anneville: { nom: "Circuit Lucien Lebret", ville: "Anneville-Ambourville", dep: "76", lat: 49.448, lon: 0.9055, site: LKN, note: "Compétition seulement : les courses de location n'ont pas été relevées." }
  };

  // Circuits des championnats de ligue : clé | nom | nom court (affiché) | commune | département | lat | lon
  var MK = "https://media-kart.com/calendriers-2027-organisateurs/"; // calendriers 2027 de toutes les ligues
  ["kartland|Kartland|Kartland|Moissy-Cramayel|77|48.6108|2.5816",
   "lahague|Circuit de la Hague|La Hague|La Hague|50|49.6633|-1.8138",
   "ostricourt|Racing Kart JPR|Ostricourt|Ostricourt|59|50.4684|3.0308",
   "abbeville|Abbeville Somme Karting|Abbeville|Abbeville|80|50.1357|1.8398",
   "arvillers|Karting Haute Picardie|Arvillers|Arvillers|80|49.7530|2.6541",
   "mariembourg|Karting des Fagnes|Mariembourg|Mariembourg|Belgique|50.0934|4.5003",
   "stamand|Circuit de Saint-Amand|Saint-Amand|Colombiers (Saint-Amand-Montrond)|18|46.6924|2.5436",
   "stbenoit|Karting 45|Saint-Benoît|Saint-Benoît-sur-Loire|45|47.8208|2.3305",
   "soucy|Sens Espace Karting|Soucy|Soucy (Sens)|89|48.2629|3.3138",
   "mirecourt|Circuit de Mirecourt|Mirecourt|Juvaincourt (Mirecourt)|88|48.3188|6.0796",
   "septfontaine|Circuit de l'Enclos|Septfontaines|Septfontaines|25|46.9604|6.1874",
   "pusey|Circuit de la Vallée|Pusey|Pusey (Vesoul)|70|47.6569|6.1042",
   "bouzonville|Circuit urbain de Bouzonville|Bouzonville|Bouzonville|57|49.2970|6.5399",
   "bugey|Circuit du Bugey|Château-Gaillard|Château-Gaillard|01|45.9888|5.3241",
   "lyon|Circuit de Lyon|Lyon|Saint-Laurent-de-Mure|69|45.6839|5.0755",
   "lavilledieu|Karting de Lavilledieu|Lavilledieu|Lavilledieu|07|44.5855|4.4481",
   "valence|Karting de la Roche-de-Glun|Valence|La Roche-de-Glun|26|44.9859|4.8554",
   "marcillat|Circuit de Lavaud|Marcillat|Marcillat-en-Combraille|03|46.1727|2.5994",
   "varennes|Circuit Jean Brun|Varennes|Varennes-sur-Allier|03|46.3222|3.3597",
   "pers|Circuit du Lissartel|Pers|Le Rouget-Pers|15|44.9062|2.2341",
   "villars|Circuit de Montravel|Villars|Villars|42|45.4799|4.3446",
   "bicetre|Circuit de Bicêtre|Bicêtre|Savigneux|42|45.6169|4.0770",
   "leluc|Circuit du Luc|Le Luc|Le Luc|83|43.3492|6.3392",
   "brignoles|Karting de Brignoles|Brignoles|Brignoles|83|43.4047|6.0116",
   "carpentras|Karting de Carpentras|Carpentras|Carpentras|84|44.0376|5.0642",
   "ganges|Circuit de Ganges|Ganges|Brissac (Ganges)|34|43.9081|3.7004",
   "ales|Circuit d'Alès|Alès|Saint-Martin-de-Valgalgues (Alès)|30|44.1506|4.0711",
   "aiguesvives|Circuit d'Aigues-Vives|Aigues-Vives|Aigues-Vives|09|43.0057|1.8807",
   "belmont|Circuit de Belmont|Belmont-sur-Rance|Belmont-sur-Rance|12|43.8256|2.7454",
   "muret|Circuit de Muret|Muret|Muret|31|43.4541|1.2802",
   "layrac|LF Karting|Layrac|Layrac|47|44.1071|0.6532",
   "teyjat|Circuit du Périgord|Teyjat|Teyjat|24|45.5809|0.5837",
   "lescar|Circuit Berderry|Lescar|Lescar|64|43.3549|-0.4414",
   "stgenis|Circuit de Saint-Genis|Saint-Genis|Saint-Genis-de-Saintonge|17|45.4884|-0.5595"
  ].forEach(function (l) {
    var p = l.split("|");
    CIRCUITS[p[0]] = { nom: p[1], court: p[2], ville: p[3], dep: p[4], lat: +p[5], lon: +p[6], site: MK, note: "Compétition seulement : les courses de location n'ont pas été relevées." };
  });

  var courses = [];
  // dates : "MM-JJ", ou tableau. Un élément peut être un objet { d:"MM-JJ", ...surcharges }.
  function add(circuit, base, dates) {
    dates.forEach(function (x, i) {
      var o = typeof x === "string" ? { d: x } : x;
      var c = Object.assign({ circuit: circuit, public: "adulte", url: CIRCUITS[circuit].site }, base, o);
      c.date = ANNEE + "-" + c.d;
      if (c.f) c.fin = ANNEE + "-" + c.f;
      c.titre = c.titre.replace("{n}", i + 1);
      if (c.url.indexOf("{date}") >= 0) c.url = c.url.replace("{date}", c.date);
      delete c.d; delete c.f;
      courses.push(c);
    });
  }

  /* ---------------- LE MANS (tracé : CIK, Prost A, Prost B, Indy) ---------------- */
  var W = "https://my.weezevent.com/";
  // Tarifs 2027 : règlements du circuit (réservation anticipée, puis plein tarif).
  function tarif(tot, plein, unite, delai, suite) {
    return { prix: tot + " à " + plein + " € / " + unite, note: tot + " € " + delai + ", " + plein + " € ensuite." + (suite || "") };
  }
  var EQ = "jusqu'à 2 semaines avant", SP = "jusqu'à 1 semaine avant", DEG = " Dégressif dès 2 karts.";
  var LM = {
    "2-270": tarif("196", "204", "équipe", EQ, DEG), "3-270": tarif("293", "303", "équipe", EQ, DEG), "3-390": tarif("355", "366", "équipe", EQ, DEG),
    "4-270": tarif("383", "397", "équipe", EQ, DEG), "4-390": tarif("473", "489", "équipe", EQ, DEG),
    "6-270": tarif("578", "599", "équipe", EQ, DEG), "6-390": tarif("710", "735", "équipe", EQ, DEG),
    sprint: tarif("79", "84", "pilote", SP), finale: tarif("89", "95", "pilote", SP),
    s390: tarif("125", "135", "pilote", SP), rotax: tarif("150", "158", "pilote", SP)
  };
  function lmp(cle, base) { var t = Object.assign({}, LM[cle], base); if (base.note) t.note = base.note + " " + LM[cle].note; return t; }
  function lm(base, lignes) {
    add("lemans", base, lignes.map(function (l) {
      var p = l.split("|"); // MM-JJ | tracé | heure | slug weezevent
      var o = { d: p[0], trace: p[1], url: W + p[3] };
      if (p[2]) o.heure = p[2];
      return o;
    }));
  }
  [["Kid", "sprint-kid", "jeunes", "", false], ["Junior", "sprint-junior", "jeunes", "", true], ["Senior", "sprint-senior", "adulte", "-1", true]].forEach(function (c) {
    var L = [
      "01-24|Indy||" + c[1] + "-dimanche-24-janvier-2027-indy-kart",
      "03-06|Prost B||" + c[1] + "-samedi-06-mars-2027-prost-b",
      "04-04|Prost B||" + c[1] + "-dimanche-04-avril-2027-prost-b",
      "05-23|Indy||" + c[1] + "-dimanche-23-mai-2027-indy-kart",
      "08-28|Indy||" + c[1] + "-samedi-28-aout-2027-indy-kart",
      "09-25|Prost B||" + c[1] + "-samedi-25-septembre-2027-prost-b",
      "10-23|Prost B||" + c[1] + "-samedi-23-octobre-2027-prost-b"];
    if (c[4]) L.push("07-11|Prost B||" + c[1] + "-dimanche-11-juillet-2027-prost-b" + c[3]);
    lm(lmp("sprint", { titre: "Sprint " + c[0], type: "sprint", public: c[2] }), L);
    lm(lmp("finale", { titre: "Super finale Sprint " + c[0], type: "sprint", public: c[2] }), ["11-27|Prost B||super-finale-" + c[1] + "-samedi-27-novembre-2027-prost-b"]);
  });
  lm(lmp("2-270", { titre: "2H Open Kart", type: "endurance", h: 2, kart: "270cc", note: "Le site la classe aussi en « session junior »." }), ["01-17|Prost B|10h|2h-open-kart-270cc-dimanche-17-janvier-2027-1"]);
  lm(lmp("3-270", { titre: "3H Open Kart", type: "endurance", h: 3, kart: "270cc" }), ["02-07|Prost B|10h|3h-open-kart-270cc-dimanche-7-fevrier-2027"]);
  lm(lmp("3-390", { titre: "3H Open Kart", type: "endurance", h: 3, kart: "390cc" }), [
    "01-24|CIK|9h30|3h-open-kart-390cc-dimanche-24-janvier-2027",
    "02-14|Prost A|9h30|3h-open-kart-390cc-dimanche-14-fevrier-2027"]);
  lm(lmp("4-270", { titre: "4H Open Kart", type: "endurance", h: 4, kart: "270cc" }), [
    "11-20|Prost B||4h-open-kart-270cc-samedi-20-novembre-2027",
    "12-11|Prost B|10h|4h-open-kart-270cc-samedi-11-decembre-2027"]);
  lm(lmp("4-390", { titre: "4H Open Kart", type: "endurance", h: 4, kart: "390cc" }), [
    "06-26|CIK|17h|4h-open-kart-390cc-samedi-26-juin-2027-1",
    "08-28|CIK|17h|4h-open-kart-390cc-samedi-28-aout-2027",
    "12-05|CIK|9h30|4h-open-kart-390cc-dimanche-05-decembre-2027"]);
  lm(lmp("6-270", { titre: "6H Open Kart", type: "endurance", h: 6, kart: "270cc" }), [
    "03-14|Prost B|9h|6h-open-kart-270cc-dimanche-14-mars-2027",
    "04-03|Prost B|9h|6h-open-kart-270cc-samedi-03-avril-2027",
    "07-17|Prost B|17h|6h-open-kart-270cc-samedi-10-juillet-2027", // le lien dit 10 juillet, la page 17 juillet : c'est le 17
    "09-04|Prost B|13h30|6h-open-kart-270cc-samedi-04-septembre-2027",
    "10-24|Prost B|9h|6h-open-kart-270cc-dimanche-24-octobre-2027"]);
  lm(lmp("6-390", { titre: "6H Open Kart", type: "endurance", h: 6, kart: "390cc" }), [
    "03-21|Prost A|9h|6h-open-kart-390cc-dimanche-21-mars-2027",
    "04-18|Prost A|9h|6h-open-kart-390cc-dimanche-18-avril-2027",
    "05-01|Prost A|13h30|6h-open-kart-390cc-samedi-1er-mai-2027",
    "09-19|Prost A|9h|6h-open-kart-390cc-dimanche-19-septembre-2027",
    "10-10|Prost A|9h|6h-open-kart-390cc-dimanche-10-octobre-2027",
    "11-07|CIK|9h|6h-open-kart-390cc-dimanche-07-novembre-2027"]);
  add("lemans", { titre: "24H Open Kart", type: "endurance", h: 24, kart: "270cc" }, [
    { d: "08-20", f: "08-22", trace: "Prost B", url: W + "24h-open-kart-270cc-21-et-22-aout-2027-prost-b", prix: "2 621 à 2 752 € / équipe", note: "Course les 21 et 22 août. 2 621 € avant le 31 mai, 2 752 € ensuite. Dégressif dès 2 karts." }]);
  add("lemans", { titre: "24H Open Kart", type: "endurance", h: 24, kart: "390cc" }, [
    { d: "05-21", f: "05-23", trace: "Prost A", url: W + "24h-open-kart-390cc-21-au-23-mai-2027-prost-a", prix: "3 480 à 3 654 € / équipe", note: "3 480 € avant le 31 mars, 3 654 € ensuite. Catégorie Sport : 150 € de plus. Dégressif dès 2 karts." },
    { d: "09-24", f: "09-26", trace: "CIK", url: W + "24h-open-kart-390cc-24-au-26-septembre-2027-cik", prix: "3 699 à 3 884 € / équipe", note: "3 699 € avant le 30 juin, 3 884 € ensuite. Catégorie Sport : 150 € de plus. Dégressif dès 2 karts." }]);
  lm(lmp("rotax", { titre: "Sprint Rotax J125", type: "sprint", kart: "Rotax 125" }), [
    "03-27|Prost A|9h|sprint-rotax-j125-samedi-27-mars-2027-prost",
    "04-24|Prost A||sprint-rotax-j125-samedi-24-avril-2027-prost-a",
    "06-25|CIK||sprint-rotax-j125-vendredi-25-juin-2027-cik",
    "07-18|CIK||sprint-rotax-j125-dimanche-18-juillet-2027-cik",
    "12-12|CIK||sprint-rotax-j125-dimanche-12-decembre-2027-cik"]);
  add("lemans", lmp("rotax", { titre: "Sprint Rotax J125", type: "sprint", kart: "Rotax 125" }), [
    { d: "10-30", heure: "9h", trace: "À confirmer", verif: true, url: W + "sprint-rotax-j125-samedi-30-octobre-2027-cik", note: "Tracé à vérifier : le calendrier indique Prost, la billetterie CIK." }]);
  lm(lmp("s390", { titre: "Sprint 390", type: "sprint", kart: "390cc" }), [
    "01-31|Prost A|9h30|sprint-390cc-dimanche-31-janvier-2027-prost",
    "02-20|Prost A|9h30|sprint-390cc-samedi-20-fevrier-2027-prost",
    "07-18|CIK||sprint-390cc-dimanche-18-juillet-2027-cik",
    "08-29|Prost A||sprint-390cc-dimanche-29-aout-2027-prost-a",
    "11-21|Prost A|9h|sprint-390cc-dimanche-21-novembre-2027-prost-a"]);
  add("lemans", lmp("s390", { titre: "Sprint 390", type: "sprint", kart: "390cc" }), [
    { d: "12-12", heure: "9h", trace: "À confirmer", verif: true, url: W + "sprint-390cc-dimanche-12-decembre-2027-prost-a", note: "Tracé à vérifier : le calendrier indique CIK, la billetterie Prost A." }]);

  /* ---------------- LAVAL ---------------- */
  add("laval", { titre: "Course Sprint", type: "sprint", kart: "390cc", heure: "9h30", prix: "75 € / pilote" },
    ["01-30", "02-27", "03-27", "04-24", "07-17", "08-14", "09-11", "10-09", "11-06", "12-04"]);
  add("laval", { titre: "Endurance", type: "endurance", kart: "390cc" }, [
    { d: "03-07", titre: "7 Heures de Beausoleil", h: 7, prix: "680 € / équipe" },
    { d: "06-26", f: "06-27", titre: "25 Heures de Beausoleil", h: 25, prix: "2 600 € / équipe" },
    { d: "10-02", titre: "13 Heures de Beausoleil", h: 13, prix: "1 250 € / équipe" },
    { d: "11-20", titre: "7 Heures de Beausoleil", h: 7, prix: "680 € / équipe" },
    { d: "12-18", titre: "4 Heures de Noël (semi-nocturne)", h: 4, prix: "450 € / équipe" }]);

  /* ---------------- JOVIKART ---------------- */
  var J = "https://www.jovikart.com/nos-evenements/", P = "https://www.jovikart.com/produit/";
  add("jovikart", { titre: "270 Cup, manche {n}", type: "sprint", kart: "270cc", prix: "49 € / pilote", url: J + "270_cup", note: "Dès 12 ans, sans inscription préalable." },
    ["01-17", "02-21", "03-21", "04-18", "05-16", "06-20", "07-18", "08-15", "09-19", "10-17", "11-21", { d: "12-12", titre: "270 Cup, finale" }]);
  add("jovikart", { titre: "Jovikart Cup, manche {n}", type: "sprint", kart: "390cc", heure: "9h30", prix: "69 € / pilote", url: J + "jovikart_cup" },
    ["01-24", "02-28", "03-28", "04-25", "05-23", "06-27", "07-25", "08-22", "09-26", "10-24", "11-28", { d: "12-19", titre: "Jovikart Cup, finale" }]);
  add("jovikart", { titre: "Trophée Master 35+, manche {n}", type: "sprint", prix: "279 € les 4 manches", url: P + "trophee-master-35/", note: "Championnat réservé aux 35 ans et plus." },
    ["04-11", "06-13", "09-19", { d: "11-21", titre: "Trophée Master 35+, finale" }]);
  add("jovikart", { titre: "Endurance", type: "endurance" }, [
    { d: "03-13", titre: "Endurance 6H", h: 6, prix: "685 € / équipe", url: P + "endurance-de-6h-samedi-13-mars-2027/" },
    { d: "05-19", titre: "Endurance 3H inter-entreprises", h: 3, public: "entreprises", prix: "440,80 € / équipe", url: P + "endurance-3h-inter-entreprises-2027/" },
    { d: "06-26", titre: "Endurance 3H", h: 3, prix: "380 € / équipe", url: P + "endurance-de-3h-samedi-26-juin-2027/" },
    { d: "07-07", titre: "Endurance 2H inter-entreprises", h: 2, public: "entreprises", prix: "282 € / équipe", url: P + "endurance-de-2h-inter-entreprises-2027/" },
    { d: "10-06", titre: "Endurance 2H inter-entreprises", h: 2, public: "entreprises", prix: "282 € / équipe", url: P + "endurance-de-2h-inter-entreprises-2027/" },
    { d: "10-16", titre: "Endurance 3H nocturne", h: 3, prix: "380 € / équipe", url: P + "endurance-3h-octobre-2027/" }]);

  /* ---------------- COUPE LOISIRS KART 44 (4 circuits) ---------------- */
  var CLK = { type: "sprint", kart: "270cc", prix: "259 € les 4 manches", url: "https://rkj.fr/evenement/coupe-loisirs-kart-44-2027/", note: "Championnat sur 4 circuits, dès 13 ans, 36 pilotes maximum." };
  [["jovikart", "01-31", "9h30"], ["solokart", "02-07", "9h30"], ["citykart", "03-05", "19h"], ["rkj", "04-09", "19h"]].forEach(function (m, i) {
    add(m[0], Object.assign({ titre: "Coupe Loisirs Kart 44, manche " + (i + 1) }, CLK), [{ d: m[1], heure: m[2] }]);
  });

  /* ---------------- SOLOKART ---------------- */
  var S = "https://www.solokart.com/event/";
  add("solokart", { titre: "Open Cup Kart Vitesse", type: "sprint", kart: "390cc", heure: "9h30", prix: "78 € / pilote", url: S + "challenge-open-cup-kart-vitesse-{date}/" },
    ["01-24", "02-21", "05-02", "06-13", { d: "07-24", heure: "19h" }, { d: "08-21", heure: "19h" }, { d: "09-18", heure: "18h30" }, "10-30", "11-21", "12-11"]);
  add("solokart", { titre: "Open Cup Kart Racing", type: "sprint", kart: "Rotax 125", heure: "9h30", prix: "159 € / pilote", url: S + "challenge-open-cup-kart-racing-{date}/" },
    ["02-14", "03-07", { d: "05-08", heure: "18h30" }, { d: "07-17", heure: "19h" },
     { d: "08-07", heure: "19h", verif: true, note: "Date à vérifier : le classement SWS annonce des manches Racing les 21/08 et 18/09 à la place." }, "11-07", "12-05"]);
  add("solokart", { titre: "Endurance", type: "endurance", kart: "390cc" }, [
    { d: "02-13", titre: "Jubilé Bruno Corbillé, 4H", h: 4, heure: "13h30", prix: "560 € / équipe", url: S + "jubile-bruno-corbille-{date}/", note: "Repas et soirée, don à deux associations.", kart: undefined },
    { d: "02-27", titre: "Endurance 4H", h: 4, heure: "12h", prix: "480 € / équipe", url: S + "endurance-4h-kart-vitesse-{date}/" },
    { d: "03-27", titre: "Endurance 6H", h: 6, heure: "9h", prix: "670 € / équipe", url: S + "endurance-6h-kart-vitesse-{date}/" },
    { d: "05-22", f: "05-23", titre: "Endurance 24H", h: 24, heure: "8h30", prix: "2 850 € / équipe", url: S + "endurance-24h-kart-vitesse-{date}/" },
    { d: "06-26", titre: "Endurance 6H", h: 6, heure: "9h", prix: "670 € / équipe", url: S + "endurance-6h-kart-vitesse-{date}/" },
    { d: "08-01", titre: "Endurance 2H Kart Racing", h: 2, kart: "Rotax 125", heure: "9h", prix: "584 € / équipe", url: S + "endurance-2h-rotax-kart-racing-{date}/" },
    { d: "10-02", titre: "500 Miles (environ 12 h)", h: 12, heure: "8h", prix: "1 380 € / équipe", url: S + "endurance-500-miles-kart-vitesse-{date}/" },
    { d: "10-14", titre: "Kart Cup Entreprises, 3H", h: 3, public: "entreprises", heure: "18h30", prix: "404 € / équipe", url: S + "endurance-kart-cup-entreprises-{date}/" },
    { d: "11-13", titre: "Endurance 6H", h: 6, heure: "9h", prix: "670 € / équipe", url: S + "endurance-6h-kart-vitesse-{date}/" },
    { d: "12-18", titre: "Endurance 4H", h: 4, heure: "12h", prix: "480 € / équipe", verif: true, note: "Durée à vérifier : 4H sur le site de Solokart, 6H sur SWS.", url: S + "endurance-4h-kart-vitesse-{date}/" }]);
  add("solokart", { titre: "Mission FRKC", type: "sprint" }, [
    { d: "04-04", url: S + "mission-frkc-solokart-{date}/", note: "Qualificative du French Rental Kart Championship." },
    { d: "09-25", titre: "Championnat de France Loisir FFSA", verif: true, url: "https://www.ffsakarting.org/calendrier", note: "Au calendrier FFSA. Karts et conditions d'inscription à vérifier." },
    { d: "02-28", titre: "Victory Lane Team Kart", kart: "270cc", verif: true, url: "https://www.sodiwseries.com/fr-fr/tracks/solokart-80.html", note: "Annoncée sur SWS uniquement, peut-être réservée à une équipe." }]);

  /* ---------------- CHOLET ---------------- */
  var K = "https://www.kartingcholet.fr/";
  add("cholet", { titre: "Endurance 2H", type: "endurance", h: 2, kart: "270cc", heure: "10h", prix: "150 € / équipe", url: K + "endurance-en-relais-par-equipe-a-partir-de-14-ans-4119" },
    ["01-24", "02-20", "03-20", "04-24", "05-22", "06-26", "07-24", "08-21", "09-18", "10-09", "11-20", "12-11"]);
  add("cholet", { titre: "Sprint adulte", type: "sprint", kart: "270cc", heure: "9h15", prix: "55 € / pilote", url: K + "course-sprint-adulte-a-partir-de-14-ans-3373" },
    ["02-14", "03-21", "04-18", "05-23", "06-20", "07-18", "08-22", "09-19", "10-10", "11-21"]);
  add("cholet", { titre: "Sprint Kid et Junior", type: "sprint", public: "jeunes", heure: "10h", prix: "45 à 50 € / pilote", url: K + "sprint-junior-7-a-13-ans-3946" },
    ["03-07", "05-09", "07-04", "09-12", "11-07"]);
  add("cholet", { titre: "Course des 100 kg", type: "sprint", prix: "59 € repas inclus", url: K + "course-des-100kg-3973", note: "Pilotes dès 70 kg équipés, lestés jusqu'à 100 kg." }, ["04-04", "09-05"]);
  add("cholet", { titre: "Initiatives Cup", type: "sprint", prix: "80 € / pilote", url: K + "initiatives-cup-4388", note: "Détection : 2 places à gagner dans le team MK Racing." }, ["02-06"]);
  add("cholet", { titre: "Family Kart Challenge", type: "sprint", public: "famille", heure: "15h", prix: "59 à 65 € / duo", url: K + "family-kart-challenge-4493", note: "Duo enfant ou ado avec un adulte." }, ["06-13", "10-24"]);

  /* ---------------- RACING KART JADE ---------------- */
  var R = "https://rkj.fr/evenement/", RP = "https://rkj.fr/produit/course-";
  var RE = RP + "dendurance-", RA = RP + "individuelle-adulte-sur-1000m-le-", RJ = RP + "individuelle-junior-";
  add("rkj", { titre: "Endurance 2H", type: "endurance", h: 2, kart: "270cc", heure: "9h", prix: "190 € / équipe" }, [
    { d: "02-21", url: RE + "2h00-le-dimanche-21-fevrier/" },
    { d: "04-04", url: RE + "2h00-le-dimanche-4-avril-2027-a-09h00/" },
    { d: "06-05", titre: "Endurance 4H nocturne", h: 4, heure: "18h", prix: "390 € / équipe", url: RE + "4h00-le-samedi-5-juin-2027-a-18h00/" },
    { d: "09-11", titre: "Endurance 4H nocturne", h: 4, heure: "18h", prix: "390 € / équipe", url: RE + "4h00-le-samedi-11-septembre-2027-a-18h00/" },
    { d: "11-28", heure: "10h", url: RE + "2h00-le-dimanche-28-novembre-2027-a-09h00/" }]);
  add("rkj", { titre: "Jade Cup, sprint adulte {n}", type: "sprint", kart: "270cc", heure: "10h", prix: "65 € / pilote", note: "Inscriptions dès 9h." }, [
    { d: "02-13", url: RA + "dimanche-13-fevrier/" },
    { d: "03-14", url: RA + "samedi-14-mars-2027-a-9h00/" },
    { d: "05-16", url: RA + "dimanche-16-mai-2027-a-9h00/" },
    { d: "07-04", url: RA + "dimanche-4-juillet-2027-a-9h00/" },
    { d: "08-22", url: RA + "dimanche-22-aout-2027-a-9h00/" },
    { d: "10-10", url: RA + "dimanche-10-octobre-2027-a-9h00/" }]);
  add("rkj", { titre: "Sprint Junior", type: "sprint", public: "jeunes", heure: "10h", prix: "47 € / pilote" }, [
    { d: "03-21", url: RJ + "dimanche-21-mars-2027/" },
    { d: "04-25", url: RJ + "piste-de-700-metres-dimanche-2-avril-2027-a-10h00/" },
    { d: "06-27", url: RJ + "piste-de-700-metres-dimanche-27-juin-2027-a-10h00/" },
    { d: "08-29", url: RJ + "piste-de-700-metres-dimanche-29-aout-2027-a-10h00/" },
    { d: "10-24", url: RJ + "piste-de-700-metres-dimanche-24-octobre-2027-a-10h00/" },
    { d: "12-19", url: RJ + "piste-de-700-metres-dimanche-19-decembre-2027-a-10h00/" }]);
  add("rkj", { titre: "Challenge garages et artisans", type: "sprint", public: "entreprises", verif: true, url: R + "le-calendrier-des-evenements-2027-karting-est-sortie/", note: "Vue sur l'affiche 2027, format non précisé." }, ["03-11"]);

  /* ---------------- CITY KART ---------------- */
  add("citykart", { titre: "City Kart Race, manche {n}", type: "sprint", kart: "270cc", heure: "9h", prix: "59 € / pilote", note: "Dès 16 ans. Pack 6 manches à 299 €." },
    ["02-06", "03-20", "05-09", "07-04", "09-12", { d: "11-05", heure: "19h30" }]);

  /* ---------------- PLEIN GAZ KARTING (ANCENIS) ---------------- */
  add("ancenis", { titre: "Sprint Cup {n}", type: "sprint", kart: "270cc", heure: "9h30", prix: "65 € / pilote" },
    ["03-14", "04-11", "05-09", { d: "06-13", note: "Race Day, manche interpistes. Endurance 2H l'après-midi." }, "07-04", "09-12", { d: "10-17", note: "Race Day. Endurance 2H l'après-midi." }, "11-14"]);
  add("ancenis", { titre: "Race Day, endurance 2H", type: "endurance", h: 2, kart: "270cc", heure: "après-midi", note: "Repas offert si inscrit à la journée complète." }, ["06-13", "10-17"]);

  /* ---------------- CHALLANS ---------------- */
  add("challans", { titre: "Kartiflette, 4H", type: "endurance", h: 4, kart: "270cc", heure: "8h30", prix: "420 € / équipe", note: "Tartiflette comprise, 17 équipes maximum." }, ["01-31"]);

  /* ---------------- BILLETTERIES APEX ---------------- */
  // MM-JJ | id de la fiche de réservation Apex | heure (si différente de la base)
  function apex(circuit, centre, base, lignes) {
    add(circuit, base, lignes.map(function (l) {
      var p = l.split("|"), o = { d: p[0], url: "https://www.apex-timing.com/gokarts/event_booking.php?center=" + centre + "&id=" + p[1] };
      if (p[2]) o.heure = p[2];
      return o;
    }));
  }

  /* ---------------- VAL D'ARGENTON (PKS LOISIRS) ---------------- */
  function pks(base, lignes) { apex("argenton", 266, base, lignes); }
  var SR = { titre: "Small Race", type: "sprint", kart: "270cc", heure: "8h30", prix: "70 € / pilote", note: "Dès 14 ans, 40 min de roulage." };
  pks(Object.assign({}, SR, { titre: "Small Race inter-pistes", prix: "69 € / pilote" }), ["02-07|3963"]);
  pks(SR, ["03-07|3964", "04-04|3965", "09-05|3966", "11-14|3967"]);
  pks({ titre: "Rotax Race", type: "sprint", kart: "Rotax 125", heure: "8h30", prix: "150 € / pilote", note: "40 min de roulage." },
    ["02-14|3968", "03-14|3969", "04-18|3970", "09-26|3971", "11-07|3972"]);
  var ER = { type: "endurance", kart: "270cc", heure: "8h" };
  pks(Object.assign({ titre: "Endu-Race 4H", h: 4, prix: "380 € / équipe" }, ER), ["02-21|3973"]);
  pks(Object.assign({ titre: "Endu-Race 7H", h: 7, prix: "660 € / équipe" }, ER), ["03-21|3974", "11-28|3977"]);
  pks(Object.assign({ titre: "Endu-Race 10H", h: 10, prix: "950 € / équipe", note: "Deux courses de 5H." }, ER), ["05-29|3975", "10-30|3976"]);

  /* ---------------- CAP KARTING (MER) ---------------- */
  function mer(base, lignes) { apex("mer", 2, base, lignes); }
  var ME = { type: "endurance", kart: "390cc", heure: "8h30", note: "Dès 15 ans, 2 à 4 pilotes." };
  mer(Object.assign({}, ME, { titre: "OpenKart 2H", h: 2, prix: "270 € / équipe" }), ["01-31|29203", "02-28|29207", "04-04|29214", "10-24|29256", "12-05|29266"]);
  mer(Object.assign({}, ME, { titre: "OpenKart 4H", h: 4, prix: "480 € / équipe", note: "Dès 15 ans, 2 à 5 pilotes." }), ["03-14|29209"]);
  mer(Object.assign({}, ME, { titre: "OpenKart 5H", h: 5, prix: "584 € / équipe", note: "Dès 15 ans, 2 à 6 pilotes." }), ["07-04|29223", "09-12|29247"]);
  mer(Object.assign({}, ME, { titre: "OpenKart 12H Midi-Minuit", h: 12, heure: "8h", prix: "1 350 € / équipe", verif: true, note: "Prix à vérifier : la fiche affiche 1 350 €, son texte 1 400 €. Dès 15 ans, jusqu'à 8 pilotes, restauration comprise." }), ["05-08|29220"]);
  mer(Object.assign({}, ME, { titre: "OpenKart 100 Tours (environ 2H30)", h: 2.5, prix: "310 € / équipe", verif: true, note: "Prix à vérifier : la billetterie l'affiche par personne, pour une course par équipe de 2 à 4. Dès 15 ans." }), ["11-14|29260"]);
  add("mer", { titre: "24H Cap Karting", type: "endurance", h: 24, heure: "8h", prix: "2 620 € / équipe", note: "Dès 15 ans, 3 à 8 pilotes, 5 repas compris." }, [
    { d: "10-09", f: "10-10", url: "https://www.apex-timing.com/gokarts/event_booking.php?center=2&id=29249" }]);
  var MS = { type: "sprint", kart: "390cc", note: "4 courses de 10 min, karts lestés." };
  mer(Object.assign({ titre: "OpenKart Sprint", heure: "8h30", prix: "90 € / pilote" }, MS), ["03-28|29211", "11-21|29262", "12-12|29264"]);
  mer(Object.assign({ titre: "OpenKart Sprint nocturne", heure: "19h", prix: "95 € / pilote" }, MS), ["01-30|29201|18h", "07-09|29243", "09-25|29271"]);
  var MT = { type: "sprint", kart: "390cc", note: "4 courses de 10 min, karts lestés. Un châssis à gagner sur le trophée." };
  mer(Object.assign({ titre: "Trophée Cap Karting 390", heure: "8h30", prix: "90 € / pilote" }, MT), ["02-21|29205", "08-29|29245"]);
  mer(Object.assign({ titre: "Trophée Cap Karting 390, nocturne", heure: "19h", prix: "95 € / pilote" }, MT), ["04-10|29218|18h", "10-16|29253"]);
  mer({ titre: "Trophée Cap Karting Rotax", type: "sprint", kart: "Rotax 125", heure: "8h30", prix: "155 € / pilote", note: "3 courses, karts lestés. Un châssis à gagner sur le trophée." }, ["04-11|29216|14h", "09-26|29273", "10-31|29258"]);
  mer({ titre: "OpenKart Sprint Junior", type: "sprint", public: "jeunes", kart: "160cc", heure: "8h30", prix: "48 € / pilote", note: "De 7 ans (1,30 m) à 12 ans, 2 courses." },
    ["03-07|29300", "04-18|29302", "07-11|29304", "08-08|29306", "10-03|29308"]);

  /* ---------------- LOUDUN ---------------- */
  // Karts Sodi RT10 : cylindrée non publiée, donc pas de champ kart.
  function loudun(base, lignes) { apex("loudun", 307, base, lignes); }
  var LV = { type: "sprint", heure: "8h30", prix: "70 € / pilote", note: "Kart Sodi RT10, dès 15 ans, 45 min." };
  loudun(Object.assign({ titre: "Sprint RT10" }, LV), ["02-14|4984", "04-04|4999", "06-06|5000", "12-05|5002"]);
  loudun(Object.assign({ titre: "Sprint RT10 nocturne" }, LV), ["09-25|5001|18h"]);
  var LR = { type: "sprint", kart: "Rotax 125", heure: "8h30", prix: "150 € / pilote", note: "Dès 16 ans." };
  loudun(Object.assign({ titre: "Sprint Rotax" }, LR), ["03-21|4996", "08-29|5007", "10-24|5008", "11-14|5009"]);
  loudun(Object.assign({ titre: "Sprint Rotax nocturne" }, LR), ["05-15|5006|19h"]);
  loudun({ titre: "Endurance 10H", type: "endurance", h: 10, heure: "9h", prix: "950 € / équipe", note: "Dès 15 ans, 2 à 6 pilotes. Remise de 10 % annoncée jusqu'au 7 février." }, ["03-06|4987"]);
  loudun({ titre: "Endurance 2H30 nocturne", type: "endurance", h: 2.5, prix: "280 € / équipe", verif: true, note: "Heure à vérifier : la billetterie indique 8h pour une course nocturne. Dès 15 ans." }, ["04-17|5004"]);
  loudun({ titre: "Endurance 2H30", type: "endurance", h: 2.5, heure: "8h", prix: "280 € / équipe", note: "Dès 15 ans." }, ["07-25|5005"]);
  loudun({ titre: "Endurance 2H", type: "endurance", h: 2, prix: "230 € / équipe", verif: true, note: "Heure à vérifier : la billetterie indique 18h, l'affiche ne l'annonce pas en nocturne. Dès 15 ans." }, ["11-07|5003"]);

  /* ---------------- COMPÉTITION (licenciés) ---------------- */
  // serie : valeur du filtre (NSK, Ligue, RMCIT, RMCF, Club). d à f : tout le meeting, essais compris.
  function compet(serie, base, lignes) {
    lignes.forEach(function (l) {
      add(l[0], Object.assign({ type: "competition", serie: serie, public: "licencies" }, base), [Object.assign({ d: l[1], f: l[2] }, l[3])]);
    });
  }
  var N = "https://ns-karting.3mkevents.com/fr/calendar/";
  compet("NSK", {}, [
    ["salbris", "02-25", "02-28", { titre: "NSK, manche 1", url: N + "nsk-salbris-69.html" }],
    ["angerville", "04-29", "05-02", { titre: "NSK, manche 2", url: N + "nsk-angerville-70.html" }],
    ["laval", "05-27", "05-30", { titre: "NSK, manche 3 (finale)", url: N + "nsk-laval-71.html" }]]);
  compet("RMCIT", { titre: "RMCIT, Rotax Max Challenge International Trophy", kart: "Rotax" }, [
    ["lemans", "07-12", "07-17", { url: "https://rmcit.3mkevents.com/fr/calendar/rmcit-2027-73.html", note: "Ouverture des inscriptions annoncée le 5 avril." }]]);
  compet("RMCF", { titre: "RMCF, Rotax Max Challenge France", kart: "Rotax" }, [
    ["argenton", "09-16", "09-19", { url: "https://rmcf.3mkevents.com/fr/", note: "Date annoncée par 3MK Events, le site du RMCF affiche encore l'édition 2026." }]]);
  var LB = "https://ligue-karting-bpl.fr/";
  // Ligues : le champ ligue (région) alimente le menu Région.
  var BPL = "Bretagne et Pays de la Loire";
  compet("Ligue", { ligue: BPL, titre: "Championnat de Ligue", url: LB + "le-championnat/calendrier-championnat/" }, [
    ["laval", "03-13", "03-14", { note: "Avec EFK. Qualificative Championnat de France." }],
    ["loheac", "03-27", "03-28", { note: "Qualificative Championnat de France et Coupe de France." }],
    ["solokart", "04-10", "04-11", { note: "Avec EFK. Qualificative Championnat de France." }],
    ["ancenis", "04-24", "04-25", { note: "Qualificative Coupe de France." }]]);
  compet("Ligue", { ligue: BPL, titre: "Trophée de Bretagne", url: LB + "trophee-de-bretagne/calendrier/" }, [
    ["laval", "05-08", "05-09"], ["ancenis", "06-26", "06-27"], ["loheac", "07-10", "07-11"], ["ancenis", "09-04", "09-05"], ["solokart", "10-23", "10-24"]]);
  // Autres ligues : circuit | début | fin (vide : un seul jour) | lien ; {n} : numéro de manche
  function ligue(region, titre, url, lignes) {
    lignes.forEach(function (l, i) {
      var x = typeof l === "string" ? {} : l[1], p = (typeof l === "string" ? l : l[0]).split("|");
      compet("Ligue", { ligue: region, titre: titre.replace("{n}", i + 1), url: p[3] || url }, [[p[0], p[1], p[2] || undefined, x]]);
    });
  }
  var CL = "Championnat de Ligue, manche {n}", IDF = "https://www.ligue-de-karting-idf.fr/", OCC = "https://karting-midipyrenees.fr/course-karting/";
  ligue("Normandie", CL, LKN, ["lahague|03-20|03-21", "anneville|04-03|04-04", "lahague|04-24|04-25", ["aunay|05-15|05-16", { note: "Qualificative Coupe de France." }]]);
  ligue("Île-de-France", CL, IDF, ["angerville|03-13|03-14|" + IDF + "les-courses/angerville-journee-01/", "kartland|04-03|04-04|" + IDF + "kartland-journee-02/",
    "anneville|04-24|04-25|" + IDF + "anneville-journee-03/", "angerville|05-15|05-16|" + IDF + "journee-04-angerville/"]);
  ligue("Hauts-de-France", CL, MK, ["ostricourt|03-21", "abbeville|04-10|04-11", "anneville|05-08|05-09", "mariembourg|09-18|09-19", "arvillers|10-09|10-10"]);
  ligue("Centre-Val de Loire", CL, MK, ["stamand|03-06|03-07", "stbenoit|04-03|04-04"]);
  // Championnat commun aux deux ligues. La manche 5 (12 et 13 juin) n'a pas encore de circuit : à ajouter.
  var GE = "Grand Est et Bourgogne-Franche-Comté";
  ligue(GE, CL, MK, ["soucy|03-20|03-21", "mirecourt|04-10|04-11", "septfontaine|04-24|04-25", "pusey|05-22|05-23"]);
  ligue(GE, "Championnat de Ligue, manche 6", MK, ["septfontaine|09-04|09-05"]);
  ligue("Rhône-Alpes", CL, MK, ["bugey|03-06|03-07", "lyon|03-20|03-21", "lavilledieu|04-03|04-04", "valence|04-24|04-25"]);
  ligue("Rhône-Alpes", "Challenge Rhône-Alpes, manche {n}", MK, ["valence|09-19", "bugey|10-24"]);
  ligue("Auvergne", CL, MK, ["marcillat|03-27|03-28", "varennes|04-10|04-11", "pers|04-24|04-25"]);
  ligue("Auvergne", "Coupe de la Ligue, manche {n}", MK, ["villars|06-06", "bicetre|10-03"]);
  ligue("Provence-Alpes-Côte d'Azur", CL, MK, ["leluc|02-06|02-07", "brignoles|03-06|03-07", "carpentras|04-03|04-04", ["ganges|05-15|05-16", { note: "Commune avec le Championnat du Sud." }]]);
  ligue("Occitanie", "Championnat du Sud, manche {n}", OCC, ["ales|02-13|02-14|" + OCC + "championnat-du-sud-2027-1-5-ales/", "aiguesvives|03-13|03-14|" + OCC + "championnat-du-sud-2027-2-5-aigues-vives/",
    ["belmont|04-17|04-18|" + OCC + "championnat-du-sud-2027-3-5-belmont-rance/", { verif: true, note: "17 et 18 avril sur la page de la course, 10 et 11 avril sur l'affiche de la ligue." }],
    ["ganges|05-15|05-16|" + OCC + "championnat-du-sud-2027-4-5-ganges-brissac/", { note: "Commune avec la ligue Provence-Alpes-Côte d'Azur." }], "muret|06-12|06-13|" + OCC + "championnat-du-sud-2027-5-5-muret/"]);
  ligue("Occitanie", "Challenge Jean-Claude Sanchez, manche {n}", OCC, ["muret|09-05||" + OCC + "challenge-j-c-sanchez-2027-1-3-muret/", "belmont|09-26||" + OCC + "challenge-j-c-sanchez-2027-2-3-belmont/",
    "aiguesvives|10-23|10-24|" + OCC + "challenge-j-c-sanchez-2027-3-3-aigues-vives/"]);
  ligue("Nouvelle-Aquitaine Sud", "Atlantic Trophée, manche {n}", MK, ["layrac|03-21",
    ["teyjat|04-25", { verif: true, note: "25 avril sur l'affiche, 18 avril sur Karting-Sud." }], "lescar|05-23", "stgenis|07-04", "teyjat|09-26", "stgenis|10-31"]);
  ligue("Nouvelle-Aquitaine Sud", "Atlantic Trophée, finale", MK, ["layrac|11-21"]);
  compet("Club", {}, [
    ["bouzonville", "08-21", "08-22", { titre: "Course club de Bouzonville", url: MK, note: "Circuit urbain, organisée par la Ligue Grand Est." }],
    ["angerville", "03-06", "03-07", { titre: "Trophée Anthoine Hubert", url: "https://www.askangerville.fr/le-circuit/calendriers/competitions-2027.html" }],
    ["anneville", "03-06", undefined, { titre: "Prix Lucien Lebret", url: LKN, verif: true, note: "Format club à confirmer auprès de la Ligue de Normandie." }],
    ["loheac", "10-09", "10-10", { titre: "Trophée du Halgouët", url: "https://www.askloheac.org/infos-pratiques/calendrier", note: "Date lue dans l'agenda du circuit. En 2026, ouverte aussi avec un titre de participation à la journée." }]]);
  compet("Club", { url: LKN, note: "Course le dimanche." }, [
    ["leparc", "06-05", "06-06", { titre: "Challenge Normand, manche 1" }],
    ["anneville", "06-19", "06-20", { titre: "Challenge Normand, manche 2", note: "Course le dimanche. Qualificative Coupe de France." }],
    ["aunay", "09-04", "09-05", { titre: "Challenge Normand, manche 3" }],
    ["mortain", "09-18", "09-19", { titre: "Challenge Normand, manche 4" }],
    ["cabourg", "10-02", "10-03", { titre: "Challenge Normand, manche 5" }],
    ["lessay", "10-16", "10-17", { titre: "Challenge Normand, manche 6" }]]);

  courses.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : (a.circuit < b.circuit ? -1 : a.circuit > b.circuit ? 1 : 0); });
  courses.forEach(function (c) {
    c.id = [c.date, c.circuit, c.titre, c.kart || ""].join("-").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  });

  var out = { ANNEE: ANNEE, RELEVE: RELEVE, CIRCUITS: CIRCUITS, COURSES: courses };
  if (typeof module !== "undefined") module.exports = out; else root.KARTING = out;
})(this);
