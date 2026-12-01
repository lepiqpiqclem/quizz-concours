# Consignes vague 2 — banque de questions (périmètre prioritaire)

Date de référence : 2026-11-30. Lire d'abord `questions/SCHEMA.md` et `knowledge/FORMAT.md`.

## Règles
- Travailler **uniquement à partir du corpus** `knowledge/` (fiches + `sources.json`). Pas de recherche web (budget). Si un fait manque, ne pas l'inventer : ne pas faire la question.
- Chaque question cite au moins une source **reprise de `sources.json`** (titre + url exacts, `precision` = article/page/section). Préférer les sources `verifie: true`. Une question qui ne repose que sur des sources `verifie: false` ou signalées dans `DIVERGENCES.md` est interdite, sauf type `ouverte`/`jury` qui demande justement de discuter l'incertitude.
- `fiche` = id de la fiche d'où vient la question (frontmatter `id`).
- `origine: "creee"` partout, sauf sujet officiel effectivement listé dans `knowledge/annales/ann-03-questions-annales.md` → `origine: "annale"` + `annale_ref` complet avec l'url de la source officielle. Ne jamais reformuler une question créée en « annale ».
- `statut: "brouillon"` partout (la vérification croisée viendra après).
- `stabilite` : reprendre celle de la fiche, ou plus précise ; tout chiffre, nom de personne, mandat → `chiffre-date` ou `actualite` + `date_verification: "2026-11-30"`. Mettre `date_verification` sur toutes les questions.
- QCM : 4 propositions plausibles, distracteurs tirés des pièges réels de la fiche (« Pièges et confusions »), pas d'absurdités. Varier la position de la bonne réponse.
- Explications courtes mais complètes (pourquoi juste, pourquoi les autres faux).
- Priorité à l'**oral** : ≥ 40 % de types `ouverte` / `situation` / `jury`, avec `points_cles` (grille) et `relances`.
- Ids : `<prefixe>-q001`, `<prefixe>-q002`… sans trou.
- Écrire un seul fichier JSON valide (tableau), UTF-8, dans `questions/`. Ne modifier aucun autre fichier.
- Finir par `python questions/valider.py questions/<fichier>.json` et corriger jusqu'à 0 erreur.

## Vague 3 (thèmes restants) — en plus des règles ci-dessus
- **Écriture incrémentale** (limite d'usage proche) : après chaque fiche traitée, réécrire `questions/<theme>.json` (JSON valide à chaque étape). À la reprise, relire ce fichier et continuer après la dernière `fiche` présente, sans refaire ni renuméroter.
- Dossiers fragiles (histoire, environnement : peu de sources `verifie: true`) : moins de questions plutôt que des questions mal sourcées. Une fiche sans source vérifiée → 0 question, et la signaler dans le rapport.

## Vérification croisée (passage brouillon → verifiee)
Le vérificateur n'est jamais l'agent qui a écrit le fichier. Pour chaque question :
1. Relire la `fiche` citée et l'entrée de `sources.json` correspondante (url + titre identiques, source `verifie: true` sauf jury/ouverte qui discute l'incertitude).
2. Contrôler : la bonne réponse est juste d'après la fiche ; les distracteurs sont faux ; la `precision` (article, page) correspond à ce que dit la fiche ; aucune affirmation hors corpus ; `origine: "annale"` seulement si le sujet figure mot pour mot dans `knowledge/annales/ann-03-questions-annales.md` ; pas de point listé dans `DIVERGENCES.md` présenté comme certain.
3. Corriger directement si l'erreur est mineure et certaine ; sinon laisser `brouillon` et ajouter un champ `"verification": "motif"`. Si tout est bon : `statut: "verifiee"` et `"verification": "ok <date>"`.
4. Pas de recherche web. Écriture incrémentale. Finir par `python questions/valider.py` à 0 erreur et un rapport : nb vérifiées / corrigées / restées brouillon avec motifs.
