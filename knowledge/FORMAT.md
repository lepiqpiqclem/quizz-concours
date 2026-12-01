# Format commun des livrables documentaires

Date de référence du projet : **2026-11-30**. Toute information évolutive (fonction politique, chiffre, mandat, disposition juridique) porte une date de validité.

## Règles absolues
- Ne jamais inventer une source, une URL, un numéro de texte, une date ou une citation. Si tu n'as pas pu ouvrir le document, dis-le (`verifie: false`).
- Ne jamais présenter une question créée comme une question d'annale. Le mot « annale » est réservé aux sujets officiels effectivement trouvés.
- Source primaire d'abord (texte juridique consolidé, publication institutionnelle). Une source secondaire complète, ne remplace pas.
- Deux sources qui se contredisent : consigner la divergence dans `DIVERGENCES.md`, ne pas trancher arbitrairement.
- N'écris que dans ton propre dossier `knowledge/<theme>/`.

## Niveaux de fiabilité
1. Textes officiels et publications institutionnelles (Légifrance, JOPF, LexPol, presidence.pf, assemblee.pf, ispf.pf…)
2. Publications d'organismes publics (INSEE, IEOM, AFD, Cour des comptes / CTC, vie-publique.fr…)
3. Publications universitaires et scientifiques
4. Presse reconnue (Tahiti Infos, Radio1, Polynésie la 1ère, TNTV…)
5. Autres ressources

## Fichiers attendus dans chaque dossier
- `NN-slug.md` : une fiche par sujet (5 à 15 fiches par dossier, denses, orientées concours cat. A).
- `sources.json` : inventaire de toutes les sources utilisées.
- `DIVERGENCES.md` : contradictions et points incertains (peut être vide).
- `RAPPORT.md` : rapport au coordinateur (≤ 1 page) : ce qui est couvert, lacunes, sources inaccessibles, infos à actualiser.

## Gabarit de fiche

```markdown
---
id: inst-03                      # préfixe du thème + numéro
titre: Le Haut-commissaire de la République
theme: institutions
sous_themes: [etat, controle-legalite]
stabilite: stable | regle-institutionnelle | texte-evolutif | chiffre-date | actualite
date_validite: 2026-11-30        # date à laquelle l'info est réputée exacte
sources: [S1, S3]                # renvoie aux id de sources.json
---

## Résumé
5-10 lignes.

## À retenir
- Faits précis, chacun suivi de sa source entre crochets [S1, art. 166].

## Mécanismes et liens entre institutions
Ce qu'un jury attend : comprendre, expliquer, articuler.

## Dates / chiffres clés
| Élément | Valeur | Année de réf. | Source |

## Pièges et confusions fréquentes

## Angles d'entretien de jury
Questions qu'un jury pourrait poser + éléments de réponse.
```

## Gabarit `sources.json`

```json
[
  {
    "id": "S1",
    "titre": "Loi organique n° 2004-192 du 27 février 2004 portant statut d'autonomie de la Polynésie française (version consolidée)",
    "auteur": "République française",
    "url": "https://www.legifrance.gouv.fr/...",
    "date_publication": "2004-03-02",
    "date_consultation": "2026-11-30",
    "date_validite": "version en vigueur au 2026-11-30",
    "fiabilite": 1,
    "verifie": true,
    "resume": "…"
  }
]
```
