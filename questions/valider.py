"""Valide un ou plusieurs fichiers de questions contre questions/SCHEMA.md. Usage: python questions/valider.py questions/*.json"""
import json, sys, re

ENUMS = {
    "difficulte": {"facile", "intermediaire", "difficile", "expert"},
    "niveau": {"connaitre", "comprendre", "expliquer", "analyser", "argumenter"},
    "type": {"qcm", "vrai_faux", "ouverte", "situation", "jury"},
    "origine": {"creee", "annale"},
    "stabilite": {"stable", "regle-institutionnelle", "texte-evolutif", "chiffre-date", "actualite"},
    "statut": {"brouillon", "verifiee"},
}
REQUIS = ["id", "theme", "sous_theme", "difficulte", "niveau", "type", "enonce", "explication", "sources", "fiche", "origine", "stabilite", "statut"]

def valider(q):
    e = [f"champ manquant: {k}" for k in REQUIS if not q.get(k)]
    e += [f"{k} invalide: {q.get(k)!r}" for k, ok in ENUMS.items() if k in q and q[k] not in ok]
    t = q.get("type")
    if t == "qcm":
        p, r = q.get("propositions") or [], q.get("reponses") or []
        if len(p) != 4: e.append("qcm: 4 propositions requises")
        if not r or any(i not in range(4) for i in r): e.append("qcm: reponses hors 0-3")
    elif t == "vrai_faux":
        if q.get("propositions") != ["Vrai", "Faux"]: e.append("vrai_faux: propositions != [Vrai, Faux]")
        if q.get("reponses") not in ([0], [1]): e.append("vrai_faux: reponses doit être [0] ou [1]")
    elif t in ("ouverte", "situation", "jury"):
        if q.get("propositions"): e.append(f"{t}: pas de propositions")
        if not q.get("points_cles"): e.append(f"{t}: points_cles obligatoires")
    for s in q.get("sources") or []:
        if not (isinstance(s, dict) and s.get("titre") and re.match(r"https?://", s.get("url", ""))):
            e.append(f"source sans titre/url: {s!r}")
    if q.get("origine") == "annale":
        a = q.get("annale_ref") or {}
        if not all(a.get(k) for k in ("concours", "annee", "epreuve", "url")): e.append("annale_ref incomplet")
    elif q.get("annale_ref"): e.append("annale_ref sur une question creee")
    if q.get("stabilite") != "stable" and not re.match(r"\d{4}-\d{2}-\d{2}$", q.get("date_verification") or ""):
        e.append("date_verification requise")
    return e

total = 0
for chemin in sys.argv[1:]:
    data = json.load(open(chemin, encoding="utf-8"))
    ids = [q.get("id") for q in data]
    if len(ids) != len(set(ids)): print(f"{chemin}: ids en double"); total += 1
    for q in data:
        for err in valider(q):
            print(f"{chemin} {q.get('id')}: {err}"); total += 1
    types = {}
    for q in data: types[q.get("type")] = types.get(q.get("type"), 0) + 1
    oral = sum(types.get(k, 0) for k in ("ouverte", "situation", "jury"))
    print(f"{chemin}: {len(data)} questions {types} oral={oral * 100 // max(len(data), 1)}%")
print(f"{total} erreur(s)")
sys.exit(1 if total else 0)
