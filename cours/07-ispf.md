# 07 — L'ISPF, ton futur employeur

> En une phrase : l'ISPF est l'établissement public du Pays qui mesure la Polynésie (prix, PIB, emploi, tourisme, population) ; il est sous la tutelle du ministre de l'économie, adossé à l'INSEE pour le recensement, et tenu par le secret statistique.

**Durée** : 15 min · **Prérequis** : modules 00, 02 et 06 · **Fiches pour approfondir** : ispf-01 à ispf-13 (en priorité ispf-02, ispf-03, ispf-06, ispf-07, ispf-13)

---

## Pourquoi c'est important (pour le concours et pour toi à l'ISPF)

C'est le module le plus rentable pour l'entretien. Le jury vérifiera trois choses :
- que tu sais **qui est ton employeur** : statut, tutelle, directeur, moyens ;
- que tu comprends **son métier** : produire une statistique fiable et protéger le secret ;
- que tu sais **où un développeur apporte de la valeur** : collecte, traitement, diffusion, sécurité.

Une réponse floue (« c'est l'INSEE local ») est fausse : l'ISPF est un établissement du Pays (→ ispf-02). Une réponse précise et datée fait la différence (→ ispf-13).

---

## L'idée générale (analogie + schéma)

**Analogie.** L'ISPF ressemble à une filiale : il a sa personnalité juridique, son budget et son directeur, mais le Pays en est l'actionnaire unique. Il finance environ 89 % de ses recettes, nomme le directeur et préside le conseil d'administration (→ ispf-03, ispf-04). **Limite** : le « produit » de l'ISPF, la statistique publique, exige une **indépendance professionnelle** qu'aucune filiale n'a vis-à-vis de sa maison mère. Le ministre préside le conseil d'administration, mais il ne doit pas peser sur les chiffres (→ ispf-03).

```
                CONSEIL DES MINISTRES (gouvernement de la PF)
   nomme le directeur · rend exécutoires le budget, le compte financier
   et le programme d'enquêtes · reçoit le rapport d'activité
          ▲ propose le directeur           APF : sa commission de contrôle
          │                                budgétaire (CCBF) donne un avis
          │                                sur la nomination du directeur
 CONSEIL D'ADMINISTRATION (8 membres)
   président : ministre de l'économie (tutelle) · vice-président : ministre du tourisme
   + ministre de la modernisation, APF, CESEC, CCISM, IEOM, CPS
          │ délibère : budget, programme d'enquêtes, certains marchés
          ▼
 DIRECTEUR (voix consultative au CA) : ordonnateur, nomme les agents, représente l'institut
          │
          ▼
 7 DÉPARTEMENTS : Administratif et financier · INFORMATIQUE · Diffusion ·
   Système d'information des entreprises et des personnes · Études et économie ·
   Prix et bâtiment · Enquêtes
 ──────────────────────────── ÉTAT ────────────────────────────────────
 INSEE : responsable du recensement, attribue le NIR, cadres détachés à la direction
 HAUT-COMMISSAIRE : contrôle de légalité de certains actes · CNIL : protection des données
```

(→ ispf-03, ispf-04, ispf-07, inst-07)

---

## Les notions clés

### 1. Pourquoi le Pays a son propre institut
- **Le problème** : en 1976, la population a doublé en vingt ans avec le Centre d'expérimentation du Pacifique, et l'autonomie de gestion de 1977 approche. Le territoire a besoin de chiffres pour gouverner (→ ispf-01).
- **Les dates** (→ ispf-01) :
  - **1976** : création par la **délibération n° 76-50 du 9 juillet 1976**, sous le nom d'Institut territorial de la statistique ;
  - **1980** : début réel d'activité (ITSTAT), après le **transfert de la compétence statistique** au territoire, **sauf le recensement** ; 7 agents, dont 2 cadres de l'INSEE ;
  - **1999** : nouveau nom, **ISPF**. C'est le même établissement : seul le nom change.
- **Exemple** : les départements d'outre-mer dépendent de l'INSEE ; la PF, autonome et compétente en économie et en fiscalité, a besoin de ses propres indicateurs (→ ispf-01).
- **Piège** : 1976 est la création juridique, 1980 le début de l'activité (→ ispf-01).

### 2. Statut et textes : un EPA du Pays
- **Définition** : un **établissement public administratif (EPA)** est une personne morale de droit public, avec autonomie financière, chargée d'une mission précise (**principe de spécialité**) et soumise à une tutelle (→ adm-09).
- **Deux textes fondateurs** (→ ispf-02) :
  - la **délibération n° 76-50** modifiée : création, missions, régime des enquêtes, secret, sanctions ;
  - l'**arrêté n° 770 CM du 13 août 1985** modifié : conseil d'administration, directeur, personnel.
- **La réforme de 2025** : l'**arrêté n° 991 CM du 3 juillet 2025** a réécrit les **12 missions**. Elles se réfèrent désormais aux **principes de la statistique officielle de l'ONU**, au système de comptabilité nationale et à la protection des données, et le répertoire d'entreprises doit être **compatible avec Sirene** (→ ispf-02).
- **Ce qui a disparu** : la « coordination des moyens informatiques du secteur public ». La stratégie numérique transversale est portée par la **DSI** du Pays. L'informatique de l'ISPF se concentre sur ses propres besoins (→ ispf-02).
- **Piège** : l'ISPF n'est ni un service de l'État ni une direction régionale de l'INSEE (→ ispf-02).

### 3. Gouvernance et moyens
- **Tutelle** : le **ministère de l'économie** (au 31/12/2025 : ministère de l'économie, du budget et des finances), dont le ministre préside le conseil d'administration (→ ispf-03).
- **Conseil d'administration** : **8 membres** avec voix délibérative. Le directeur n'y a qu'une **voix consultative** (→ ispf-03).
- **Directeur (au 30/11/2026)** : **Hugues Horatius-Clovis**, nommé par l'arrêté n° 634 CM du 9 mai 2025, en fonction depuis le **15 juillet 2025**. Procédure : proposition du conseil d'administration, puis avis de la CCBF de l'assemblée, puis nomination en conseil des ministres (→ ispf-03).
- **Moyens au 31/12/2025** (→ ispf-04) :
  - **55 agents** présents et payés, dont 28 de catégorie A ; le site parle d'environ 45 permanents ;
  - statuts mêlés : 19 titulaires, 23 non titulaires, 10 ANFA, 3 fonctionnaires d'État détachés ;
  - budget 2025 provisoire : environ **690 millions F CFP** de recettes, dont environ **89 %** de subvention du Pays.
- **Piège** : le coût du recensement ne passe pas par ce budget ordinaire : c'est une opération de l'État (→ ispf-04).

### 4. Ce que produit l'ISPF
- **Trois sources** (→ ispf-05) :
  - les **répertoires** qu'il gère : le **RTE** (répertoire territorial des entreprises), qui attribue le **numéro TAHITI** (une lettre et cinq chiffres), et l'**état civil** ;
  - les **données administratives** d'autres organismes : CPS, douanes, impôts… ;
  - ses **enquêtes** : emploi, budget des familles, enquête annuelle entreprises, tourisme, prix.
- **Le circuit d'une enquête** : le conseil d'administration donne son avis sur le programme et son caractère obligatoire, un ACM l'approuve, le ministre délivre un **visa**, la réponse devient obligatoire. Viennent ensuite collecte, traitement, contrôle du secret et diffusion (→ ispf-08).
- **Indicateurs phares (au 30/11/2026)** : indice des prix publié le **20 de chaque mois** ; croissance du PIB 2025 de +1,2 % (provisoire) ; **283 333 touristes** en 2025, un record (→ ispf-08).
- **Exemple** : le NIR (numéro de sécurité sociale) des personnes nées en PF suit un circuit communes → ISPF → **INSEE, qui l'attribue** → ISPF → usager (→ ispf-05).
- **Piège** : l'ISPF **mesure**, il ne décide pas. Il ne fixe ni les prix réglementés ni le SMIG (→ ispf-12). Le code d'activité (APE) qu'il attribue n'a aucun effet juridique (→ ispf-05).

### 5. Le secret statistique
- **Le problème** : une entreprise ne répond honnêtement à une enquête que si elle est sûre que ses réponses ne serviront pas contre elle. Sans confiance, pas de donnée fiable.
- **Deux couches de textes** (→ ispf-06) :
  - la **loi d'État n° 51-711 du 7 juin 1951**, applicable dans les territoires d'outre-mer par son **article 9**. Mais, en vertu de la **spécialité législative** (une loi de l'État ne s'applique en PF que si elle le prévoit), ses modifications ultérieures ne valent en PF que si elles le disent ;
  - la **délibération 76-50 (art. 3 à 8)** pour les enquêtes du Pays : programme, visa, obligation de réponse, secret, **amende** plafonnée au niveau d'une contravention de 2e classe.
- **La règle clé** : les renseignements économiques recueillis ne peuvent jamais servir à un **contrôle fiscal** ou à une répression économique (art. 7) (→ ispf-06).
- **En pratique** : dans les tableaux tirés du RTE, chaque case compte **au moins 3 unités**, et aucune unité ne pèse plus de **85 %** de la case. Sinon, on pourrait deviner une entreprise (→ ispf-06).
- **Autour** : la loi Informatique et libertés, la CNIL, un délégué à la protection des données (DPO), et les **10 principes fondamentaux de l'ONU** (→ ispf-06).
- **Piège** : répondre « la loi de 1951 ne s'applique pas en PF » est faux, et « elle s'applique comme en métropole » est imprécis. Décris les deux couches (→ ispf-06).

### 6. L'INSEE et le recensement
- **Qui fait quoi** : le recensement relève de l'**État**. L'**INSEE** est responsable ; l'ISPF l'exécute en partenariat (recrutement des agents recenseurs, cartographie, traitement, diffusion), avec l'aide des communes (→ ispf-07).
- **Pourquoi l'État le garde** : les chiffres de population ont des effets nationaux (dotations, seuils électoraux) et sont authentifiés par décret (→ ispf-07).
- **Le rythme** : en PF, un recensement **exhaustif tous les 5 ans** ; en métropole, une collecte annuelle par roulement (loi du 27 février 2002) (→ ispf-07).
- **Chiffres** : RP 2022 : **278 786 habitants** (population municipale), applicables depuis le 1er janvier 2023. Prochain recensement **du 2 septembre au 2 octobre 2027** (→ ispf-07).
- **Piège** : ne dis pas « l'ISPF fait le recensement » sans nuance (→ ispf-07).

### 7. Diffusion et système d'information
- **Diffusion (au 30/11/2026)** : site ispf.pf avec **111 jeux** de « chiffres détaillés », **15 jeux** sur data.gouv.fr, **aucune API publique** documentée (→ ispf-09).
- **Pile technique**, reconstituée d'après les fiches de poste et l'observation du site, et non tirée d'un document officiel (→ ispf-10) :
  - infrastructure : Proxmox, Microsoft AD et SQL Server, Debian/Ubuntu ;
  - exploitation : Docker, GitLab, pm2 ; supervision Graylog et Grafana ;
  - site : Astro et Strapi ; statistiques : SAS et R ; cartographie : ArcGIS et QGIS.
- **Modernisation** : enquête entreprises en ligne (2021), tablettes généralisées (2024), collecte du budget des familles **100 % dématérialisée** avec des outils développés en interne (2025), état civil dématérialisé à 70 % (→ ispf-10).
- **Piège** : n'affirme pas l'existence d'une API ni l'usage d'un logiciel précis de collecte. Dis « d'après les documents publiés » (→ ispf-10).

---

## Comment les pièces s'emboîtent : la vie d'un chiffre

1. **Programmer** : l'ISPF prépare le programme d'enquêtes ; le conseil d'administration l'approuve, un ACM le rend exécutoire (programme 2026 : arrêté n° 48 CM du 16 janvier 2026) (→ ispf-03).
2. **Collecter** : sur le terrain avec des tablettes, par téléphone ou par internet ; à partir du RTE comme base de sondage ; ou depuis des flux administratifs (→ ispf-05, ispf-08).
3. **Traiter** : bases de données, SAS et R, contrôles de cohérence (→ ispf-10).
4. **Protéger** : seuils de diffusion, suppression des noms (ils ne sont pas enregistrés dans le fichier du recensement), contrôle des accès (→ ispf-06).
5. **Diffuser** à tous en même temps, selon un calendrier : c'est le principe d'accès égal de l'ONU (→ ispf-12).
6. **Éclairer la décision** : le gouvernement constate l'indice des prix par arrêté ; le tourisme et l'emploi orientent les politiques ; la population détermine les dotations (→ ispf-12).

**Ton rôle de développeur** se trouve à chaque étape : outils de collecte hors ligne pour les archipels, flux sécurisés avec les communes et la CPS, automatisation de la diffusion, contrôle automatique du secret (→ ispf-10, ispf-13). **Fil rouge** : la **confiance**. Les répondants comptent sur le secret, les décideurs sur la qualité, le public sur l'accès égal, et le développeur garantit techniquement les trois (→ ispf-13).

---

## Les 10 choses à savoir par cœur (et seulement 10)

1. Créé par la **délibération n° 76-50 du 9 juillet 1976** ; actif depuis **1980** ; nom d'ISPF depuis **1999** (→ ispf-01).
2. **EPA du Pays**, organisé par l'**arrêté n° 770 CM de 1985** ; missions réécrites le **3 juillet 2025** (→ ispf-02).
3. Tutelle du **ministre de l'économie**, qui préside un **conseil d'administration de 8 membres** (→ ispf-03).
4. Directeur (au 30/11/2026) : **Hugues Horatius-Clovis**, depuis le **15 juillet 2025**, nommé en conseil des ministres après avis de la CCBF (→ ispf-03).
5. **7 départements**, **55 agents** (au 31/12/2025), environ **89 %** de recettes issues du Pays (→ ispf-04).
6. Le **RTE** attribue le **numéro TAHITI** ; l'INSEE, pas l'ISPF, attribue le **NIR** (→ ispf-05).
7. Secret statistique : **loi de 1951 (art. 9)** + **délibération 76-50 (art. 3 à 8)** ; jamais de contrôle fiscal ; seuils de **3 unités** et **85 %** (→ ispf-06).
8. **10 principes de l'ONU** inscrits dans les missions depuis 2025 (→ ispf-02, ispf-06).
9. Recensement : **INSEE responsable**, ISPF partenaire ; **278 786** habitants en 2022 ; prochain du **2/09 au 2/10/2027** (→ ispf-07).
10. Open data (au 30/11/2026) : **15 jeux sur data.gouv.fr**, **0 API** (→ ispf-09).

---

## Teste-toi

**1. Pourquoi l'institut créé en 1976 n'a-t-il réellement fonctionné qu'en 1980 ?**
<details><summary>Réponse</summary>
Créer un établissement ne suffit pas : il faut que la collectivité ait la compétence. La statistique n'a été transférée au territoire qu'en 1980, et sans le recensement, resté à l'État (→ ispf-01).
</details>

**2. Le ministre de l'économie préside le conseil d'administration. L'indépendance de l'ISPF est-elle menacée ?**
<details><summary>Réponse</summary>
C'est une limite réelle : il n'existe pas d'autorité locale de la statistique. L'indépendance repose surtout sur des pratiques : direction confiée à des cadres de l'INSEE, principes de l'ONU dans les missions depuis 2025, secret inscrit dans les textes, calendrier public de diffusion (→ ispf-03).
</details>

**3. Un ministère demande les réponses individuelles d'une enquête pour repérer des entreprises en infraction. Que fais-tu ?**
<details><summary>Réponse</summary>
Tu refuses de transmettre le fichier : l'art. 7 de la délibération 76-50 interdit tout usage de contrôle ou de répression, et la violation du secret est pénale. Tu remontes à la hiérarchie et au DPO, tu proposes des agrégats conformes aux seuils et tu traces la demande (→ ispf-06, ispf-13).
</details>

**4. Pourquoi publier un tableau où une case contient deux entreprises pose-t-il problème ?**
<details><summary>Réponse</summary>
Chacune des deux entreprises pourrait déduire le chiffre de l'autre. La règle des 3 unités minimum et de la dominance à 85 % au plus empêche cette reconstitution (→ ispf-06).
</details>

**5. La direction veut ouvrir une API publique. Quels risques vois-tu ?**
<details><summary>Réponse</summary>
La surcharge (prévoir quotas et cache) ; la reconstitution de données confidentielles par croisement (ne servir que des agrégats déjà validés) ; la gestion des révisions des séries (versionnage) (→ ispf-09).
</details>

---

## À l'oral

**Question 1 : « Présentez l'ISPF en deux minutes. »**
- **Accroche** : l'ISPF mesure la Polynésie pour qu'elle puisse se gouverner : prix, PIB, emploi, tourisme, population.
- **Idée 1 (l'institution)** : établissement public administratif du Pays, créé en 1976, actif depuis le transfert de la compétence statistique en 1980. Tutelle du ministre de l'économie, qui préside un conseil d'administration de 8 membres. Directeur nommé en conseil des ministres : Hugues Horatius-Clovis depuis juillet 2025.
- **Idée 2 (le métier)** : 7 départements, 55 agents, environ 690 millions F CFP de recettes en 2025. Il gère le répertoire des entreprises (numéro TAHITI), mène les enquêtes, calcule les comptes, et exécute le recensement avec l'INSEE, qui en est responsable.
- **Exemple** : la collecte du budget des familles 2025-2026 a été entièrement dématérialisée, sur tablette, avec des outils développés en interne.
- **Ouverture** : la réforme de 2025 ancre l'institut dans les principes de l'ONU et la compatibilité Sirene ; avec le recensement de 2027, le numérique est au cœur de ses défis.

**Question 2 : « Pourquoi voulez-vous être développeur à l'ISPF plutôt que dans une DSI ou dans le privé ? »**
- **Accroche** : parce qu'à l'ISPF, le code sert directement la donnée publique et la décision du Pays.
- **Idée 1 (le sens)** : des chiffres qui orientent les politiques (prix, emploi, tourisme) et une éthique forte, le secret statistique, qui exige rigueur technique et sécurité.
- **Idée 2 (le métier)** : une petite équipe polyvalente, où l'on touche à la collecte, aux bases, au SIG, au web et à la sécurité, et où chaque amélioration se voit. D'où l'intérêt d'industrialiser et de documenter, pour ne dépendre de personne.
- **Exemple** : des chantiers concrets : outils de collecte pour le recensement de 2027, flux d'état civil avec les communes, ouverture des données (aucune API publique aujourd'hui).
- **Ouverture** : présenter ces pistes comme des propositions, pas comme des annonces de l'ISPF, et dire « d'après les documents publiés ».

**Relances probables, à préparer en 30 secondes chacune** (→ ispf-13) :
- « Quelle différence entre l'ISPF et l'INSEE ? » : Pays contre État ; recensement et NIR à l'INSEE ; cadres INSEE détachés à la direction.
- « La loi de 1951 s'applique-t-elle en PF ? » : oui par son art. 9, sous réserve de la spécialité législative ; et la délibération 76-50 pour les enquêtes du Pays.
- « Combien d'habitants ? » : 278 786 au recensement de 2022 (population municipale) ; toujours préciser le concept et la date.

---

## Ce que ce module ne couvre pas / à approfondir

- Les acteurs voisins (IEOM, CPS, partenariat CEROM sur les comptes rapides) et l'absence d'équivalent local du CNIS : → ispf-11.
- Les indicateurs détaillés (fécondité, emploi, comparaison des prix +31 %) : → ispf-08, modules 08 et 09.
- Absent ou incertain dans les fiches :
  - aucune convention-cadre ISPF-INSEE trouvée ; aucune fiche de poste « ingénieur développeur » de l'ISPF publiée (→ ispf-07, ispf-10) ;
  - le logiciel de collecte utilisé et l'usage de Python ne sont pas sourcés (→ ispf-10) ;
  - le répertoire électoral : le statut le confie à l'ISPF pour le compte de l'État (→ inst-01), mais une réponse ministérielle de 2015 indique que l'INSEE continue d'assurer cette mission ; la situation actuelle n'est pas vérifiée (→ ispf-11) ;
  - l'origine INSEE du directeur actuel n'est pas vérifiée ; la composition du gouvernement, donc le nom du ministre de tutelle, n'est pas revérifiée au 30/11/2026 (→ ispf-03) ;
  - la fiche ispf-04 qualifie les 19 titulaires de « FPT », terme impropre pour la fonction publique du Pays (→ adm-05) ;
  - l'applicabilité exacte du RGPD en PF reste à vérifier (→ ispf-13).
