# 05 — Comment le Pays décide : lois du pays, budget, contrôles

> En une phrase : l'assemblée vote des lois du pays, que le Conseil d'État peut contrôler avant leur entrée en vigueur, et un budget que le Président exécute ; l'argent public est surveillé avant la dépense (contrôleur des dépenses engagées), au paiement (comptable public) et après (chambre territoriale des comptes, juge).

**Durée** : 15 min · **Prérequis** : modules 02 et 04 · **Fiches pour approfondir** : inst-05, inst-07, adm-11, adm-12 (et inst-03, inst-04 pour le budget)

---

## Pourquoi c'est important (pour le concours et pour toi à l'ISPF)

Le budget non voté au 31 mars est une question tombée aux annales (→ ann-03). « Une loi du pays est-elle une loi ? » est une question classique de jury (→ inst-05). Et c'est ton quotidien :
- les règles de l'ISPF sont dans une **délibération** de l'assemblée et des **arrêtés en conseil des ministres** (→ ispf-02) ;
- un achat informatique passe par la **commande publique**, le **contrôle des dépenses engagées** et le **comptable public** (→ adm-11, adm-12) ;
- certains actes de ton directeur sont transmis au **haut-commissaire** (→ inst-07).

Le module 04 explique la hiérarchie des normes et les recours devant le juge. Ici, on voit comment ces règles s'appliquent aux décisions du Pays.

---

## L'idée générale (analogie + schéma)

**Analogie de départ.** Une loi du pays ressemble à une loi votée par le Parlement : elle porte sur les mêmes sujets (impôts, droit du travail, sanctions…). **Limite** : juridiquement, ce n'est **pas une loi**. C'est un acte d'une collectivité, donc un acte administratif, contrôlé par le **Conseil d'État** et non par le Conseil constitutionnel (→ inst-05).

**Analogie de développeur.** Pense à une *pull request* :
- l'assemblée l'approuve (le vote) ;
- une période de revue s'ouvre, pendant laquelle des acteurs désignés peuvent bloquer (nouvelle lecture, recours) ;
- le Conseil d'État joue le rôle de la CI : il vérifie la conformité aux règles supérieures, pas la qualité du choix politique ;
- la promulgation est la mise en production.

**Limite** : pour les lois du pays **fiscales**, c'est l'inverse. On déploie d'abord, et le contrôle vient après (→ inst-05).

```
 CONSEIL DES MINISTRES arrête le projet       (ou proposition de représentants)
        │
        ▼
 CESEC : avis obligatoire si le texte est économique ou social
        │
        ▼
 ASSEMBLÉE : rapport, commission, vote à la MAJORITÉ DES MEMBRES (29 sur 57)
        │
        ├── 8 jours : nouvelle lecture possible (haut-commissaire ou conseil des ministres)
        ▼
 PUBLICATION au JOPF « pour information » → recours possible au CONSEIL D'ÉTAT
        │   15 jours : haut-commissaire, Président de la PF, président de l'APF, 6 représentants
        │   1 mois   : toute personne qui a un intérêt à agir
        ▼
 CONSEIL D'ÉTAT : statue en 3 mois
        │   disposition illégale et inséparable → le texte ne peut pas être promulgué
        │   disposition illégale mais séparable → seule cette disposition est retirée
        ▼
 PRÉSIDENT DE LA PF : promulgue sous 10 jours → JOPF → la loi du pays s'applique
        │
        ▼
 Ensuite : plus de recours direct ; seule reste l'exception d'illégalité
```

(→ inst-05)

---

## Les notions clés

### 1. Les quatre familles d'actes du Pays
- **Définition** : selon l'auteur et la matière, on distingue (→ inst-05) :
  - la **loi du pays** : vote de l'assemblée dans le domaine de la loi ;
  - la **délibération** : vote de l'assemblée (ou de sa commission permanente) sur les autres matières ;
  - l'**arrêté en conseil des ministres (ACM)** : décision collective du gouvernement, qui applique les lois du pays ou porte sur ses matières propres ;
  - les **arrêtés** du Président et des ministres.
- Tous sont publiés au **Journal officiel de la PF (JOPF)**, diffusé en ligne par **LexPol**. La publication électronique a la même valeur que le papier (→ inst-05).
- **Exemple** : l'ISPF a été créé par une délibération de 1976 ; son organisation relève de l'arrêté n° 770 CM ; son programme d'enquêtes 2026 a été rendu exécutoire par un ACM (→ ispf-02, ispf-03).
- **Piège** : apprends à lire les références : « AT » = Assemblée territoriale (avant 1996), « APF » = assemblée de la PF, « LP » = loi du pays, « CM » = arrêté en conseil des ministres (→ adm-01).

### 2. Ce qui relève d'une loi du pays
- **Définition** : la loi du pays intervient dans le **domaine de la loi**. Elle porte soit sur une compétence du Pays, soit sur la participation du Pays aux compétences de l'État (→ inst-05).
- **Exemples tirés du statut** : mesures en faveur de l'**emploi local** ; **amendes**, et peines de prison à condition qu'une loi de l'État les homologue ; concours financier du Pays aux communes ; fiscalité (→ inst-02, inst-05, inst-08). Le statut de la fonction publique, le code des finances publiques et le code des marchés publics sont modifiés ou créés par lois du pays (→ adm-01, adm-11, adm-12).
- **Cas ISPF** : rendre obligatoire, sous peine d'amende, la réponse à une enquête touche aux obligations et aux sanctions : c'est le domaine de la loi du pays. Arrêter le **programme statistique annuel** relève d'un ACM (→ inst-05).
- **Le déclassement** : le mot désigne deux mécanismes, qui servent tous deux à remettre un texte « à sa place ».
  - **Entre actes du Pays** : si le Conseil d'État constate qu'une disposition d'une loi du pays ne relève pas du domaine de la loi, elle peut ensuite être modifiée par l'autorité normalement compétente, par exemple le conseil des ministres. Le Président de la PF, le président de l'APF ou le ministre de l'outre-mer peuvent le saisir (→ inst-05).
  - **Entre l'État et le Pays** : si une loi de l'État postérieure empiète sur une compétence du Pays, l'assemblée peut la modifier après un **constat du Conseil constitutionnel** (→ inst-02).
  - **Analogie** : un fichier rangé dans le mauvais dépôt. On ne le supprime pas, on rend la main à l'équipe propriétaire.
- **Loi du pays et loi de l'État** : ce n'est pas une hiérarchie (la loi de l'État au-dessus), c'est un **partage de compétences**. Chacune agit dans son domaine. Au-dessus de la loi du pays : Constitution, lois organiques, engagements internationaux, principes généraux du droit. En dessous : les arrêtés en conseil des ministres, qui en sont les règlements d'application (→ inst-05, inst-02 ; hiérarchie détaillée au module 04).

### 3. Le vote et le contrôle du Conseil d'État
- **Majorité** : une loi du pays est adoptée « à la majorité des **membres** qui la composent », soit **29 voix sur 57**, quel que soit le nombre de présents (→ inst-05). Avec 40 présents, 25 voix pour ne suffisent pas.
- **Ce que vérifie le Conseil d'État** : la conformité à la **Constitution**, aux **lois organiques**, aux **engagements internationaux** et aux **principes généraux du droit** (règles non écrites dégagées par le juge). Il suit la procédure du recours pour excès de pouvoir (→ inst-05 ; voir module 04).
- **Pourquoi le Conseil d'État ?** L'**article 74 de la Constitution** confie à ce juge le contrôle des actes de l'assemblée pris dans le domaine de la loi. Le Parlement reste seul détenteur du pouvoir législatif (→ inst-05).
- **Piège** : le Conseil d'État ne contrôle **pas** la conformité aux lois ordinaires de l'État. Dans ces matières, l'État n'est pas compétent (→ inst-05). Et la saisine politique demande **6 représentants**, pas un tiers de l'assemblée.

### 4. Après la promulgation, et le cas des lois fiscales
- **Après promulgation**, aucun recours direct n'est possible. Il reste l'**exception d'illégalité** : au cours d'un procès, une partie soutient que la loi du pays appliquée est illégale. Si le moyen est sérieux, le juge renvoie la question au Conseil d'État, qui statue en 3 mois. C'est l'équivalent local de la QPC (→ inst-05).
- **Lois du pays fiscales** : elles sont promulguées **au plus tard le lendemain de leur adoption**. Le recours au Conseil d'État n'est ouvert qu'**après** (15 jours ou 1 mois), et le juge peut alors annuler les dispositions illégales (→ inst-05).
- **Pourquoi cette inversion ?** Les fiches ne le disent pas. Une explication plausible : ces lois entrent en vigueur au 1er janvier suivant si le budget est adopté, et un contrôle préalable de plusieurs mois retarderait la ressource (déduction à partir de → inst-05).
- **Piège** : une loi du pays promulguée ne s'attaque pas devant le tribunal administratif (→ inst-05).

### 5. Le budget : qui décide, qui dépense, qui paie
- **Le problème résolu** : celui qui décide d'une dépense ne doit pas être celui qui paie. C'est la **séparation ordonnateur / comptable** (→ adm-11).
  - L'**ordonnateur** engage la dépense, la liquide (calcule le montant dû) et ordonne le paiement. Pour le Pays, c'est le **Président** ; pour un établissement public, son **directeur** (→ inst-03, ispf-03).
  - Le **comptable public** contrôle et paie. Pour le Pays, c'est le **payeur de la PF**, un agent de l'**État** (DGFiP) (→ adm-11).
- **Analogie** : c'est la séparation des tâches en sécurité informatique. Celui qui demande un droit d'accès n'est pas celui qui le valide.
- **Le cycle** : le Président dépose le projet **au plus tard le 15 novembre** ; l'assemblée vote le **budget primitif** de l'année N en N-1, **en équilibre réel** ; des **collectifs budgétaires** le modifient en cours d'année ; le **compte administratif** retrace l'exécution en N+1 (→ inst-04, adm-11).
- **Le cadre** : depuis le 1er juin 2025, le **code des finances publiques de la PF** (loi du pays n° 2025-2) rassemble ces règles. Les règles comptables métropolitaines (M57, LOLF) ne s'appliquent pas (→ adm-11).
- **Ordre de grandeur** : budget général 2026 de **238,72 milliards F CFP** (→ adm-11).

### 6. Quand le budget bloque
- **Au 1er janvier, aucun budget n'est exécutoire** : le Président peut engager les dépenses de fonctionnement dans la limite du budget de l'année précédente (→ inst-03). Les salaires, qui sont des dépenses de fonctionnement, peuvent donc continuer d'être payés : c'est la **continuité du service public** (déduction à partir de → inst-03, adm-10).
- **Au 31 mars, le budget n'est ni adopté ni rejeté** : le **haut-commissaire saisit la chambre territoriale des comptes (CTC)**. Elle formule des propositions **sous un mois**, puis le haut-commissaire **règle lui-même le budget** (→ inst-03, inst-07).
- **Le budget est rejeté** : c'est un autre mécanisme, l'engagement de responsabilité de l'art. 156-1 et la motion de renvoi (module 02, → inst-03).
- **Une dépense obligatoire est omise ou sous-dotée** : la CTC intervient (→ inst-07, qui ne cite que l'omission ; le cas « insuffisamment dotée » vient de l'énoncé d'annale → ann-03). Exemple de dépense obligatoire : la dotation du CESEC (→ inst-06).
- **Piège** : la **CTC n'est pas la Cour des comptes**. C'est la juridiction financière locale. Elle juge les comptes des comptables, examine la gestion (y compris des établissements publics comme l'ISPF) et intervient dans ces blocages budgétaires (→ inst-07, adm-09).

### 7. La commande publique en bref
- **Définition** : les achats du Pays, de ses établissements publics et des communes suivent le **code polynésien des marchés publics (CPMP)**, créé par la loi du pays n° 2017-14 (→ adm-12). Les seuils sont en F CFP.
- **Les seuils à connaître** (hors taxes) (→ adm-12) :
  - **procédure formalisée** (appel d'offres…) au-delà de **35 millions F CFP** pour le Pays et ses établissements publics, **20 millions** pour les communes ;
  - **procédure adaptée (MAPA)**, dont l'acheteur fixe lui-même la publicité, au-dessus de **8 millions** et sous le seuil formalisé.
- **Exemple** : l'ISPF veut une licence logicielle de 12 millions : MAPA possible, avec le cahier des clauses spécifique à l'informatique (CCAG-TIC). Il faut estimer le besoin global, maintenance comprise (→ adm-12).
- **Piège** : le code de la commande publique métropolitain et les directives européennes ne s'appliquent pas. Le **fractionnement**, qui consiste à découper un achat pour passer sous un seuil, est irrégulier. Le contrôleur des dépenses engagées le détecte (→ adm-12).

---

## Comment les pièces s'emboîtent : le parcours d'un achat de serveur à l'ISPF

1. **Les crédits** sont inscrits au budget de l'ISPF, voté par son conseil d'administration et rendu exécutoire par un ACM (→ adm-11, ispf-02).
2. **Le besoin** est estimé dans sa globalité, et la procédure choisie selon le montant (→ adm-12).
3. **L'engagement** est visé par le contrôleur des dépenses engagées, applicable aux établissements publics administratifs du Pays (→ adm-11).
4. **Le marché** est attribué puis notifié. Au-dessus des seuils formalisés, il est transmis au haut-commissaire (→ inst-07).
5. **La livraison** est constatée (« service fait »), le directeur liquide et ordonne le paiement (→ adm-11, ispf-03).
6. **Le comptable** contrôle puis paie le fournisseur (→ adm-11).

**Qui contrôle quoi, et quand :**

| Contrôleur | Moment | Ce qu'il fait | Peut-il annuler ? |
|---|---|---|---|
| Contrôleur des dépenses engagées (Pays) | avant l'engagement | vise : crédits disponibles, régularité, commande publique, conflits d'intérêts | non ; on peut passer outre son refus (→ adm-11) |
| Comptable public | au paiement | contrôle puis paie | non ; il contrôle avant de payer (→ adm-11) |
| Haut-commissaire (État) | après transmission, 2 mois | défère au juge | non, seul le juge annule (→ inst-07) |
| Tribunal administratif | sur recours | juge les actes et les contrats | oui (→ inst-07) |
| Conseil d'État | avant promulgation | juge les lois du pays | oui (→ inst-05) |
| CTC | après, et en cas de blocage budgétaire | juge les comptes, examine la gestion | elle juge les comptes et fait des propositions (→ inst-07) |
| Assemblée (CCBF) | en continu | contrôle politique | non (→ inst-04) |

En 2025, le contrôleur des dépenses engagées a traité environ **90 000 dossiers**, avec **24 refus de visa** (→ adm-11).

**Contester un texte de l'assemblée : délibération ou loi du pays ?** Le module 04 traite le recours contre une délibération. Le jury relance souvent : « Et si c'était une loi du pays ? »

| | Délibération (acte administratif) | Loi du pays |
|---|---|---|
| Juge | **tribunal administratif** de la PF (→ inst-05) | **Conseil d'État**, en premier et dernier ressort (→ inst-05) |
| Moment | après l'entrée en vigueur : l'acte s'applique dès sa transmission au haut-commissaire (→ inst-05) | **avant la promulgation** : le texte n'est pas encore applicable (→ inst-05) |
| Qui agit, et dans quel délai | toute personne ayant intérêt, par recours pour excès de pouvoir (délai : module 04) ; le haut-commissaire, dans les **2 mois** de la transmission ; un particulier peut lui demander d'agir (déféré provoqué) (→ inst-07) | autorités (haut-commissaire, Président de la PF, président de l'APF, 6 représentants) : **15 jours** ; toute personne ayant intérêt : **1 mois** (→ inst-05) |
| Suspension | possible en cas de doute sérieux (→ inst-07) | sans objet : le texte n'est pas promulgué tant que le juge n'a pas statué ou que 3 mois ne sont pas écoulés (→ inst-05) |
| Question de compétence État / Pays | le tribunal renvoie pour avis au Conseil d'État (→ inst-07) | le Conseil d'État contrôle directement le respect de la loi organique, qui fixe ce partage (→ inst-05) |
| Après le délai | voir module 04 | plus de recours direct ; seule l'exception d'illégalité, renvoyée au Conseil d'État (→ inst-05) |

**Exemple** : une association conteste une délibération publiée il y a trois semaines : elle saisit le tribunal administratif, ou demande au haut-commissaire de le faire. Si le texte était une loi du pays déjà promulguée, plus aucun recours direct ne serait possible ; avant promulgation, elle aurait eu un mois pour saisir le Conseil d'État.

---

## Les 10 choses à savoir par cœur (et seulement 10)

1. Une loi du pays est adoptée à la **majorité des membres** : **29 sur 57** (→ inst-05).
2. Nouvelle lecture possible dans les **8 jours** ; recours au Conseil d'État en **15 jours** (autorités, dont 6 représentants) ou **1 mois** (particuliers) (→ inst-05).
3. Le Conseil d'État statue en **3 mois**, au regard de la Constitution, des lois organiques, des engagements internationaux et des principes généraux du droit. Il ne contrôle **pas** la conformité aux lois ordinaires (→ inst-05).
4. Le Président **promulgue sous 10 jours**. Ensuite, seule reste l'**exception d'illégalité**, renvoyée au Conseil d'État (→ inst-05).
5. Lois du pays **fiscales** : promulguées au plus tard **le lendemain**, contrôle après (→ inst-05).
6. Une loi du pays n'est **pas une loi** : c'est un acte administratif à régime contentieux spécial (**art. 74 de la Constitution**) (→ inst-05).
7. Budget déposé au plus tard le **15 novembre**, voté **en équilibre réel** ; **ordonnateur** (Président) distinct du **comptable** (payeur, agent de l'État) (→ inst-04, adm-11).
8. Budget **non voté au 31 mars** : haut-commissaire → **CTC** (propositions sous 1 mois) → le haut-commissaire **règle le budget**. Budget **rejeté** : art. 156-1 (→ inst-03, inst-07).
9. **CTC ≠ Cour des comptes** ; le **contrôleur des dépenses engagées** contrôle **avant** l'engagement (→ inst-07, adm-11).
10. **CPMP** : procédure formalisée au-delà de **35 millions F CFP HT** pour le Pays et ses établissements publics ; MAPA au-dessus de 8 millions ; pas de fractionnement (→ adm-12).

---

## Teste-toi

**1. 40 représentants sont présents : 25 votent pour une loi du pays, 15 contre. Est-elle adoptée ?**
<details><summary>Réponse</summary>
Non. Il faut la majorité des membres qui composent l'assemblée, soit 29 voix, et non la majorité des présents. Les absents pèsent donc comme des voix contre (→ inst-05).
</details>

**2. Pourquoi le Conseil d'État ne vérifie-t-il pas qu'une loi du pays respecte les lois ordinaires de l'État ?**
<details><summary>Réponse</summary>
Parce que la loi du pays intervient dans un domaine où le Pays est compétent et l'État ne l'est pas. Le juge vérifie seulement le respect des normes qui s'imposent au Pays : Constitution, lois organiques, engagements internationaux et principes généraux du droit (→ inst-05).
</details>

**3. En 2027, une entreprise subit l'application d'une loi du pays promulguée en 2025 qu'elle juge illégale. Que peut-elle faire ?**
<details><summary>Réponse</summary>
Elle ne peut plus l'attaquer directement. Dans le procès qui l'oppose à l'administration, elle soulève l'exception d'illégalité ; si le moyen est sérieux, le juge renvoie la question au Conseil d'État, qui statue en 3 mois (→ inst-05).
</details>

**4. Le 15 avril, l'assemblée n'a toujours pas voté le budget. Les agents de l'ISPF sont-ils payés ? Que se passe-t-il ensuite ?**
<details><summary>Réponse</summary>
Depuis le 1er janvier, le Président peut engager les dépenses de fonctionnement dans la limite du budget précédent : la continuité est assurée. Comme le 31 mars est passé, le haut-commissaire saisit la CTC, qui fait des propositions sous un mois, puis il règle lui-même le budget (→ inst-03, inst-07).
</details>

**5. Ton directeur te demande de découper un besoin de 50 millions F CFP en commandes de 10 millions. Pourquoi refuser ?**
<details><summary>Réponse</summary>
C'est un fractionnement destiné à échapper à la procédure formalisée (seuil de 35 millions) : il est irrégulier, et le contrôleur des dépenses engagées le détecte. Il expose aussi au délit de favoritisme. Tu argumentes par écrit et tu gardes la trace (→ adm-12, adm-14).
</details>

---

## À l'oral

**Question 1 : « Une loi du pays est-elle une loi ? »**
- **Accroche** : elle en a le nom et le domaine, pas la nature.
- **Idée 1** : elle intervient dans le domaine de la loi (impôts, emploi local, sanctions), votée à la majorité absolue des membres de l'assemblée.
- **Idée 2** : seul le Parlement fait la loi. La loi du pays reste l'acte d'une collectivité, contrôlé par le Conseil d'État en vertu de l'article 74 de la Constitution, y compris au regard des principes généraux du droit.
- **Exemple** : le code des finances publiques de la PF a été créé par la loi du pays n° 2025-2.
- **Ouverture** : ce contrôle préalable sécurise les textes, mais il retarde leur entrée en vigueur ; c'est pourquoi les lois fiscales suivent une procédure inverse.

**Question 2 : « Que se passe-t-il si le budget du Pays n'est pas voté au 31 mars ? »**
- **Accroche** : le statut prévoit un filet de sécurité pour que le service public continue.
- **Idée 1** : dès le 1er janvier, le Président peut engager les dépenses de fonctionnement dans la limite de l'année précédente.
- **Idée 2** : au 31 mars, le haut-commissaire saisit la CTC, qui propose sous un mois ; le haut-commissaire règle alors le budget. Un budget rejeté relève d'un autre mécanisme, l'art. 156-1.
- **Exemple** : en 2026, le gouvernement minoritaire a utilisé l'art. 156-1 pour son collectif budgétaire, validé par le Conseil d'État le 13 novembre 2026 (→ inst-07, inst-09).
- **Ouverture** : pour une dépense obligatoire omise, la CTC intervient aussi. L'État n'a pas de tutelle, mais il garantit la continuité.

---

## Ce que ce module ne couvre pas / à approfondir

- Hiérarchie des normes, recours pour excès de pouvoir, principes généraux du droit : module 04.
- Absent ou incomplet dans les fiches : la définition précise de l'« équilibre réel » ; le déroulé exact de la procédure de l'art. 185-4 (dépense obligatoire) ; le décret d'approbation et la ratification des lois du pays prises au titre de la participation aux compétences de l'État (seulement mentionnés, → inst-05) ; la raison officielle de la procédure inversée des lois fiscales ; la possibilité pour le Pays de modifier les textes de l'État antérieurs à 2004 dans les matières devenues locales (art. 11, citée par le quiz q059 mais absente des fiches) ; le délai du recours pour excès de pouvoir d'un particulier contre une délibération (module 04).
- Seuil de dispense de mise en concurrence : incohérence entre 3 et 8 millions F CFP dans la source (→ adm-12, DIVERGENCES).
- Le livre IV du code des finances publiques (responsabilité des gestionnaires) reste à compléter (→ adm-11).
