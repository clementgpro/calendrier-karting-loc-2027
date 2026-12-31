// Teste chaque lien et recoupe les dates Weezevent : node outils/verifier-liens.js (environ 30 s)
const https = require("https"), { COURSES, CIRCUITS } = require("../data.js");
const parUrl = {};
COURSES.forEach(c => (parUrl[c.url] = parUrl[c.url] || []).push(c));
Object.values(CIRCUITS).forEach(c => { parUrl[c.site] = parUrl[c.site] || []; });
const lire = (url, n = 0) => new Promise(ok => {
  const r = https.get(url, { timeout: 20000, headers: { "User-Agent": "Mozilla/5.0", "Accept": "text/html,*/*" } }, res => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && n < 5) { res.resume(); return ok(lire(new URL(res.headers.location, url).href, n + 1)); }
    let t = ""; res.on("data", d => t += d); res.on("end", () => ok({ s: res.statusCode, t }));
  });
  r.on("timeout", () => r.destroy()); r.on("error", e => ok({ s: e.message || "erreur", t: "" }));
});
const file = Object.keys(parUrl); let bons = 0, dates = 0;
const ouvrier = async () => {
  while (file.length) {
    const u = file.shift(), { s, t } = await lire(u);
    if (s !== 200) console.log(s, u); else bons++;
    if (!u.includes("weezevent")) continue;
    const m = t.match(/"startDate"\s*:\s*"([^"]+)/);
    if (!m) { console.log("pas de date", u); continue; }
    const paris = new Date(m[1]).toLocaleString("en-US", { timeZone: "Europe/Paris" });
    const [mo, j, a] = paris.split(",")[0].split("/").map(x => x.padStart(2, "0")), c = parUrl[u][0], d = `${a}-${mo}-${j}`;
    if (d < c.date || d > (c.fin || c.date)) console.log("DATE", c.date, "site:", paris, u); else dates++;
    const titre = (t.match(/<title>([^<]*)/) || [])[1] || "";
    const tr = (titre.match(/prost ?[ab]|cik|indy/i) || [])[0];
    if (tr && c.trace !== "À confirmer" && !tr.toLowerCase().startsWith(c.trace.toLowerCase())) console.log("TRACÉ", c.date, c.trace, "|", titre);
  }
};
Promise.all(Array.from({ length: 6 }, ouvrier)).then(() => console.log(bons, "liens OK,", dates, "dates Weezevent confirmées"));
