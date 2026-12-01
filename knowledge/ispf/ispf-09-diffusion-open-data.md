---
id: ispf-09
titre: Diffusion des données de l'ISPF (site, chiffres détaillés, open data, référentiels)
theme: ispf
sous_themes: [diffusion, site-web, open-data, data-gouv, referentiels, api]
stabilite: actualite
date_validite: 2026-11-30
sources: [S1, S7, S14, S19, S22, S23, S24, S25, S37]
---

## Résumé
L'ISPF diffuse ses données par plusieurs canaux :
- le site www.ispf.pf : publications, thèmes, « Chiffres détaillés » (111 jeux de données), « Polynésie en cartes », fiches géographiques, référentiels ;
- une organisation sur **data.gouv.fr** (15 jeux de données au 30/11/2026) ;
- des produits sur demande, parfois payants : listes du RTE, exploitations spécifiques.

**Aucune API publique n'est documentée**, ni sur le site ni sur data.gouv.fr (0 API référencée). L'ancien portail data.ispf.pf hébergeait les documents historiques. Il était inaccessible le 30/11/2026, mais certains de ses documents restent accessibles par archive.

## À retenir
- **Menus du site** [S1 ; S25] :
  - thèmes : commerce extérieur, PIB, BTP, emploi, entreprises, index hybrides, prix, ODD, population, société, tourisme ;
  - publications, enquêtes, chiffres détaillés (/data), cartes, référentiels, RTE (numéro TAHITI), NIR, révisions (/revision) ;
  - lien Open Data vers data.gouv.fr ; pages RGPD, marchés publics, recrutement, FAQ, évaluation.
- **Chiffres détaillés** : « 111 jeux de données », filtrables par thématique. Formats, licence et API ne sont pas précisés sur la page [S23].
- **data.gouv.fr** : 15 jeux de données, dont l'IPC, le répertoire des entreprises, la démographie, les limites administratives (shapefile, 2022), la conjoncture et le PIB, le tourisme et le transport. Certains sont mis à jour très fréquemment (le RTE quotidiennement). **0 API**. Le contenu du site est sous Licence Ouverte 2.0 « sauf indication contraire » ; la licence n'a pas été vérifiée jeu par jeu [S24].
- **Référentiels téléchargeables** (XLS/XLSX) [S22] :
  - codes géographiques (CODGEO créé par l'ISPF) ;
  - SH (commerce extérieur), CPF, NES, NAF 2008, catégories juridiques, COICOP ;
  - tarif des douanes ;
  - liens vers les PCS de l'INSEE et les classifications de l'UNSD.
- **RTE** [S19] :
  - consultation en ligne par nom, numéro TAHITI, NAF ou commune, avec version imprimable ;
  - listes payantes (licence d'utilisation finale, revente interdite) ;
  - exploitations sur demande facturées 5 000 F CFP/h.
- **RP 2022** [S14] :
  - produits définis par arrêté : fiches, fichiers détail anonymes, tableaux, cartes ;
  - niveaux allant jusqu'aux carreaux ;
  - tableaux sur mesure possibles s'ils respectent la confidentialité.
- **Calendrier** : l'IPC est diffusé le 20 de chaque mois [S37].
- **Historique** [S7] :
  - l'un des premiers sites Internet du territoire, début 2000 ;
  - puis un site à bases de données dynamiques, où l'utilisateur configure ses données « clé en main » ;
  - publications diffusées uniquement en version électronique depuis 2010 au moins.
- **Pile technique observée sur www.ispf.pf** (observation technique du 30/11/2026, pas une communication officielle) [S25] :
  - front-end **Astro** (ressources /_astro/) ;
  - fichiers servis par **Strapi**, un CMS headless (en-tête X-Powered-By: Strapi, chemins /content/uploads/) ;
  - mesure d'audience **Umami** auto-hébergée (umami.ispf.pf) ;
  - thème HTML5 UP sur /data, « Version 1.1.2 ».

## Mécanismes et liens entre institutions
- **Une architecture cohérente avec l'open data.** Un CMS headless et un site statique apportent performance, sécurité (surface d'attaque réduite) et séparation entre contenu et présentation. Umami, auto-hébergé, mesure l'audience sans cookies tiers, ce qui va dans le sens de la conformité RGPD. Les paquets data.gouv.fr assurent l'interopérabilité avec l'écosystème national.
- **Ce qui manque** (axes de progrès plausibles, **non annoncés** par l'ISPF) :
  - une API publique documentée (REST/SDMX), comme l'API de l'INSEE ou l'API Sirene ;
  - des métadonnées normalisées (DCAT, SDMX) ;
  - un calendrier de diffusion consolidé ;
  - des formats ouverts (CSV et Parquet plutôt que XLS) ;
  - des DOI ou des identifiants pérennes pour les séries.
- **Secret et diffusion** : voir ispf-06 (seuils, dominance, croisements limités).

## Dates / chiffres clés
| Élément | Valeur | Année de réf. | Source |
|---|---|---|---|
| Jeux « Chiffres détaillés » | 111 | 30/11/2026 | S23 |
| Jeux sur data.gouv.fr | 15 | 30/11/2026 | S24 |
| API publiques | 0 | 30/11/2026 | S24 |
| Tarif d'exploitation sur demande (RTE) | 5 000 F CFP/h | 2026 | S19 |
| Premier site web | début 2000 | 2000 | S7 |

## Pièges et confusions fréquentes
- data.gouv.fr est la plateforme nationale (Etalab/DINUM). Ce n'est pas un portail de l'ISPF : l'ISPF y publie en tant qu'organisation.
- Ne pas affirmer que l'ISPF dispose d'une API : aucune n'est référencée.
- data.ispf.pf (ancien portail documentaire) n'est pas www.ispf.pf (site actuel).

## Angles d'entretien de jury
- « Comment amélioreriez-vous la diffusion des données de l'ISPF ? » Réponse :
  - une API REST ou SDMX avec documentation OpenAPI ;
  - des publications automatisées vers data.gouv.fr ;
  - des formats ouverts et des métadonnées ;
  - l'accessibilité (RGAA) ;
  - des tableaux de bord interactifs ;
  - le tout dans le respect du secret, avec un contrôle automatique des seuils dans le pipeline.
- « Quels risques à ouvrir une API ? » Réponse :
  - la charge et le déni de service : quotas et cache ;
  - la reconstitution de données confidentielles par croisement : ne servir que des agrégats déjà validés ;
  - le versionnage et les révisions des séries (/revision existe sur le site).
