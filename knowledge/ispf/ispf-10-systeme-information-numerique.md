---
id: ispf-10
titre: Système d'information, stack technique et modernisation numérique de l'ISPF
theme: ispf
sous_themes: [si, stack-technique, devops, collecte-tablette, capi-cawi, sig, modernisation, fiches-de-poste]
stabilite: actualite
date_validite: 2026-11-30
sources: [S4, S5, S7, S18, S20, S25, S26, S27, S28, S29, S40]
---

## Résumé
Les fiches de poste de l'ISPF (2021, 2024, 2025) et l'observation de son site permettent de reconstituer une **pile technique** :
- une infrastructure mixte Microsoft et Linux, virtualisée sous Proxmox ;
- une supervision par Graylog, Observium et Grafana ;
- un pare-feu OPNsense, la gestion de parc par GLPI et WAPT ;
- une chaîne DevOps (Docker, GitLab, pm2, ce dernier suggérant Node.js) ;
- un site web Astro et Strapi ;
- des statistiques sous SAS et R ;
- un SIG sous ArcGIS et QGIS.

Côté modernisation, plusieurs chantiers ont abouti :
- la généralisation des tablettes pour les enquêtes (2024) ;
- la collecte 100 % dématérialisée du budget des familles 2025-2026, avec des outils développés en interne ;
- l'EAE en ligne (2021) ;
- la dématérialisation de l'état civil (70 % en 2025) ;
- les démarches NIR et Sirene sur Mes-démarches.

Le département Informatique est l'un des 7 départements de l'ISPF.

## À retenir
- **Fiche « Technicien d'administration et d'exploitation des systèmes et réseaux »** (cat. B, poste 161 201, mise à jour du 29/08/2024 ; vacance au 12/01/2026), supérieur : chef du département informatique [S27] :
  - activités : administrer serveurs (« bases de données, web, cloud, virtualisation ») et réseau ; gérer les identités et les accès ; superviser la performance et la sécurité ; assurer protection des données et sauvegardes « pour garantir la récupération en cas d'incident » ; documenter ;
  - activité annexe : « Participer aux travaux de développement informatique du département (site web et scripts) » ;
  - compétences demandées : « Microsoft AD, Microsoft SQL Server, Debian, Ubuntu, Alpine, Hyperviseur Proxmox », supervision « Graylog, Observium, Grafana », réseau « OPNsense, GLPI, WAPT », DevOps « Docker, Gitlab, pm2 » ; adaptation au « DevOps et Cloud computing ».
- **Fiche « Assistant géomaticien cartographe »** (cat. B, poste 161 211, mise à jour du 27/03/2025), supérieur : chef du bureau cartographie [S28] :
  - maintenir le SIG (constructions, districts, entreprises, établissements) ;
  - préparer la cartographie des recensements et des enquêtes ;
  - géolocaliser les répertoires ;
  - outils : ArcGIS (Esri), QGIS, « outils de développement utilisés dans les SIG ».
- **Fiche « Chargé d'études statistiques Tourisme »** (cat. A, attaché, mise à jour du 26/01/2021) : « Pratique du logiciel SAS (Statistic Analysis System) et R », bureautique dont Access ; respect du secret statistique [S26].
- Les deux fiches techniques de l'ISPF figurent au concours des techniciens (spécialité « Informatique et bureautique », vacance au 12/01/2026) [S29]. **Aucune fiche « ingénieur développeur d'applications » de l'ISPF n'a été trouvée en ligne** au 30/11/2026.
- **Site web** : Astro, Strapi (en-tête HTTP), Umami (observation technique) [S25].
- **Modernisation 2024** [S5] :
  - « Généralisation de l'utilisation des tablettes pour les enquêtes » ;
  - accueil des nouveaux arrivants avec remise de la charte informatique et d'une notice sur le traitement de leurs données personnelles ;
  - dématérialisation des numéros du courrier départ ;
  - création du département Enquêtes ;
  - outil interne : Trello ;
  - démarches dématérialisées : NIR et Sirene via Mes-démarches ; « de nombreux usagers préfèrent encore se déplacer » ;
  - difficultés informatiques pour dématérialiser les transmissions avec les communes.
- **Modernisation 2025** [S4] :
  - état civil : 70 % des actes reçus dématérialisés, conventions avec les communes, échanges « simplifiés et sécurisés » ;
  - budget des familles 2025-2026 : collecte 100 % dématérialisée ; « Les développements informatiques ont été menés en amont de la collecte afin de créer les outils nécessaires à la collecte sur tablette. Le suivi de la collecte est plus fluide et plus précis. »
- **Collecte multimode** : EAE en ligne (internet) depuis 2021 ; enquêtes ménages sur le terrain (tablette), par téléphone et par internet [S18].
- **Histoire du SI** [S7] :
  - années 2000 : « réforme informatique », car « le travail statistique [est] indissociable de l'efficacité de l'outil informatique » ;
  - réseau interne, site web, bases dynamiques, système d'information géo-numérisé.

## Mécanismes et liens entre institutions
- **Vocabulaire de la collecte** :
  - **CAPI** : entretien en face à face assisté par ordinateur ou tablette ;
  - **CATI** : entretien par téléphone ;
  - **CAWI** : questionnaire auto-administré sur le web, comme l'EAE.

  L'ISPF pratique les trois modes, mais les sources ne nomment pas le logiciel de collecte. L'INSEE utilise par exemple Coltrane, Capi et le générateur Eno/Pogues, mais **aucune source ne dit que l'ISPF utilise ces outils**.
- **Chaîne de valeur d'un développeur à l'ISPF** :
  1. outils de collecte (formulaires tablette et web, synchronisation hors ligne dans les îles) ;
  2. intégration de sources administratives (flux CPS, douanes, état civil) ;
  3. bases de données (SQL Server) et traitements (SAS/R, éventuellement Python, non sourcé) ;
  4. répertoires (RTE, compatibilité Sirene) ;
  5. diffusion (Strapi/Astro, open data, API à créer) ;
  6. SIG ;
  7. sécurité et sauvegardes.
- **Écosystème du Pays** : Mes-démarches (plateforme de démarches en ligne), la DSI du Pays et le schéma directeur du SI, la DMRA (destinataire des dossiers du CA, voir ispf-03). Le ministre chargé de la modernisation siège au CA de l'ISPF.

## Dates / chiffres clés
| Élément | Valeur | Année de réf. | Source |
|---|---|---|---|
| EAE en ligne | depuis 2021 | 2021 | S18 |
| Tablettes généralisées | action aboutie | 2024 | S5 |
| Département Enquêtes | créé le 01/02/2025 | 2025 | S5 |
| État civil dématérialisé | 70 % | 2025 | S4 |
| Collecte EBF 2025-2026 | 100 % dématérialisée | 2025 | S4 |
| Démarches en ligne | NIR, Sirene (Mes-démarches) | 2024-2026 | S5, S20, S40 |

## Pièges et confusions fréquentes
- Le détail de la pile vient de fiches de poste et d'une observation technique : c'est une **reconstitution**, pas un schéma directeur publié. Le dire au jury (« d'après les fiches de poste publiées… »).
- pm2 est un gestionnaire de processus Node.js. Strapi est en Node.js. Le lien entre les deux est une inférence cohérente, non confirmée.
- SAS reste cité pour les statisticiens (2021). R est aussi demandé. Ne pas affirmer une migration SAS → R ou Python sans source.

## Angles d'entretien de jury
- « Quelle stack technique imaginez-vous à l'ISPF ? » Réponse : citer les fiches publiées (Proxmox, Docker, GitLab, SQL Server, Graylog et Grafana, OPNsense, Strapi et Astro côté site ; SAS et R chez les statisticiens ; ArcGIS et QGIS), puis proposer une démarche CI/CD et infrastructure as code.
- « Concevez une application de collecte sur tablette pour les archipels. » Réponse :
  - mode hors ligne avec synchronisation différée (connectivité limitée dans les îles) ;
  - chiffrement au repos et en transit ; authentification des enquêteurs ;
  - contrôles de cohérence intégrés ;
  - géolocalisation reliée au SIG et aux districts ;
  - tableau de bord de suivi de collecte ;
  - export vers SAS/R ;
  - minimisation des données (pas de noms dans les fichiers d'analyse).
- « Comment sécuriser les échanges de données avec les communes (état civil) ? » Réponse : conventions, canal chiffré (SFTP/HTTPS, API authentifiée), contrôle d'intégrité, traçabilité, accompagnement des communes (difficultés techniques signalées en 2024).
