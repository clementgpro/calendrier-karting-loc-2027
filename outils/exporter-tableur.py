"""Crée karting-location-2027.xlsx (à importer dans Google Sheets) depuis data.js.
Lancer depuis la racine du projet : python outils/exporter-tableur.py"""
import datetime as dt, json, math, subprocess
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

D = json.loads(subprocess.check_output(["node", "-e", "console.log(JSON.stringify(require('./data.js')))"]))
C = D["CIRCUITS"]
JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]
POUR = {"adulte": "Adultes", "jeunes": "Kid et Junior", "entreprises": "Entreprises", "famille": "Famille"}

def km(c):
    r = math.radians
    a = math.sin(r(c["lat"] - 47.2184) / 2) ** 2 + math.cos(r(47.2184)) * math.cos(r(c["lat"])) * math.sin(r(c["lon"] + 1.5536) / 2) ** 2
    return round(12742 * math.asin(math.sqrt(a)))

def feuille(ws, tetes, lignes, larg):
    ws.append(tetes)
    for l in lignes: ws.append(l)
    for c in ws[1]:
        c.font = Font(bold=True); c.fill = PatternFill("solid", fgColor="FFD21F"); c.alignment = Alignment(vertical="center")
    for i, w in enumerate(larg, 1): ws.column_dimensions[get_column_letter(i)].width = w
    ws.freeze_panes = "A2"; ws.auto_filter.ref = ws.dimensions

def lien(cell, url):
    cell.hyperlink = url; cell.font = Font(color="1155CC", underline="single")

wb = Workbook(); ws = wb.active; ws.title = "Courses"
jour = lambda s: dt.date.fromisoformat(s)
feuille(ws, ["Date", "Fin", "Jour", "Circuit", "Ville", "Km de Nantes", "Tracé", "Course", "Type", "Durée (h)", "Kart", "Heure", "Prix", "Pour", "À vérifier", "Remarque"],
    [[jour(c["date"]), jour(c["fin"]) if c.get("fin") else None, JOURS[jour(c["date"]).weekday()], C[c["circuit"]]["nom"], C[c["circuit"]]["ville"], km(C[c["circuit"]]),
      c.get("trace"), c["titre"], c["type"].capitalize(), c.get("h"), c.get("kart"), c.get("heure"), c.get("prix"), POUR[c["public"]], "oui" if c.get("verif") else None, c.get("note")] for c in D["COURSES"]],
    [12, 12, 11, 23, 24, 14, 13, 38, 12, 11, 12, 9, 22, 14, 12, 70])
for i, c in enumerate(D["COURSES"], 2):
    ws.cell(i, 1).number_format = ws.cell(i, 2).number_format = "dd/mm/yyyy"
    lien(ws.cell(i, 8), c["url"])
w2 = wb.create_sheet("Circuits")
ordre = sorted(C.items(), key=lambda x: km(x[1]))
feuille(w2, ["Circuit", "Ville", "Département", "Km de Nantes", "Courses", "Téléphone", "Piste", "Remarque"],
    [[c["nom"], c["ville"], c["dep"], km(c), sum(x["circuit"] == k for x in D["COURSES"]), c.get("tel"), c.get("piste"), c.get("attente") or c.get("note")] for k, c in ordre],
    [26, 28, 14, 14, 11, 17, 11, 90])
for i, (k, c) in enumerate(ordre, 2): lien(w2.cell(i, 1), c["site"])
wb.save("karting-location-2027.xlsx")
print(len(D["COURSES"]), "courses,", len(C), "circuits")
