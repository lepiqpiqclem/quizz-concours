# 04 — Notions de droit public : normes, lois applicables, actes et recours

> En une phrase : en PF, chaque texte doit respecter ceux du dessus, le droit de l'État ne s'applique en principe que s'il le dit expressément, et tout acte du Pays peut être porté devant un juge, le plus souvent le tribunal administratif.

**Durée** : 15 min · **Prérequis** : modules 00, 02 et 03 · **Fiches pour approfondir** : dp-01, dp-02, dp-03, inst-05, inst-07, ref-01

---

## Pourquoi c'est important (pour le concours et pour toi à l'ISPF)

Le jury attend trois réflexes de tout agent public : savoir **quel texte s'applique**, savoir **qui peut le contester** et **devant qui**. Le quiz teste ces réflexes avec des cas pratiques.

Pour un développeur, c'est très concret. Une loi nationale sur les données change : s'applique-t-elle à ton application ? Une décision du directeur de l'ISPF n'a pas été transmise au haut-commissaire : est-elle en vigueur ? Ce module te donne la méthode (→ dp-02, inst-07).

---

## L'idée générale (analogie + schéma)

**Analogie de développeur.** La hiérarchie des normes ressemble à une chaîne de validation. Chaque texte est validé contre les textes du niveau supérieur ; s'il les contredit, il est invalide, et c'est un **juge** qui le constate. **Limite** : en PF, ce n'est pas une pile unique mais **deux colonnes**. L'État et le Pays ont chacun leurs matières, et la loi de l'État ne « bat » pas la loi du pays : elle s'applique ailleurs (→ dp-01).

```
 NIVEAU                                                QUI CONTRÔLE ?
 ┌───────────────────────────────────────────────┐
 │ 1. Constitution (art. 74 pour la PF)          │
 │ 2. Engagements internationaux                 │
 │ 3. Loi organique de 2004 (le statut)          │ ◄── Conseil constitutionnel
 └──────────────────────┬────────────────────────┘
          ┌─────────────┴──────────────┐
          ▼                            ▼
 ┌──────────────────────┐   ┌──────────────────────────────┐
 │ MATIÈRES DE L'ÉTAT   │   │ MATIÈRES DU PAYS             │
 │ 4a. lois, ordonnances│   │ 4b. LOIS DU PAYS            ◄├── Conseil d'État
 │     décrets          │   │ 5. délibérations de l'APF   ◄├──┐
 │ applicables en PF    │   │ 6. arrêtés en conseil des    │  │ Tribunal
 │ seulement avec une   │   │    ministres                ◄├──┤ administratif
 │ MENTION EXPRESSE     │   │ 7. arrêtés du Président,     │  │ de la PF
 │ (ou de plein droit)  │   │    des ministres            ◄├──┤ (saisi par toute
 └──────────────────────┘   │ 8. actes des établissements  │  │ personne intéressée
                            │    publics, dont l'ISPF     ◄├──┘ ou par le HC)
                            └──────────────────────────────┘
   Entre 4a et 4b : pas de hiérarchie, une RÉPARTITION de compétences
```

(→ dp-01, dp-03, inst-07)

---

## Les notions clés

### 1. La hiérarchie des normes en PF
- **Définition** : une **norme** est une règle de droit écrite (Constitution, loi, arrêté…). La hiérarchie impose que chaque norme respecte celles qui sont au-dessus d'elle (→ dp-01).
- **L'ordre en PF** : Constitution > engagements internationaux > loi organique statutaire > (dans les matières du Pays) **lois du pays** > **délibérations** de l'assemblée > **arrêtés en conseil des ministres** > arrêtés du Président et des ministres > actes des établissements publics (→ dp-01).
- **Exemple** : une délibération de l'assemblée contraire à une loi du pays est illégale, et le tribunal administratif peut l'annuler. Une loi du pays contraire à la loi organique est censurée par le Conseil d'État (→ dp-01).
- **Piège** : les engagements internationaux sont **au-dessus** de la loi organique, juste sous la Constitution (→ dp-01).

### 2. Loi de l'État et loi du pays : deux colonnes, pas un empilement
- **Définition** : une **loi du pays** est un acte de l'assemblée de la PF, pris dans le domaine de la loi et contrôlé par le **Conseil d'État** (→ inst-05).
- **Ce qui la contrôle** : la Constitution, les lois organiques, les engagements internationaux et les **principes généraux du droit (PGD)**, des règles que le juge impose à l'administration. Elle n'est **pas** contrôlée au regard des lois ordinaires de l'État, car elle intervient là où l'État n'est pas compétent (→ dp-01).
- **Les conflits de frontière** (→ dp-01) :
  - une loi de l'État **postérieure à 2004** qui empiète sur une matière du Pays peut être modifiée par l'assemblée, après constat du **Conseil constitutionnel** ;
  - un texte de l'État **antérieur à 2004**, dans une matière devenue locale, peut être modifié ou abrogé par le Pays.
- **Exemple** : le code du travail de la PF est une loi du pays. Le code du travail national ne s'y applique pas, car le droit du travail relève du Pays (→ dp-02).
- **Piège** : soumise aux PGD comme un acte administratif, la loi du pays n'est pas une « loi » au sens strict. C'est un acte de collectivité au régime contentieux spécial (doctrine majoritaire, → dp-01, inst-05). Son circuit d'adoption et de contrôle : module 05.

### 3. La spécialité législative
- **Le problème résolu** : le Parlement vote des lois pour toute la France. Il faut décider, texte par texte, si elles valent aussi en PF, où les règles locales diffèrent (→ dp-02).
- **Définition** : selon l'**article 74 de la Constitution** et l'**article 7 de la loi organique**, dans les matières de l'État, un texte ne s'applique en PF que s'il comporte une **mention expresse**, par exemple « Le présent article est applicable en Polynésie française » (→ dp-02).
- **Les exceptions de plein droit** (applicables sans mention) : les textes sur les pouvoirs publics et les juridictions nationales, la **CNIL**, la défense, le domaine de l'État, la nationalité et l'état des personnes, les agents de l'État, la **procédure devant le juge administratif**, les droits des citoyens face aux administrations de l'État et des communes, la lutte anti-blanchiment, ainsi que les textes destinés à régir tout le territoire (→ dp-02).
- **Comparaison** : à La Réunion (article 73), c'est l'inverse : les lois s'appliquent de plein droit, c'est l'**identité législative** (→ inst-01, ref-01).
- **Exemple** : le Gouvernement peut étendre et adapter des textes nationaux par **ordonnance**, après avis de l'assemblée de la PF. Ainsi, l'ordonnance du 3 juin 2026 adapte le code général des collectivités territoriales (CGCT) applicable en PF (→ dp-02).
- **Pièges** (→ dp-02) :
  - spécialité ne veut pas dire incompétence : l'État reste compétent, mais il doit **étendre** ses textes ;
  - dans les matières du Pays (fiscalité, travail…), un texte national est **sans objet**, même avec une mention.

### 4. La méthode : « cette loi nationale s'applique-t-elle à mon application ? »
- **Étape 1. La matière** : relève-t-elle de l'État (liste fermée, module 03) ? Si elle relève du Pays, le texte national est inapplicable ; cherche la loi du pays ou la délibération sur **LexPol** (→ dp-02).
- **Étape 2. La mention** : si la matière relève de l'État, le texte porte-t-il une mention expresse, ou entre-t-il dans une exception de plein droit ? (→ dp-02)
- **Étape 3. La version** : un texte étendu s'applique dans la rédaction visée par la mention. Les modifications ultérieures ne s'appliquent que si elles sont étendues à leur tour : on parle de **cristallisation** (→ dp-02).
- **Étape 4. L'entrée en vigueur** : à la date fixée ou le 10e jour après publication au Journal officiel de la République (JORF) ; publication pour information au **JOPF** (→ dp-02).
- **Analogie** : la cristallisation, c'est une dépendance **épinglée** à une version (*pinned*). La mise à jour en amont ne t'arrive que si quelqu'un relève explicitement la version.
- **Exemple ISPF** : le **RGPD** européen ne s'applique pas en PF, qui est hors du territoire de l'Union. La loi « Informatique et libertés » s'y applique selon son article relatif à l'outre-mer, et la **CNIL** y est compétente (→ dp-02).

### 5. L'acte administratif : réglementaire ou individuel
- **Définition** : un **acte administratif unilatéral** est une décision prise seule par une autorité administrative, qui modifie le droit. Il est **réglementaire** s'il vise tout le monde de façon impersonnelle, **individuel** s'il désigne nommément son destinataire (→ dp-03).
- **Exemples PF** : un arrêté en conseil des ministres fixant les modalités d'un concours est réglementaire ; l'arrêté qui nomme le lauréat est individuel (→ dp-03).
- **Quand devient-il exécutoire ?** (c'est-à-dire applicable) : dès sa **publication** s'il est réglementaire, dès sa **notification** s'il est individuel. Pour les actes importants (actes réglementaires, nominations, licenciements, marchés au-dessus des seuils…), il faut en plus la **transmission au haut-commissaire** (→ dp-03, inst-07).
- **Exemple ISPF** : les actes réglementaires du directeur, les délibérations du conseil d'administration, les nominations et licenciements, les gros marchés sont transmis au haut-commissaire par le directeur (→ inst-07).
- **Pièges** : un acte de la liste **non transmis** n'est pas exécutoire (→ inst-07). Les actes de **droit privé** du Pays ne suivent pas ce régime (→ dp-03).

### 6. Le juge et les recours
- **Les juges** : le **tribunal administratif (TA) de la Polynésie française** juge les actes administratifs du Pays, des communes et de l'État en PF. Le **Conseil d'État** juge les lois du pays, les élections territoriales et les motions (→ dp-03, inst-07).
- **Le recours pour excès de pouvoir (REP)** : toute personne qui a un **intérêt à agir** (qui est concernée par l'acte) peut demander au TA d'**annuler** un acte illégal, dans un délai de **2 mois** (→ dp-03).
- **Pourquoi on gagne un REP** (les « cas d'ouverture », → dp-03) :
  - **légalité externe** : incompétence de l'auteur, vice de forme, vice de procédure (par exemple un avis obligatoire du CESEC qui manque) ;
  - **légalité interne** : violation d'une règle supérieure, erreur de droit ou de fait, erreur d'appréciation, détournement de pouvoir.
- **Les autres voies** (→ dp-03, inst-07) :
  - le **référé-suspension**, une procédure d'urgence, suspend l'acte en attendant le jugement ;
  - le **déféré** : le haut-commissaire saisit le TA dans les 2 mois de la transmission ;
  - le **déféré provoqué** : une personne lésée demande au haut-commissaire de saisir le juge ;
  - le **renvoi pour avis** : si le litige porte sur la répartition des compétences, le TA consulte le Conseil d'État.
- **Exemple** : un agent licencié par la PF conteste la décision devant le TA de la PF (→ inst-07).
- **Piège** : le REP est un recours **objectif** qui ne fait qu'annuler. Pour obtenir de l'argent (une indemnisation), il faut un recours de **plein contentieux** (→ dp-03).

---

## Comment les pièces s'emboîtent : le cas d'une délibération contestée

Une association juge illégale une délibération de l'assemblée publiée il y a trois semaines (→ dp-03, inst-07).

1. **Qualifier l'acte** : une délibération n'est pas une loi du pays. C'est un acte administratif, donc le juge est le **TA de la PF**.
2. **Vérifier le délai** : 2 mois depuis la publication. Trois semaines se sont écoulées : il reste un peu plus d'un mois.
3. **Choisir les voies** : un REP (l'association doit justifier d'un intérêt à agir), éventuellement avec un référé-suspension. En parallèle, elle peut demander au haut-commissaire un déféré provoqué.
4. **Trouver les moyens** : incompétence (matière de l'État ou du conseil des ministres), vice de procédure, illégalité interne. Une délibération prise hors session ou hors du lieu des séances est même **nulle**.
5. **Si la question touche à la répartition des compétences** : le TA renvoie pour avis au Conseil d'État.

**Et si c'était une loi du pays ?** Le recours irait devant le **Conseil d'État**, dans des délais courts, **avant** la promulgation. Après la promulgation, aucun recours direct n'est possible (→ inst-05). Le détail est au module 05.

---

## Les 10 choses à savoir par cœur (et seulement 10)

1. Ordre : **Constitution > engagements internationaux > loi organique > lois du pays > délibérations > arrêtés en conseil des ministres > autres arrêtés** (→ dp-01).
2. Loi de l'État et loi du pays : **répartition de compétences**, pas hiérarchie (→ dp-01).
3. La loi du pays est contrôlée par le **Conseil d'État** au regard de la Constitution, des lois organiques, des engagements internationaux et des **PGD** (→ dp-01).
4. **Spécialité législative** (art. 74 C, art. 7 LO) : un texte de l'État s'applique en PF seulement avec une **mention expresse** (→ dp-02).
5. **De plein droit** sans mention : notamment la **CNIL** et la **procédure administrative contentieuse** (→ dp-02).
6. Dans les matières du Pays (travail, fiscalité), le texte national est **sans objet** (→ dp-02).
7. **Cristallisation** : un texte étendu s'applique dans la version visée (→ dp-02).
8. Acte **réglementaire** : exécutoire à la publication ; **individuel** : à la notification ; plus la **transmission au haut-commissaire** pour les actes importants (→ dp-03).
9. **REP** : annulation seulement, **2 mois**, devant le **TA de la PF** ; indemnisation = plein contentieux (→ dp-03).
10. Le haut-commissaire **défère** au juge ; il n'annule rien lui-même (→ inst-07).

---

## Teste-toi

**1. Pourquoi une loi du pays n'est-elle pas annulée parce qu'elle contredit une loi ordinaire de l'État ?**
<details><summary>Réponse</summary>
Parce qu'elles ne sont pas dans la même colonne. La loi du pays intervient dans une matière du Pays, où l'État n'est pas compétent ; elle n'est contrôlée qu'au regard de la Constitution, des lois organiques, des engagements internationaux et des PGD (→ dp-01).
</details>

**2. Une loi nationale de 2026 modifie un article déjà étendu à la PF en 2020, mais ne contient aucune mention d'applicabilité. Quelle version s'applique en PF ?**
<details><summary>Réponse</summary>
La version étendue en 2020. C'est la cristallisation : la modification de 2026 ne s'applique que si elle est à son tour étendue expressément, sauf si la matière fait partie des exceptions de plein droit (→ dp-02).
</details>

**3. Un arrêté du directeur de l'ISPF licenciant un agent a été notifié, mais jamais transmis au haut-commissaire. Que se passe-t-il ?**
<details><summary>Réponse</summary>
Il n'est pas exécutoire : les licenciements font partie des actes qui doivent être transmis au haut-commissaire pour entrer en vigueur (→ inst-07, dp-03).
</details>

**4. Un administré gagne son REP contre une décision illégale qui lui a causé un préjudice. Est-il indemnisé ?**
<details><summary>Réponse</summary>
Non, pas par ce recours. Le REP annule l'acte, sans plus. Pour une indemnisation, il doit engager un recours de plein contentieux (→ dp-03).
</details>

**5. Pourquoi le code de justice administrative s'applique-t-il en PF alors que le droit administratif de fond est souvent celui du Pays ?**
<details><summary>Réponse</summary>
La procédure devant le juge administratif est une matière de l'État (justice) et fait partie des exceptions applicables de plein droit. Les règles de fond relèvent en revanche souvent du Pays (→ dp-02, dp-03).
</details>

---

## À l'oral

**Question 1 : « En quoi consiste le principe de spécialité législative ? »**
- **Accroche** : en PF, une loi votée à Paris ne s'applique pas automatiquement.
- **Idée 1** : dans les matières de l'État, un texte ne s'applique qu'avec une mention expresse ; certaines matières sont applicables de plein droit (CNIL, défense, procédure administrative contentieuse…).
- **Idée 2** : dans les matières du Pays, le droit national est sans objet : la PF a ses propres lois du pays. C'est l'inverse de l'identité législative des départements d'outre-mer.
- **Exemple** : le RGPD ne s'applique pas en PF ; pour un traitement de données à l'ISPF, il faut vérifier quelle version de la loi Informatique et libertés est étendue.
- **Ouverture** : la méthode (matière, mention, version, date) est un réflexe quotidien pour un agent qui développe des outils soumis à la réglementation.

**Question 2 : « Une décision administrative vous paraît illégale. Quels recours existent en PF ? »**
- **Accroche** : en PF, le contrôle des actes du Pays est confié au juge, pas à une tutelle.
- **Idée 1** : toute personne intéressée peut former un REP devant le TA de la PF dans les 2 mois, avec si besoin un référé-suspension.
- **Idée 2** : le haut-commissaire peut déférer l'acte, de lui-même ou à la demande d'une personne lésée (déféré provoqué) ; les lois du pays relèvent du Conseil d'État.
- **Exemple** : un agent licencié conteste son licenciement devant le TA de la PF.
- **Ouverture** : distinguer annulation (REP) et indemnisation (plein contentieux) évite une erreur de procédure.

---

## Ce que ce module ne couvre pas / à approfondir

- Le circuit complet de la loi du pays (vote, délais de recours, promulgation, lois du pays fiscales), le budget et la chambre territoriale des comptes : module 05 (→ inst-05, inst-07).
- Le contenu précis des **principes généraux du droit** n'est pas détaillé dans les fiches.
- La nature juridique de la loi du pays (acte administratif) est une qualification doctrinale non vérifiée sur le texte de la décision du Conseil constitutionnel de 2004 (→ dp-01).
- Non vérifiés dans les fiches : la cour d'appel des jugements du TA de la PF (la CAA de Paris est indiquée sans vérification) ; les modalités exactes d'applicabilité de la loi Informatique et libertés en PF ; les règles de notification des voies et délais de recours ; la technique des « compteurs » outre-mer dans les codes nationaux (→ inst-07, dp-02, dp-03).
