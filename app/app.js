"use strict";
// Fichiers de questions : ajouter ici tout nouveau questions/<theme>.json.
const FICHIERS = {
  ispf: "ISPF", entretien: "Entretien avec le jury", institutions: "Institutions",
  "fonction-publique": "Fonction publique", histoire: "Histoire", "geographie-culture": "Géographie et culture",
  "economie-demographie": "Économie et démographie", environnement: "Environnement", actualites: "Actualités",
};
const ORAL = new Set(["ouverte", "situation", "jury"]);
const CLE = "quizz-concours-progression";
const $ = (s) => document.querySelector(s);

let questions = [], serie = [], pos = 0, resultats = [];

function lireProgression() {
  try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; }
}
function noter(id, reussi) {
  const p = lireProgression();
  const e = p[id] || { vues: 0 };
  p[id] = { vues: e.vues + 1, reussi, date: new Date().toISOString().slice(0, 10) };
  try { localStorage.setItem(CLE, JSON.stringify(p)); } catch { /* navigation privée : progression non conservée */ }
}

// Construit un élément DOM ; les textes passent par textContent (jamais innerHTML).
function el(tag, attrs = {}, ...enfants) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const c of enfants.flat()) if (c != null) n.append(c);
  return n;
}
const melanger = (t) => { for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };

async function charger() {
  const res = await Promise.allSettled(Object.keys(FICHIERS).map((f) =>
    fetch(`../questions/${f}.json`).then((r) => (r.ok ? r.json() : [])).then((d) => d.map((q) => ({ ...q, fichier: f })))));
  questions = res.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  const themes = $("#themes");
  for (const [f, nom] of Object.entries(FICHIERS)) {
    const n = questions.filter((q) => q.fichier === f).length;
    if (n) themes.append(el("label", {}, el("input", { type: "checkbox", name: "theme", value: f, checked: "" }), `${nom} (${n})`));
  }
  majCompte(); majStats();
}

function filtrer() {
  const fd = new FormData($("#filtres"));
  const themes = new Set(fd.getAll("theme")), mode = fd.get("mode"), prog = lireProgression();
  return questions.filter((q) => themes.has(q.fichier)
    && (mode === "tout" || (mode === "oral") === ORAL.has(q.type))
    && (!fd.get("difficulte") || q.difficulte === fd.get("difficulte"))
    && (!fd.get("verifiees") || q.statut === "verifiee")
    && (!fd.get("annales") || q.origine === "annale")
    && (!fd.get("arevoir") || (prog[q.id] && !prog[q.id].reussi)));
}
function majCompte() { $("#compte").textContent = `${filtrer().length} question(s) correspondent.`; }

function majStats() {
  const prog = lireProgression(), tb = $("#stats tbody");
  tb.replaceChildren();
  for (const [f, nom] of Object.entries(FICHIERS)) {
    const qs = questions.filter((q) => q.fichier === f);
    if (!qs.length) continue;
    const vues = qs.filter((q) => prog[q.id]).length, ok = qs.filter((q) => prog[q.id]?.reussi).length;
    tb.append(el("tr", {}, el("th", { scope: "row" }, nom), el("td", {}, `${vues} / ${qs.length}`), el("td", {}, String(ok))));
  }
}

function entete(q) {
  const badges = [el("span", { class: `badge ${q.statut}` }, q.statut === "verifiee" ? "vérifiée" : "brouillon")];
  if (q.origine === "annale" && q.annale_ref) {
    const a = q.annale_ref;
    badges.push(el("span", { class: "badge annale" }, `annale ${a.concours} ${a.annee} — ${a.epreuve}`));
  }
  return el("p", { class: "meta" }, ...badges,
    `${FICHIERS[q.fichier]} · ${q.sous_theme || ""} · ${q.type} · ${q.difficulte}`,
    q.stabilite !== "stable" && q.date_verification ? ` · info vérifiée au ${q.date_verification}` : "");
}

function correction(q) {
  const bloc = el("div", { class: "correction" });
  const section = (titre, items) => { if (items?.length) bloc.append(el("h3", {}, titre), el("ul", {}, items.map((t) => el("li", {}, t)))); };
  bloc.append(el("h3", {}, ORAL.has(q.type) ? "Réponse attendue" : "Explication"), el("p", {}, q.explication));
  if (ORAL.has(q.type) && q.points_cles?.length) {
    bloc.append(el("h3", {}, "Grille : cochez ce que vous avez dit"),
      el("div", {}, q.points_cles.map((p) => el("label", { style: "display:block" }, el("input", { type: "checkbox" }), " ", p))));
  } else section("Points clés", q.points_cles);
  section("Erreurs fréquentes", q.erreurs_frequentes);
  section("Relances possibles du jury", q.relances);
  bloc.append(el("h3", {}, "Sources"), el("ul", { class: "sources" }, (q.sources || []).map((s) =>
    el("li", {}, el("a", { href: s.url, target: "_blank", rel: "noopener" }, s.titre), s.precision ? ` — ${s.precision}` : ""))));
  if (q.origine === "annale" && q.annale_ref?.url) bloc.append(el("p", { class: "sources" }, "Sujet officiel : ", el("a", { href: q.annale_ref.url, target: "_blank", rel: "noopener" }, q.annale_ref.url)));
  return bloc;
}

function suivant() {
  const fin = pos + 1 >= serie.length;
  return el("button", { type: "button", class: "principal", onclick: () => (fin ? terminer() : afficher(pos + 1)) }, fin ? "Voir le bilan" : "Question suivante");
}

// Enregistre le résultat, met à jour la bande de progression et l'annonce lecteur d'écran.
function resultat(q, ok, message) {
  noter(q.id, ok);
  resultats[pos] = ok;
  majBande();
  $("#annonce").textContent = message;
}
function majBande() {
  const faites = resultats.filter((r) => r != null).length, bonnes = resultats.filter(Boolean).length;
  $("#score").textContent = faites ? `· ${bonnes} réussie(s) sur ${faites}` : "";
  $("#bande").replaceChildren(...serie.map((_, k) =>
    el("li", { class: resultats[k] == null ? (k === pos ? "en-cours" : "") : resultats[k] ? "ok" : "ko" })));
}

function afficher(i) {
  pos = i;
  const q = serie[i], carte = $("#carte");
  $("#pos").textContent = `Question ${i + 1} / ${serie.length}`;
  $("#annonce").textContent = "";
  majBande();
  carte.replaceChildren(entete(q), el("h2", { class: "enonce" }, q.enonce));
  window.scrollTo(0, 0);
  carte.focus({ preventScroll: true });

  if (ORAL.has(q.type)) {
    const notes = el("textarea", { id: "notes", placeholder: "Préparez votre réponse ici, ou à voix haute…" });
    const voir = el("button", { type: "button", class: "principal", onclick: () => {
      barre.remove();
      const corr = correction(q);
      const auto = el("div", { class: "barre-action auto", role: "group", "aria-label": "Votre auto-évaluation" }, el("p", {}, "Votre auto-évaluation :"),
        ...[["Maîtrisé", true], ["Partiel", false], ["À revoir", false]].map(([t, ok]) =>
          el("button", { type: "button", class: ok ? "" : "secondaire", onclick: () => {
            resultat(q, ok, `Auto-évaluation enregistrée : ${t}.`);
            const s = suivant();
            auto.replaceChildren(el("p", { class: "verdict" }, `Noté : ${t}`), s);
            s.focus();
          } }, t)));
      carte.append(corr, auto);
      corr.scrollIntoView({ block: "start" });
    } }, "Voir la réponse attendue");
    const barre = el("div", { class: "barre-action" }, voir);
    carte.append(el("label", { for: "notes", class: "sub" }, "Votre brouillon (non conservé)"), notes, barre);
    return;
  }

  const multiple = q.type === "qcm" && q.reponses.length > 1;
  const props = el("div", { class: "props", role: "group", "aria-label": "Propositions" },
    q.propositions.map((p, k) => el("label", {}, el("input", { type: multiple ? "checkbox" : "radio", name: "rep", value: k }), el("span", {}, p))));
  if (multiple) carte.append(el("p", { class: "meta" }, "Plusieurs réponses possibles."));
  const valider = el("button", { type: "button", onclick: () => {
    const choix = [...props.querySelectorAll("input:checked")].map((x) => Number(x.value));
    if (!choix.length) { $("#annonce").textContent = "Choisissez au moins une proposition."; return; }
    const ok = choix.length === q.reponses.length && choix.every((c) => q.reponses.includes(c));
    props.querySelectorAll("label").forEach((l, k) => {
      l.querySelector("input").disabled = true;
      if (q.reponses.includes(k)) { l.classList.add("juste"); l.append(el("em", {}, choix.includes(k) ? "Bonne réponse, votre choix" : "Bonne réponse")); }
      else if (choix.includes(k)) { l.classList.add("faux"); l.append(el("em", {}, "Votre choix")); }
    });
    const texte = ok ? "Bonne réponse" : "Réponse incorrecte";
    resultat(q, ok, `${texte}. Explication ci-dessous.`);
    const s = suivant(), verdict = el("p", { class: `verdict ${ok ? "ok" : "ko"}` }, texte);
    barre.remove();
    carte.append(verdict, correction(q), el("div", { class: "barre-action" }, s));
    verdict.scrollIntoView({ block: "nearest" });
    s.focus({ preventScroll: true });
  } }, "Valider");
  const barre = el("div", { class: "barre-action" }, valider);
  valider.classList.add("principal");
  carte.append(props, barre);
}

function terminer() {
  const prog = lireProgression(), ok = serie.filter((q) => prog[q.id]?.reussi).length;
  $("#pos").textContent = "Bilan";
  $("#score").textContent = "";
  const b = el("button", { type: "button", class: "principal", onclick: retour }, "Nouvelle série");
  $("#carte").replaceChildren(el("h2", { class: "enonce" }, `${ok} / ${serie.length} réussies ou maîtrisées.`),
    el("p", {}, "Les autres sont accessibles avec l'option « À revoir seulement »."),
    el("div", { class: "barre-action" }, b));
  b.focus();
}
function retour() { $("#quiz").hidden = true; $("#config").hidden = false; majCompte(); majStats(); window.scrollTo(0, 0); }

$("#filtres").addEventListener("change", majCompte);
$("#filtres").addEventListener("submit", (e) => {
  e.preventDefault();
  const n = Number(new FormData(e.target).get("nombre")) || 20;
  serie = melanger(filtrer()).slice(0, n);
  if (!serie.length) { $("#compte").textContent = "Aucune question ne correspond : élargissez les filtres."; return; }
  resultats = [];
  $("#config").hidden = true; $("#quiz").hidden = false;
  afficher(0);
});
$("#tous").addEventListener("click", () => {
  const cases = [...document.querySelectorAll("input[name=theme]")], tout = cases.every((c) => c.checked);
  cases.forEach((c) => { c.checked = !tout; });
  majCompte();
});
$("#quitter").addEventListener("click", () => (pos > 0 ? terminer() : retour()));
$("#reset").addEventListener("click", () => {
  if (confirm("Effacer toute votre progression sur ce navigateur ?")) { try { localStorage.removeItem(CLE); } catch {} majStats(); majCompte(); }
});
charger();
