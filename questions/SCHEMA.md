# Schéma de la banque de questions

Un fichier JSON par thème : `questions/<theme>.json`, contenant un tableau d'objets.

```json
{
  "id": "inst-q001",
  "theme": "institutions",
  "sous_theme": "haut-commissaire",
  "difficulte": "facile | intermediaire | difficile | expert",
  "niveau": "connaitre | comprendre | expliquer | analyser | argumenter",
  "type": "qcm | vrai_faux | ouverte | situation | jury",
  "enonce": "…",
  "propositions": ["A", "B", "C", "D"],
  "reponses": [1],
  "explication": "Pourquoi la bonne réponse est juste et pourquoi les autres sont fausses.",
  "points_cles": ["…"],
  "erreurs_frequentes": ["…"],
  "relances": ["…"],
  "sources": [{ "titre": "…", "url": "https://…", "precision": "art. 14" }],
  "fiche": "inst-03",
  "origine": "creee | annale",
  "annale_ref": null,
  "stabilite": "stable | regle-institutionnelle | texte-evolutif | chiffre-date | actualite",
  "date_verification": "2026-11-30",
  "statut": "brouillon | verifiee"
}
```

## Règles par type
- `qcm` : exactement 4 `propositions`, `reponses` = index (0-3) des bonnes réponses (une ou plusieurs).
- `vrai_faux` : `propositions` = ["Vrai", "Faux"], `reponses` = [0] ou [1] ; l'explication corrige l'erreur.
- `ouverte`, `situation`, `jury` : pas de `propositions` ; `explication` = réponse attendue ; `points_cles` obligatoires (grille de correction) ; `relances` recommandées pour `jury`.
- `origine: "annale"` exige `annale_ref` = { "concours", "annee", "epreuve", "url" } pointant un document officiel.
- Toute question `stabilite` ≠ `stable` doit avoir `date_verification`.
- Une question n'est `verifiee` qu'après contrôle croisé par un autre agent.
