---
id: ispf-13
titre: Entretien de jury - 20 questions probables pour un ingénieur développeur d'applications à l'ISPF (QUESTIONS CRÉÉES)
theme: ispf
sous_themes: [entretien, motivation, numerique, securite, open-data, secret-statistique]
stabilite: texte-evolutif
date_validite: 2026-11-30
sources: [S1, S2, S3, S4, S5, S8, S10, S12, S13, S14, S15, S19, S21, S24, S25, S26, S27, S32, S33]
---

> **AVERTISSEMENT : ce sont des QUESTIONS CRÉÉES pour la préparation, pas des annales.** Aucun sujet officiel d'entretien de l'ISPF n'a été trouvé. Les éléments de réponse s'appuient sur les sources citées ; les propositions personnelles sont signalées comme telles.

## Résumé
20 questions réparties en 5 blocs :
- A : connaissance de l'institution (Q1-5) ;
- B : cadre juridique et déontologie (Q6-9) ;
- C : numérique et statistique publique (Q10-14) ;
- D : sécurité et données personnelles (Q15-17) ;
- E : motivation et mise en situation (Q18-20).

Formuler des réponses courtes (1 à 2 minutes), qui commencent par un fait sourcé, et terminer par une ouverture.

## À retenir

### A. Connaissance de l'institution
1. **« Présentez l'ISPF en deux minutes. »**
   - EPA du Pays créé par la délibération n° 76-50 du 9/07/1976, actif depuis 1980, nom actuel depuis 1999 [S1 ; S2] ;
   - tutelle du MEF ; CA de 8 membres présidé par le ministre de l'économie [S3 ; S4] ;
   - directeur : H. Horatius-Clovis depuis le 15/07/2025 [S8] ;
   - 7 départements, 55 agents au 31/12/2025, environ 690 MF CFP de recettes en 2025 [S1 ; S4] ;
   - missions : indicateurs, enquêtes, comptes et PIB, répertoire compatible Sirene, diffusion, coordination sur demande du Pays [S2].
2. **« Quelle différence entre l'ISPF et l'INSEE ? »**
   - l'ISPF relève du Pays, l'INSEE de l'État ;
   - le RP est de la compétence de l'État : l'INSEE en est responsable, en partenariat avec l'ISPF [S1 ; S12] ;
   - l'INSEE attribue le NIR, l'ISPF relaie ;
   - des cadres INSEE sont détachés à la direction de l'ISPF [S1].
3. **« Quand a lieu le prochain recensement et quel rôle y jouera l'ISPF ? »**
   - collecte du 2/09 au 2/10/2027 (décret n° 2026-994) [S15] ;
   - l'ISPF recrute agents et contrôleurs et assure la cartographie, le traitement et la diffusion ; l'INSEE est responsable.
4. **« Combien d'habitants compte la Polynésie ? »**
   - RP 2022 : 278 786 habitants (population municipale), 283 147 (population totale) [S13] ;
   - estimation au 31/12/2025 : 279 500 (voir ispf-08) ;
   - toujours préciser le concept et la date.
5. **« Qui siège au conseil d'administration ? »** Les ministres de l'économie (président), du tourisme (vice-président) et de la modernisation ; l'APF, le CESEC, la CCISM, l'IEOM, la CPS [S3].

### B. Cadre juridique et déontologie
6. **« La loi de 1951 sur le secret statistique s'applique-t-elle en Polynésie ? »**
   - oui dans son principe, par l'art. 9 (TOM), et elle est visée par l'ISPF et les décrets RP [S10 ; S1 ; S12] ;
   - la spécialité législative limite les modifications postérieures ;
   - pour les enquêtes du Pays, la délibération 76-50 (art. 3-8) organise le visa, l'obligation, le secret et l'amende (contravention de 2e classe) [S2] ;
   - voir ispf-06.
7. **« Qu'est-ce que le secret statistique et quelles en sont les limites ? »**
   - aucune communication des données individuelles ; aucun usage pour un contrôle fiscal ou une répression économique [S2, art. 7] ;
   - règles de diffusion : au moins 3 unités par case, dominance inférieure ou égale à 85 % [S19] ;
   - accès dérogatoire pour la recherche (art. 6 de la loi 1951) [S14].
8. **« Citez les principes fondamentaux de la statistique officielle. »**
   - les 10 principes de l'ONU (1994, AG 68/261 de 2014), désormais cités dans les missions de l'ISPF [S32 ; S2] ;
   - en complément, le Code de bonnes pratiques européen (16 principes, 2017), comme référence [S33].
9. **« Comment garantir l'indépendance professionnelle ? »**
   - méthodes publiques, calendrier de diffusion (IPC le 20 du mois), direction technique INSEE ;
   - limite : pas d'autorité indépendante locale, CA présidé par un ministre (voir ispf-03).

### C. Numérique et statistique publique
10. **« Qu'apporte le numérique à la statistique publique ? »**
    - collecte plus rapide et plus fiable (tablettes depuis 2024, EBF 100 % dématérialisée en 2025) [S4 ; S5] ;
    - exploitation des données administratives (état civil dématérialisé à 70 %) [S4] ;
    - diffusion ouverte ; reproductibilité (code versionné) ; réduction de la charge des répondants.
11. **« Quelle stack connaissez-vous à l'ISPF ? »**
    - selon les fiches de poste : Proxmox, Docker, GitLab, pm2, SQL Server, AD, Debian/Ubuntu/Alpine, Graylog/Grafana/Observium, OPNsense, GLPI/WAPT [S27] ;
    - site Astro et Strapi (observation) [S25] ;
    - SAS et R pour les études ; ArcGIS et QGIS pour le SIG ;
    - dire « d'après les documents publiés ».
12. **« Comment concevriez-vous une application de collecte pour les îles éloignées ? »** (proposition personnelle)
    - mode hors ligne et synchronisation différée ;
    - chiffrement ; authentification forte ;
    - contrôles de saisie ; géolocalisation reliée aux districts du SIG ;
    - suivi de collecte en temps réel ; exports normalisés ;
    - tests sur le terrain.
13. **« Open data : où en est l'ISPF et que proposeriez-vous ? »**
    - 15 jeux sur data.gouv.fr, 0 API ; 111 jeux en « Chiffres détaillés » [S24] ;
    - propositions : API REST/SDMX documentée, formats ouverts (CSV/Parquet), métadonnées DCAT, automatisation des publications, accessibilité RGAA.
14. **« SAS, R ou Python ? »**
    - le contexte : SAS et R sont demandés aux chargés d'études [S26] ;
    - une position équilibrée : accompagner sans imposer, privilégier l'open source pour les coûts et la reproductibilité ;
    - prévoir une phase de double run et la formation des agents ;
    - le développeur fournit l'outillage (dépôts Git, environnements, paquets internes).

### D. Sécurité et données personnelles
15. **« Comment protégez-vous des données confidentielles d'enquête ? »**
    - moindre privilège (AD), cloisonnement, chiffrement, journalisation (Graylog), sauvegardes et PRA [S27] ;
    - pseudonymisation : par exemple, les noms ne sont pas enregistrés dans les fichiers du RP [S15] ;
    - registre des traitements et DPO (dpo@ispf.pf) [S21].
16. **« RGPD et statistique publique : quelles spécificités ? »**
    - pas de droit à l'effacement ni d'opposition pour les traitements statistiques d'intérêt public, selon la page RGPD de l'ISPF [S21] ;
    - finalité statistique, minimisation, durée de conservation, contrôle de la CNIL ;
    - nuance : l'applicabilité juridique du RGPD en PF (PTOM) passe par la loi 78-17 modifiée (point à vérifier, voir DIVERGENCES).
17. **« Que faire en cas de fuite de données ? »** (procédure générique)
    - confiner, évaluer, prévenir le DPO et la direction ;
    - notifier la CNIL si un risque existe ; informer les personnes si le risque est élevé ;
    - analyser la cause, corriger, documenter ;
    - préserver la confiance des répondants, qui conditionne les taux de réponse.

### E. Motivation et mise en situation
18. **« Pourquoi l'ISPF plutôt qu'une DSI ou le privé ? »**
    - le sens : la donnée publique au service des décisions du Pays ;
    - la diversité technique (collecte, bases, SIG, web, sécurité) ;
    - une petite équipe où l'on a de l'impact ;
    - l'actualité : RP 2027, exploitation de l'EBF 2025-2026, exigence Sirene ;
    - l'éthique du secret.
19. **« Vos trois priorités pour vos six premiers mois ? »** (proposition personnelle)
    - un diagnostic du SI et des dettes techniques, avec documentation ;
    - la contribution aux outils de collecte du RP 2027 et de l'enquête emploi ;
    - un premier livrable visible : automatiser une diffusion open data, ou un prototype d'API.
20. **« Un chef de département vous demande en urgence d'extraire des données individuelles pour un ministère. Que faites-vous ? »**
    - rappeler le secret statistique (art. 7 de la délibération 76-50) et l'art. 226-13 du code pénal [S2] ;
    - remonter à la hiérarchie et au DPO ;
    - proposer des agrégats respectant les seuils, ou une procédure légale d'accès (recherche) ;
    - ne jamais transmettre de fichier nominatif hors cadre ;
    - tracer la demande.

## Mécanismes et liens entre institutions
Fil rouge à tenir dans l'entretien : **la confiance**. Les répondants font confiance au secret. Les décideurs font confiance à la qualité. Le public fait confiance à l'accès égal. Le développeur garantit techniquement les trois.

## Dates / chiffres clés
| Élément à citer | Valeur | Source |
|---|---|---|
| Création | délib. 76-50 du 9/07/1976 | S2 |
| Directeur | H. Horatius-Clovis (15/07/2025) | S8 |
| Agents | 55 (31/12/2025) | S4 |
| RP 2022 | 278 786 (municipale) | S13 |
| RP 2027 | 2/09 - 2/10/2027 | S15 |
| data.gouv.fr | 15 jeux, 0 API | S24 |

## Pièges et confusions fréquentes
- Ne jamais présenter ces questions comme « tombées les années précédentes ».
- Éviter les affirmations techniques non sourcées (logiciel CAPI précis, usage de Python, cloud public).
- Ne pas confondre la population du RP et l'estimation annuelle ; ne pas dire « l'ISPF réalise le recensement » sans nuance.

## Angles d'entretien de jury
Préparer pour chaque question une version de 30 secondes et une version de 2 minutes, et s'entraîner aux relances : « Pouvez-vous préciser la source ? », « Et en Polynésie spécifiquement ? ».
