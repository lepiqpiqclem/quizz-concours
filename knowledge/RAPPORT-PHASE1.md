# Rapport de Phase 1 — Audit et recherche documentaire

Date : 2026-11-30. Coordination : session principale. 8 agents de recherche réels (sous-agents Claude Code), exécutés en parallèle ; 6 ont été interrompus par la limite d'usage puis repris sans refaire le travail déjà écrit.

## 1. Constat décisif : le format du concours

Source : `annales/ann-01-cadre-reglementaire.md` (arrêté d'ouverture n° 9717 MFT/DTI du 06/11/2026, JOPF n° 254 du 09/11/2026 ; délibération 2026-41 APF du 24/04/2026 ; statut particulier délibération 95-230 AT consolidée au 01/05/2026).

| Élément | Valeur |
|---|---|
| Poste | n° 161111 « Ingénieur informatique – Développeur d'applications », ISPF (n° 40 de l'annexe 2, 69 postes au total) |
| Inscriptions | **jusqu'au 11/12/2026** — choix de spécialité et de langue définitifs |
| Oraux | à partir du **25/01/2027** |
| Écrit | **aucun** depuis 2026 (épreuves d'admission uniquement) |
| Entretien avec le jury | 30 min, coef. 5 — expérience, aptitude à exercer dans les services/EPA/AAI du Pays, **puis questions sur la PF (institutions, société, histoire, culture, environnement)**, présentation, expression, motivation |
| Interrogation technique | sujet tiré au sort, 80 min dont 40 de préparation, coef. 5, document de préparation noté |
| Langue facultative | coef. 2 (tahitien, anglais, espagnol, mandarin), seuls les points > 10 comptent |

Conséquence pédagogique : la plateforme doit prioriser l'**oral** (modes Entretien jury et Questions ouvertes), les QCM servant à ancrer les connaissances. L'interrogation technique pèse autant que l'entretien.

Non confirmé : durée de l'exposé initial (10 min transposées du concours d'attaché) ; arrêté 334 CM du 02/04/1997 modifié (modalités, jury) non trouvé — à récupérer en priorité.

## 2. Corpus constitué

| Dossier | Fiches | Sources | Vérifiées (document ouvert) |
|---|---|---|---|
| institutions + droit-public + references-juridiques | 9 + 3 + 1 | 22 | 20 |
| administration | 14 | 27 | 22 |
| histoire | 12 | 31 | **9** |
| geographie + culture | 8 + 7 | 46 | 25 |
| economie + demographie + actualites | 13 + 6 + 8 | 35 | 29 |
| environnement | 10 | 36 | **7** |
| ispf | 13 | 42 | 40 |
| annales | 5 | 26 | 25 |
| **Total** | **109** | **265** | **177 (67 %)** |

Chaque dossier contient `sources.json`, `DIVERGENCES.md` (≈ 120 points au total) et `RAPPORT.md`.

## 3. Fiabilité par dossier

- **Solides** (source primaire lue) : ISPF, institutions (LO 2004-192 consolidée au 11/02/2026 sur LexPol, lue article par article), administration (statut 95-215 AT lu en entier), annales, économie/démographie (ISPF, IEOM, CEROM).
- **Fragiles** : histoire pré-1946 et environnement (majorité de sources secondaires ou d'extraits de recherche) — questions à n'en tirer qu'après contre-vérification.
- **Obstacle transversal** : Légifrance a refusé tous les accès automatisés (HTTP 403). Les textes nationaux ont été lus via LexPol, le Conseil constitutionnel ou des copies consolidées ; les références non lues sont marquées `verifie: false`.

## 4. Annales : ce qui existe réellement

- **Aucune annale propre au concours d'ingénieur** (ni sujet d'oral, ni rapport de jury, ni note de cadrage) n'est publiée par la DTI.
- Matériau officiel disponible (`annales/ann-03-questions-annales.md`) : ≈ 160 sujets d'entretien du concours d'**attaché** (2000-2006), les séries de questions de l'examen professionnel **CSAD** (12 sessions 2010-2024), énoncés IN12 et ingénieur subdivisionnaire 2023.
- Attentes du jury : note de cadrage attachés + rapport de jury ASE 2024 (même libellé réglementaire d'entretien que les ingénieurs 2026).

## 5. Contradictions entre agents et arbitrages

| Sujet | Écart | Arbitrage |
|---|---|---|
| Tainui Atea | « AMP depuis juin 2025, 95 % de la ZEE » (éco, actu) vs annonce juin 2025 + arrêté 1828 CM du 25/09/2025, ~1,07 M km² classés (env) | Version environnement retenue ; eco-05 et actu-08 annotées |
| Tutelle ISPF | Présidence (2024) vs ministère de l'économie | Ministère de l'économie (président du CA), 2024 = situation antérieure ; à revérifier au 30/11/2026 (nom du ministre) |
| ZEE | 4,5 / 4,8 / 5,5 M km² | 4 541 204 km² ZEE, 4 793 620 km² espaces maritimes (SHOM 2023) ; 5,5 obsolète |
| Îles habitées | 76 vs 67 | 76 (sources polynésiennes) ; 67 = sources internationales |
| Forum des îles du Pacifique 2016 | cité par 3 agents, vérifié par aucun hors institutions | à confirmer sur source primaire |

## 6. Informations utiles découvertes en route

- La **DSI** du Pays est « seule habilitée à recruter les professionnels de l'informatique » (admin-08) — à comprendre avant l'entretien.
- Missions de l'ISPF réécrites par l'arrêté n° 991 CM du 03/07/2025 ; prochain recensement du 02/09 au 02/10/2027.
- Secret statistique en PF : double niveau (délibération 76-50 art. 3-8 + loi 51-711 via son art. 9).

## 7. À actualiser avant l'oral

Budget 2027 du Pays ; composition de l'APF ; 2e lecture de la loi sur les victimes des essais (01/12/2026) ; ministre de tutelle de l'ISPF ; dialogue État–Pays–ONU ; planning des oraux (DTI, après le 11/12/2026).

## 8. Suite proposée

Phase 2 réduite (le corpus est déjà structuré en fiches) : contre-vérification ciblée des dossiers fragiles et des points `verifie: false` utilisés par des questions. Phase 3 : banque de questions orientée oral. Phase 4 : application.
