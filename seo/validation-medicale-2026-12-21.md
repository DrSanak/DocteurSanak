# Validation médicale des affirmations chiffrées : docteursanak.com

Date de l'audit : 21 décembre 2026
Périmètre : fichiers HTML de `site_final-3-6` (FR, NL, EN). Les fichiers du site sont restés intacts : ce document est la seule production de l'audit.
Méthode : extraction du texte HTML, recherche des chiffres et des citations, vérification des sources sur PubMed (métadonnées, résumés, et texte intégral PMC quand il est disponible). Les sources consultées via PubMed sont citées avec leur PMID et leur lien DOI.

Légende :
- **Erreur** : le chiffre, la date, l'auteur ou la population diffère de la source.
- **Imprécision** : le chiffre est exact mais son contexte (délai, population, type d'étude) est déformé.
- **Repère de pratique à confirmer** : seuil ou règle qui relève de la pratique du chirurgien, présenté comme une donnée de la littérature ou de façon incohérente entre les pages.

Chaque point est **à valider par le Dr Sanak** avant toute modification du site. Les dates « Mis à jour » et `dateModified` ne doivent changer qu'après sa relecture.

---

## Synthèse

| # | Page(s) | Type | Gravité |
|---|---|---|---|
| 1 | ICL FR, NL, EN ; Femto-LASIK vs ICL FR | Erreur (délai, auteur) + écart entre langues | Haute |
| 2 | ICL FR, NL, EN ; Femto-LASIK vs ICL FR, NL, EN | Références erronées ou introuvables | Haute |
| 3 | Myopie FR, NL, EN | Erreur (deux essais confondus) | Haute |
| 4 | Myopie FR, NL, EN | Imprécision (prévalence) | Moyenne |
| 5 | Femto-LASIK FR, NL, EN ; Femto-LASIK vs ICL | Imprécision (12 mois) + référence NL/EN erronée | Moyenne |
| 6 | Risques laser FR, NL, EN | Imprécision (« non récupérable ») | Moyenne |
| 7 | Femto-LASIK FR ; Risques laser FR, NL, EN | Chiffres contradictoires (sécheresse) | Moyenne |
| 8 | Risques laser FR | Erreur (population, article, DOI) | Moyenne |
| 9 | PKR FR ; PKR vs Femto-LASIK FR | Erreur (Cochrane Kuryan) | Moyenne |
| 10 | PKR FR | Imprécision (Margarit 2024) | Basse |
| 11 | PRELEX, Presbytie, Cataracte FR | Imprécision (Zhu 2023, Zhu 2025) | Moyenne |
| 12 | ICL FR, NL, EN | Formulation absolue (réversibilité) | Moyenne |
| 13 | Myopie, Femto-LASIK vs ICL, PKR, ICL | Repère de pratique à confirmer (−6 / −8 D) | Moyenne |
| 14 | ICL FR, NL, EN | Repère de pratique à confirmer (âge, plage, récupération) | Basse |
| 15 | PRELEX FR, NL, EN ; Presbytie FR | Repère de pratique à confirmer (âge, neuroadaptation) + DOI erroné | Moyenne |
| 16 | Risques laser, Femto-LASIK | Imprécision (PROWL) | Basse |
| 17 | Myopie, ICL, PRELEX, Femto-LASIK vs ICL, Presbytie | Remboursement : à confirmer hors PubMed | Basse |

---

## 1. ICL : résultats de l'essai FDA EVO/EVO+ présentés « à 12 mois » et attribués à « Packer 2025 »

**Statut : erreur. À valider par le Dr Sanak.**

### Pages concernées
- `https://docteursanak.com/icl/` (FR), encadré « L'essentiel sur les ICL » et corps du texte
- `https://docteursanak.com/nl/icl/` (NL), encadré « Het essentiële over ICL »
- `https://docteursanak.com/en/icl/` (EN), encadré « The essentials about ICL »
- `https://docteursanak.com/femtolasik-vs-icl/` (FR), corps du texte

### Phrases actuelles
- FR, encadré `/icl/` : « Résultats à 12 mois (essai pivot FDA EVO/EVO+, 629 yeux, Packer 2025) : 90,7 % des yeux dans ± 0,50 D et 99,0 % dans ± 1,00 D de l'emmétropie visée. Approbation FDA du 25 mars 2022. »
- FR, corps `/icl/` : « Les résultats de stabilité à long terme convergent entre plusieurs cohortes : essai FDA multicentrique (629 yeux, 3 ans) : 90,7 % ± 0,50 D et 99,0 % ± 1,00 D, acuité sans correction ≥ 20/20 chez 85,8 %. [6] »
- FR, `/femtolasik-vs-icl/` : « L'essai pivot FDA EVO/EVO+ à 3 ans (Packer 2025, 629 yeux) rapporte 90,7 % des yeux dans ± 0,50 D et 99,0 % dans ± 1,00 D, avec 85,8 % ≥ 20/20 sans correction. [5] »
- NL et EN `/icl/` : la ligne de résultats est absente de l'encadré, et le paragraphe sur la stabilité à long terme (Parkhurst, Igarashi 2014, Chung 2025) ainsi que les références 5 à 9 sont absents du corps. Les trois langues divergent donc sur le contenu chiffré.

Données structurées : les chiffres 90,7 % et 99,0 % figurent uniquement dans le texte visible. Le JSON-LD `FAQPage` des trois pages ICL, le `llms.txt` et les autres pages n'en contiennent pas (recherche `grep` sur tout le site).

### Source vérifiée
- Parkhurst G, Brinton JP, Faulkner A, Moshirfar M, Kugler LJ, Stahl JE, Zavodni Z, Thompson VM, Price FW, Wiley WF, Aronsky M, Whitman JD, Solomon JD, Perkins SA, Packer M, Egamino J. *Three Year Results from the United States FDA Prospective Multicenter Clinical Study of the EVO/EVO+ Implantable Collamer Lens.* Clin Ophthalmol. 2025;19:3237-3248. PMID 40937096, PMCID PMC12420917. DOI : https://doi.org/10.2147/OPTH.S537739
  - Premier auteur : **Parkhurst**. M. Packer est l'avant-dernier auteur (15e sur 16).
  - Population : sujets de 21 à 45 ans (âge moyen 35,6 ± 5,1 ans), myopie de −3,00 à −20,00 D d'équivalent sphérique (inclusion), astigmatisme jusqu'à 4,00 D ; équivalent sphérique préopératoire moyen −7,62 ± 2,75 D (plage −3,00 à −15,62 D). 14 centres aux États-Unis.
  - Yeux inclus : **629 yeux de 327 sujets**. Yeux évalués à 3 ans : **579 yeux de 300 sujets (92,1 %)**.
  - Délai : **3 ans**. À 3 ans : 90,7 % à ± 0,50 D et 99,0 % à ± 1,00 D de la cible ; UDVA ≥ 20/20 chez 85,8 % ; indices d'efficacité 1,07 et de sécurité 1,24 (1,25 dans le résumé) ; perte endothéliale moyenne 6,7 % à 3 ans.
  - À 1 an, l'article donne l'équivalent sphérique moyen (−0,10 ± 0,34 D) mais les pourcentages 90,7 % et 99,0 % sont ceux de 3 ans.
- Résultats à 6 mois du même essai : Packer M. *Evaluation of the EVO/EVO+ Sphere and Toric Visian ICL: Six Month Results from the United States Food and Drug Administration Clinical Trial.* Clin Ophthalmol. 2022;16:1541-1553. PMID 35645557. DOI : https://doi.org/10.2147/OPTH.S369467. 629 yeux, à 6 mois : 90,5 % à ± 0,50 D et 98,9 % à ± 1,00 D. Ce résumé confirme l'approbation FDA du **25 mars 2022**, obtenue sur les données à 6 mois.
- Packer 2016 : Packer M. *Meta-analysis and review: effectiveness, safety, and central port design of the intraocular collamer lens.* Clin Ophthalmol. 2016;10:1059-1077. PMID 27354760. DOI : https://doi.org/10.2147/OPTH.S111620. C'est une **revue de la littérature avec méta-analyse** (méthodes de dimensionnement et vault), sans données propres d'un essai ; elle ne contient pas les chiffres 90,7 % et 99,0 %.
- Packer 2018 (référence [1] du site, citation exacte) : Packer M. *The Implantable Collamer Lens with a central port: review of the literature.* Clin Ophthalmol. 2018;12:2427-2438. PMID 30568421. DOI : https://doi.org/10.2147/OPTH.S188785. Revue : efficacité sur 1 905 yeux avec un suivi moyen pondéré de **12,5 mois**. Parkhurst 2025 cite cette revue avec **90,8 % à ± 0,50 D et 98,7 % à ± 1,00 D**. L'origine probable de la mention « 12 mois » est une confusion entre ces deux sources.

### Formulations proposées

Encadré `/icl/` (FR) :
> **Résultats à 3 ans (étude FDA EVO/EVO+, Parkhurst et coll. 2025 : 629 yeux inclus, 579 évalués à 3 ans) :** 90,7 % des yeux à ± 0,50 D et 99,0 % à ± 1,00 D de la réfraction visée. Approbation FDA le 25 mars 2022, sur les données à 6 mois.

Encadré `/nl/icl/` (NL), ligne à ajouter :
> **Resultaten na 3 jaar (FDA-studie EVO/EVO+, Parkhurst e.a. 2025: 629 ogen geïncludeerd, 579 geëvalueerd na 3 jaar):** 90,7 % van de ogen binnen ± 0,50 D en 99,0 % binnen ± 1,00 D van de beoogde refractie. FDA-goedkeuring op 25 maart 2022, op basis van de gegevens na 6 maanden.

Encadré `/en/icl/` (EN), ligne à ajouter :
> **3-year results (US FDA EVO/EVO+ study, Parkhurst et al. 2025: 629 eyes enrolled, 579 evaluated at 3 years):** 90.7% of eyes within ±0.50 D and 99.0% within ±1.00 D of the target refraction. FDA approval on 25 March 2022, based on the 6-month data.

Corps `/icl/` (FR) :
> Les résultats à long terme convergent entre plusieurs cohortes. Étude FDA multicentrique (Parkhurst et coll. 2025, 629 yeux inclus, 579 évalués à 3 ans) : 90,7 % à ± 0,50 D, 99,0 % à ± 1,00 D, acuité sans correction ≥ 20/20 chez 85,8 %. [6]

Corps `/nl/icl/` et `/en/icl/` (paragraphe à ajouter si le Dr Sanak souhaite l'alignement avec le FR, avec les références correspondantes) :
> NL : De langetermijnresultaten komen overeen tussen verschillende cohorten. Multicentrische FDA-studie (Parkhurst e.a. 2025, 629 ogen geïncludeerd, 579 geëvalueerd na 3 jaar): 90,7 % binnen ± 0,50 D, 99,0 % binnen ± 1,00 D, ongecorrigeerde gezichtsscherpte ≥ 20/20 bij 85,8 %. Cohorte Igarashi (41 ogen, 8 jaar): 68,3 % binnen ± 0,50 D, 85,4 % binnen ± 1,00 D. Cohorte V4c (103 ogen, 10 jaar): 74 % binnen ± 0,50 D, 99 % binnen ± 1,00 D.
>
> EN : Long-term results are consistent across several cohorts. Multicentre FDA study (Parkhurst et al. 2025, 629 eyes enrolled, 579 evaluated at 3 years): 90.7% within ±0.50 D, 99.0% within ±1.00 D, uncorrected acuity of 20/20 or better in 85.8%. Igarashi cohort (41 eyes, 8 years): 68.3% within ±0.50 D, 85.4% within ±1.00 D. V4c cohort (103 eyes, 10 years): 74% within ±0.50 D, 99% within ±1.00 D.

Les chiffres Igarashi et Chung ont été vérifiés : Igarashi A, Shimizu K, Kamiya K. Am J Ophthalmol. 2014;157(3):532-539.e1, PMID 24239774, https://doi.org/10.1016/j.ajo.2013.11.006 (41 yeux de 41 patients, 8 ans, 68,3 % et 85,4 %) ; Chung B et coll. Am J Ophthalmol. 2025;269:1-10, PMID 39142448, https://doi.org/10.1016/j.ajo.2024.08.007 (103 yeux de 54 patients, 10 ans, 74 % et 99 %).

`/femtolasik-vs-icl/` (FR) :
> L'étude FDA EVO/EVO+ à 3 ans (Parkhurst et coll. 2025, 629 yeux inclus, 579 évalués à 3 ans) rapporte 90,7 % des yeux à ± 0,50 D et 99,0 % à ± 1,00 D, avec 85,8 % ≥ 20/20 sans correction. [5]

Remarque : « essai pivot » s'applique à l'essai qui a servi à l'approbation (données à 6 mois). Pour les résultats à 3 ans, « étude FDA » ou « suivi à 3 ans de l'étude FDA » est plus exact.

---

## 2. ICL : références erronées ou introuvables (trois langues)

**Statut : erreur. À valider par le Dr Sanak.**

### Pages concernées
`/icl/`, `/nl/icl/`, `/en/icl/` (liste « Références », « Bronnen », « References ») et `/femtolasik-vs-icl/`, `/nl/femto-lasik-vs-icl/`, `/en/femto-lasik-vs-icl/`.

### Références actuelles et vérification
1. « Igarashi A, et al. Visual outcomes after implantation of the phakic posterior chamber IOL. J Cataract Refract Surg. 2012;38(3):403-408. » (réf. [2], citée pour « vision fonctionnelle le soir même »).
   - J Cataract Refract Surg. 2012;38(3):403-408 correspond sur PubMed à un autre article : Mohammadi SF et coll. *Using artificial intelligence to predict the risk for posterior capsule opacification after phacoemulsification.* PMID 22244610, https://doi.org/10.1016/j.jcrs.2011.09.036. Le titre cité par le site est introuvable sur PubMed.
2. « Alfonso JF, et al. Prospective study of the EVO Visian ICL. J Refract Surg. 2011;27(8):614-618. » (réf. [3] ; en NL et EN, citée pour la qualité visuelle « comparable ou améliorée » par rapport aux lunettes).
   - Recherche PubMed par citation (J Refract Surg, 2011, vol. 27, p. 614) et par auteur (Alfonso JF, J Refract Surg, 2011) : aucun résultat. Référence introuvable, à retirer ou à remplacer par une source vérifiée.
3. « Sanders DR, et al. US FDA clinical trial of the Implantable Collamer Lens (ICL) for moderate to high myopia. Ophthalmology. 2003;110(2):255-266. »
   - L'article existe (PMID 12578765, https://doi.org/10.1016/s0161-6420(02)01771-2) mais son titre exact est *U.S. Food and Drug Administration clinical trial of the Implantable Contact Lens for moderate to high myopia* (523 yeux de 291 patients, myopie de −3 à −20 D). Il concerne l'ancien modèle sans trou central. Il est cité ([4]) pour la réversibilité, qui n'est pas son objet.
4. `/femtolasik-vs-icl/` (trois langues) : « Igarashi A, et al. Long-term outcomes of implantable collamer lens for moderate to high myopia. Am J Ophthalmol. 2014;157(3):532-539. »
   - Titre exact : *Eight-year follow-up of posterior chamber phakic intraocular lens implantation for moderate to high myopia* (PMID 24239774). C'est une série rétrospective de 41 yeux sous ICL, **sans groupe LASIK**. Elle est citée ([3]) pour la phrase FR « Les études à long terme montrent des taux de satisfaction supérieurs et une qualité de vision perçue meilleure chez les fortes myopes opérés par ICL que par LASIK, notamment en vision nocturne. », qu'elle ne peut pas étayer.
5. `/icl/` (FR) : « La méta-analyse de Chen et coll. (2022) (12 études, 1 390 yeux) comparant SMILE et ICL V4c pour myopie modérée à forte montre un indice de sécurité statistiquement supérieur pour l'ICL, avec des aberrations d'ordre supérieur, un coma et une aberration sphérique inférieurs. [3] [5] »
   - Source : Chen D, Zhao X, Chou Y, Luo Y. J Refract Surg. 2022;38(6):332-338. PMID 35686713. https://doi.org/10.3928/1081597X-20220411-01. 12 études, 1 390 yeux de 822 patients : chiffres exacts. Le résumé précise que les différences de sécurité et d'aberrations totales deviennent **non significatives au-delà de 6 mois de suivi**. La page `/femtolasik-vs-icl/` mentionne cette limite (« dans les 6 premiers mois »), la page `/icl/` l'omet. L'appel [3] renvoie à la référence Alfonso introuvable.

### Formulations proposées
- Retirer les références 1 et 2 (Igarashi 2012, Alfonso 2011) dans les trois langues, ou les remplacer par une source vérifiée choisie par le Dr Sanak. Pour la récupération et la qualité de vision, la référence Packer 2018 (PMID 30568421) ou Parkhurst 2025 (PMID 40937096) peut servir, sous réserve de relecture.
- Corriger le titre Sanders 2003 : « Sanders DR, Vukich JA, Doney K, Gaston M. U.S. Food and Drug Administration clinical trial of the Implantable Contact Lens for moderate to high myopia. Ophthalmology. 2003;110(2):255-266. »
- Corriger le titre Igarashi 2014 sur les trois pages Femto-LASIK vs ICL : « Igarashi A, Shimizu K, Kamiya K. Eight-year follow-up of posterior chamber phakic intraocular lens implantation for moderate to high myopia. Am J Ophthalmol. 2014;157(3):532-539.e1. doi:10.1016/j.ajo.2013.11.006. »
- `/femtolasik-vs-icl/` (FR), phrase de remplacement :
  > Pour les fortes myopies, l'ICL laisse la cornée intacte, et les comparaisons avec la chirurgie cornéenne montrent une qualité optique au moins équivalente, avec moins d'aberrations dans les premiers mois (Chen et coll. 2022). [4]
- Équivalents NL / EN de cette phrase si elle existe dans ces langues (le texte NL/EN est tronqué dans l'extraction, à vérifier lors de la correction) :
  > NL : Bij sterke bijziendheid laat de ICL het hoornvlies intact, en vergelijkingen met hoornvlieschirurgie tonen een minstens gelijkwaardige optische kwaliteit, met minder aberraties in de eerste maanden (Chen e.a. 2022).
  >
  > EN : For high myopia, the ICL leaves the cornea intact, and comparisons with corneal surgery show at least equivalent optical quality, with fewer aberrations in the first months (Chen et al. 2022).
- `/icl/` (FR), phrase Chen :
  > La méta-analyse de Chen et coll. (2022, 12 études, 1 390 yeux) comparant SMILE et ICL V4c pour la myopie modérée à forte montre, dans les premiers mois, un indice de sécurité supérieur et moins d'aberrations d'ordre supérieur avec l'ICL ; au-delà de 6 mois, ces différences cessent d'être significatives. [5]

---

## 3. Myopie : deux essais sur l'activité extérieure confondus

**Statut : erreur. À valider par le Dr Sanak.**

### Pages concernées
`/myopie/` (FR), `/nl/bijziendheid/` (NL), `/en/myopia/` (EN).

### Phrases actuelles
- FR : « Un essai randomisé en grappes conduit à Shanghai sur 6 295 enfants a démontré qu'ajouter 40 minutes d'activité extérieure par jour scolaire réduit l'incidence de la myopie de 23 % sur 3 ans (30,4 % vs 39,5 % dans le groupe témoin). [3] »
- NL : « Een clustergerandomiseerde studie in Shanghai bij 6.295 kinderen toonde dat 40 minuten extra buitenactiviteit per schooldag de incidentie van bijziendheid met 23% verlaagde over 3 jaar (30,4% tegenover 39,5% in de controlegroep). [3] »
- EN : « A cluster-randomised trial in Shanghai on 6,295 children showed that adding 40 minutes of outdoor activity per school day reduced the incidence of myopia by 23% over 3 years (30.4% versus 39.5% in the control group). [3] »
- Référence citée : « He M, et al. Effect of time spent outdoors at school on the development of myopia among children in China. JAMA. 2015;314(11):1142-1148. »

### Sources vérifiées
- He M, Xiang F, Zeng Y, et al. JAMA. 2015;314(11):1142-1148. PMID 26372583. https://doi.org/10.1001/jama.2015.10803. Essai en grappes à **Guangzhou**, 12 écoles, **1 903 enfants** de 6 ans (952 intervention, 951 témoins), 40 minutes par jour, **3 ans** : incidence cumulée 30,4 % (259/853) contre 39,5 % (287/726), différence absolue −9,1 points (réduction relative d'environ 23 %).
- He X, Sankaridurg P, Wang J, et al. *Time Outdoors in Reducing Myopia: A School-Based Cluster Randomized Trial with Objective Monitoring of Outdoor Time and Light Intensity.* Ophthalmology. 2022;129(11):1245-1254. PMID 35779695. https://doi.org/10.1016/j.ophtha.2022.06.024. Essai à **Shanghai**, 24 écoles, **6 295 enfants** de 6 à 9 ans, 40 ou 80 minutes, **2 ans** : incidence 24,9 % (témoins), 20,6 % (40 min), 23,8 % (80 min) ; réduction ajustée de 16 % (40 min) et 11 % (80 min).

La phrase du site combine la ville et l'effectif de l'essai de Shanghai avec la durée et les pourcentages de l'essai de Guangzhou.

### Formulations proposées
> FR : Un essai randomisé en grappes mené à Guangzhou (Chine) chez 1 903 enfants de 6 ans a montré qu'ajouter 40 minutes d'activité extérieure par jour d'école réduit l'incidence de la myopie à 3 ans : 30,4 % contre 39,5 % dans le groupe témoin, soit environ un quart de cas en moins. [3]
>
> NL : Een clustergerandomiseerde studie in Guangzhou (China) bij 1.903 kinderen van 6 jaar toonde dat 40 minuten extra buitenactiviteit per schooldag de incidentie van bijziendheid na 3 jaar verlaagde: 30,4 % tegenover 39,5 % in de controlegroep, ongeveer een kwart minder gevallen. [3]
>
> EN : A cluster-randomised trial in Guangzhou (China) in 1,903 six-year-old children showed that adding 40 minutes of outdoor activity per school day reduced the incidence of myopia at 3 years: 30.4% versus 39.5% in the control group, about a quarter fewer cases. [3]

Variante si le Dr Sanak préfère citer l'essai de Shanghai : « 6 295 enfants, 2 ans, réduction ajustée de 16 % avec 40 minutes par jour », avec la référence He X 2022.

---

## 4. Myopie : prévalence européenne attribuée à Williams 2015

**Statut : imprécision. À valider par le Dr Sanak.**

### Pages concernées
`/myopie/`, `/nl/bijziendheid/`, `/en/myopia/` (encadré de synthèse).

### Phrases actuelles
- FR : « Prévalence : 23,5 % en Europe globalement, 47 % chez les adultes 25-29 ans (Williams 2015). »
- NL : « Prevalentie : 23,5% in Europa in het algemeen, 47% bij volwassenen van 25-29 jaar (Williams 2015). »
- EN : « Prevalence : 23.5% across Europe overall, 47% among adults aged 25-29 (Williams 2015). »

### Sources vérifiées
Deux articles de Williams et coll. (consortium E3) publiés en 2015 :
- Williams KM et coll. *Increasing Prevalence of Myopia in Europe and the Impact of Education.* Ophthalmology. 2015;122(7):1489-1497. PMID 25983215. https://doi.org/10.1016/j.ophtha.2015.03.018. 61 946 participants, 15 études. Le chiffre **23,5 %** y est la prévalence standardisée **des personnes nées entre 1940 et 1979** (contre 17,8 % pour 1910-1939). C'est la seule référence citée par le site.
- Williams KM et coll. *Prevalence of refractive error in Europe: the European Eye Epidemiology (E3) Consortium.* Eur J Epidemiol. 2015;30(4):305-315. PMID 25784363. https://doi.org/10.1007/s10654-015-0010-0. Prévalence standardisée de la myopie chez les adultes européens de 25 à 89 ans : **30,6 %** ; **47,2 %** chez les 25-29 ans ; forte myopie (≤ −6 D) : 2,7 %.

### Formulations proposées
> FR : Prévalence : environ 30 % des adultes européens (30,6 %), 47 % chez les 25-29 ans (Williams et coll., Eur J Epidemiol 2015). Projections mondiales : 50 % de myopes en 2050, dont environ 10 % de myopes forts (Holden 2016).
>
> NL : Prevalentie : ongeveer 30 % van de Europese volwassenen (30,6 %), 47 % bij 25- tot 29-jarigen (Williams e.a., Eur J Epidemiol 2015).
>
> EN : Prevalence : about 30% of European adults (30.6%), 47% among 25 to 29-year-olds (Williams et al., Eur J Epidemiol 2015).

Ajouter la référence Eur J Epidemiol 2015 (PMID 25784363) dans les listes. Le chiffre Holden 2016 est exact : 49,8 % de myopes et 9,8 % de forts myopes en 2050 (PMID 26875007, https://doi.org/10.1016/j.ophtha.2016.01.006). Le facteur « six » pour deux parents myopes correspond à un odds ratio multivarié de 6,40 chez 366 enfants (Mutti 2002, PMID 12454029) : acceptable, en gardant en tête qu'il s'agit d'un odds ratio.

---

## 5. Femto-LASIK : Sandoval 2016 présenté « à 12 mois », référence NL/EN erronée

**Statut : imprécision (FR, NL, EN) et erreur de référence (NL, EN). À valider par le Dr Sanak.**

### Pages concernées
`/femtolasik/`, `/nl/femto-lasik/`, `/en/femto-lasik/`, `/femtolasik-vs-icl/` et équivalents NL/EN.

### Phrases actuelles
- FR, encadré : « Résultats à 12 mois : 90,9 % des yeux dans ± 0,50 D et 98,6 % dans ± 1,00 D de l'emmétropie visée, 99,5 % atteignent une acuité sans correction ≥ 20/40 (méta-analyse Sandoval 2016, 67 893 yeux). »
- FR, corps : « La méta-analyse la plus large disponible (Sandoval et al. 2016, 97 études et 67 893 yeux opérés par LASIK moderne) rapporte 90,9 % des yeux dans ± 0,50 D de l'emmétropie visée à 12 mois, 98,6 % dans ± 1,00 D, et 99,5 % atteignant une acuité sans correction supérieure ou égale à 20/40. [3] »
- NL, encadré : « Succespercentage : na twaalf maanden ligt 90,9% van de ogen binnen ± 0,50 D en bereikt 99,5% minstens 20/40 zonder correctie (Sandoval 2016, 67.893 ogen). »
- EN, encadré : « Success rate : at twelve months, 90.9% of eyes within ± 0.50 D and 99.5% at 20/40 or better uncorrected (Sandoval 2016, 67,893 eyes). »
- `/femtolasik-vs-icl/` FR : « La méta-analyse Sandoval 2016 (97 études, 67 893 yeux) rapporte 90,9 % des yeux dans ± 0,50 D et 98,6 % dans ± 1,00 D à 12 mois, [...] »
- NL et EN `/femto-lasik/` : le texte appelle Sandoval avec [3], mais la référence 3 de la liste est « Ang M, et al. Laser refractive surgery: a review on complications. Clin Ophthalmol. 2012;6:1795-1802. ». Sandoval 2016 est absent des listes NL et EN.

### Source vérifiée
- Sandoval HP, Donnenfeld ED, Kohnen T, Lindstrom RL, Potvin R, Tremblay DM, Solomon KD. *Modern laser in situ keratomileusis outcomes.* J Cataract Refract Surg. 2016;42(8):1224-1234. PMID 27531300. https://doi.org/10.1016/j.jcrs.2016.07.012.
  - Type : revue de la littérature avec agrégation des résultats (97 articles publiés entre 2008 et 2015, 67 893 yeux), classée « Review » sur PubMed.
  - Chiffres exacts : 90,9 % à ± 0,5 D (59 954/65 974), 98,6 % à ± 1,0 D (59 476/60 329), 99,5 % avec UDVA meilleure que 20/40 (59 503/59 825), perte de 2 lignes ou plus de CDVA 0,61 % (359/58 653), insatisfaction 1,2 % (129/9 726).
  - Délai : le résumé ne fixe pas de délai de 12 mois ; il agrège des études aux durées de suivi variables. Le texte intégral est absent de PMC : la vérification s'arrête donc au résumé.
  - Population : LASIK moderne, volets au laser femtoseconde **et** au microkératome.
- Ang M et al., Clin Ophthalmol 2012;6:1795 : recherche PubMed par citation et par auteur sans résultat. Référence introuvable.

### Formulations proposées
> FR, encadré : Résultats publiés : 90,9 % des yeux à ± 0,50 D et 98,6 % à ± 1,00 D de la correction visée, 99,5 % avec une acuité sans correction meilleure que 20/40 (revue Sandoval 2016 : 97 études, 67 893 yeux opérés par LASIK moderne).
>
> FR, corps : La revue la plus large disponible (Sandoval et coll. 2016, 97 études publiées entre 2008 et 2015, 67 893 yeux opérés par LASIK moderne) rapporte 90,9 % des yeux à ± 0,50 D de la correction visée, 98,6 % à ± 1,00 D et 99,5 % avec une acuité sans correction meilleure que 20/40. [3]
>
> NL, encadré : Gepubliceerde resultaten : 90,9 % van de ogen binnen ± 0,50 D en 99,5 % met een ongecorrigeerde gezichtsscherpte beter dan 20/40 (overzicht Sandoval 2016: 97 studies, 67.893 ogen).
>
> EN, encadré : Published results : 90.9% of eyes within ±0.50 D and 99.5% with uncorrected acuity better than 20/40 (Sandoval 2016 review: 97 studies, 67,893 eyes).

Dans les listes NL et EN, remplacer la référence Ang 2012 par la référence Sandoval complète (PMID 27531300). Même correction de « à 12 mois / na twaalf maanden / at twelve months » dans les FAQ des trois langues et sur `/femtolasik-vs-icl/`.

---

## 6. Risques laser : perte de 2 lignes présentée comme « non récupérable »

**Statut : imprécision. À valider par le Dr Sanak.**

### Pages concernées
`/risques-laser/` (FR), `/nl/laser-risicos/` (NL), `/en/laser-risks/` (EN).

### Phrases actuelles
- FR : « La perte non récupérable de deux lignes d'acuité ou plus est mesurée à 0,61 % dans la méta-analyse Sandoval 2016 (67 893 yeux). »
- FR : « La méta-analyse Sandoval 2016 (67 893 yeux) rapporte une perte de 2 lignes ou plus de meilleure acuité corrigée chez 0,61 % des patients, chiffre 10 fois inférieur au seuil de sécurité FDA. »
- NL : « Niet-recupereerbaar verlies van twee regels gezichtsscherpte of meer bedraagt 0,61% in de meta-analyse Sandoval 2016 (67.893 ogen). »
- EN : « Irreversible loss of two lines of acuity or more is measured at 0.61% in the Sandoval 2016 meta-analysis (67,893 eyes). »

### Source vérifiée
Sandoval 2016 (PMID 27531300, https://doi.org/10.1016/j.jcrs.2016.07.012) : « aggregate loss of 2 or more lines of corrected distance visual acuity was 0.61% (359/58 653) ». Le caractère définitif de la perte n'est pas mentionné ; le dénominateur est en **yeux**. Le seuil FDA et le rapport « 10 fois » ne figurent pas dans le résumé : le résumé dit seulement que les résultats agrégés paraissent meilleurs que ceux des dossiers FDA des anciens lasers. Texte intégral non accessible sur PMC.

### Formulations proposées
> FR : Une perte de deux lignes ou plus de meilleure acuité corrigée est rapportée chez 0,61 % des yeux dans la revue Sandoval 2016 (58 653 yeux évalués pour ce critère).
>
> NL : Een verlies van twee of meer regels best gecorrigeerde gezichtsscherpte wordt gemeld bij 0,61 % van de ogen in het overzicht van Sandoval 2016 (58.653 ogen beoordeeld voor dit criterium).
>
> EN : A loss of two or more lines of best-corrected acuity is reported in 0.61% of eyes in the Sandoval 2016 review (58,653 eyes assessed for this outcome).

Pour la phrase « 10 fois inférieur au seuil FDA », supprimer la comparaison ou la sourcer après lecture du texte intégral.

---

## 7. Sécheresse oculaire après Femto-LASIK : chiffres contradictoires entre pages et langues

**Statut : imprécision et incohérence. À valider par le Dr Sanak.**

### Pages et phrases actuelles
- `/femtolasik/` FR : « Environ 40 % des patients rapportent une sécheresse à 1 mois, 20 à 40 % à 6 mois, avec résolution progressive sur 2 à 5 ans le temps de la réinnervation cornéenne (Toda 2018). »
- `/risques-laser/` FR, encadré : « sécheresse oculaire (20 à 55% des cas), halos nocturnes, fluctuations visuelles. Résolution généralement en trois à six mois. »
- `/risques-laser/` FR, corps : « Les cinétiques publiées convergent : environ 60 % des patients à 1 mois, 20 à 40 % à 6 mois, 10 à 40 % au-delà de 6 mois selon la définition, avec sécheresse chronique persistante durable chez environ 0,8 % à long terme. [1] [7] »
- `/nl/laser-risicos/` : « Postoperatieve droogheid treft volgens de studies 20 tot 55% van de patiënten, maar is in de grote meerderheid van de gevallen voorbijgaand en verdwijnt binnen drie tot zes maanden met een aangepaste behandeling. [1] »
- `/en/laser-risks/` : « Postoperative dry eye affects 20 to 55% of patients depending on the studies, but in the vast majority of cases is transient and resolves in three to six months with appropriate treatment. [1] »

Pour un même mois postopératoire, le site donne donc 40 % (page Femto-LASIK) et 60 % (page risques), et pour la résolution « 3 à 6 mois » et « 2 à 5 ans ».

### Source vérifiée
- Toda I. *Dry Eye After LASIK.* Invest Ophthalmol Vis Sci. 2018;59(14):DES109-DES115. PMID 30481814. https://doi.org/10.1167/iovs.17-23538. Revue : les signes et symptômes durent habituellement **environ 1 mois** ; une petite proportion de patients garde des symptômes **plus d'un an**. Les pourcentages 40 %, 60 %, 20 à 40 % et la durée « 2 à 5 ans » ne figurent pas dans le résumé. Le texte intégral reste à consulter.
- Eydelman 2017 (PROWL, PMID 27893066, https://doi.org/10.1001/jamaophthalmol.2016.4587) : parmi les patients sans symptôme de sécheresse avant l'opération, environ 28 % avaient des symptômes légers à sévères à 3 mois.
- Shoja 2007 (PMID 17294376) et Cohen 2018 n'ont pas été vérifiés en détail.

### Formulations proposées (à harmoniser sur toutes les pages)
> FR : La sécheresse est fréquente le premier mois après un Femto-LASIK, puis diminue chez la plupart des patients au cours des mois suivants ; une petite proportion garde des symptômes au-delà d'un an (Toda 2018). Dans les études PROWL, environ 28 % des patients sans sécheresse avant l'opération en signalaient à 3 mois.
>
> NL : Droge ogen komen vaak voor in de eerste maand na Femto-LASIK en verminderen bij de meeste patiënten in de daaropvolgende maanden; een kleine groep houdt klachten langer dan een jaar (Toda 2018). In de PROWL-studies meldde ongeveer 28 % van de patiënten zonder droge ogen vóór de ingreep klachten na 3 maanden.
>
> EN : Dry eye is common in the first month after Femto-LASIK and decreases in most patients over the following months; a small proportion still has symptoms beyond one year (Toda 2018). In the PROWL studies, about 28% of patients without dry eye before surgery reported symptoms at 3 months.

Si le Dr Sanak tient aux pourcentages par période, il faut une source unique vérifiée et le même chiffre sur toutes les pages.

---

## 8. Risques laser : odds ratio de 223 attribué à la mauvaise population et au mauvais article

**Statut : erreur. À valider par le Dr Sanak.**

### Page concernée
`/risques-laser/` (FR). Cette phrase est propre à la version française.

### Phrase actuelle
« Le facteur de risque le plus discriminant identifié par Santhiago est un Percent Tissue Altered (PTA) ≥ 40 % en LASIK, associé à un odds ratio de 223 chez les patients à topographie suspecte. [11] »
Référence [11] : « Santhiago MR, et al. Role of percent tissue altered on ectasia after LASIK in eyes with suspicious topography. J Refract Surg. 2015;31(4):258-265. doi:10.3928/1081597X-20150319-01. »

### Sources vérifiées
- L'odds ratio de 223 provient de : Santhiago MR, Smadja D, Gomes BF, et al. *Association between the percent tissue altered and post-laser in situ keratomileusis ectasia in eyes with normal preoperative topography.* Am J Ophthalmol. 2014;158(1):87-95.e1. PMID 24727263. https://doi.org/10.1016/j.ajo.2014.04.002. Population : **topographie préopératoire normale** ; 30 yeux avec ectasie (16 patients) contre 174 yeux témoins (88 patients) ; PTA ≥ 40 % présent chez 97 % des ectasies, OR 223.
- L'article cité, Santhiago 2015 (J Refract Surg 31(4):258-265, PMID 25884581), porte sur les topographies suspectes (129 yeux) et ne donne pas d'OR de 223 dans son résumé. Son DOI réel est **10.3928/1081597X-20150319-05** (https://doi.org/10.3928/1081597X-20150319-05), le site indique « -01 ».

### Formulation proposée
> FR : Le facteur de risque le plus discriminant décrit par Santhiago et coll. est un pourcentage de tissu modifié (PTA) ≥ 40 % : chez des yeux à topographie préopératoire normale, il était associé à un odds ratio de 223 (Santhiago 2014). Chez les yeux à topographie suspecte, une ectasie survient pour des PTA plus faibles (Santhiago 2015). [11]

Ajouter la référence Am J Ophthalmol 2014 et corriger le DOI de la référence 2015.

---

## 9. PKR : revue Cochrane Kuryan 2017 citée pour un résultat qu'elle ne contient pas

**Statut : erreur. À valider par le Dr Sanak.**

### Pages concernées
`/pkr/` (FR) et `/pkr-vs-femtolasik/` (FR). Kuryan n'apparaît pas sur les pages NL et EN.

### Phrases actuelles
- `/pkr/` : « Au-delà de cinq ans, les méta-analyses comparatives ne montrent pas de différence significative entre PKR et Femto-LASIK sur l'acuité visuelle finale ni sur la stabilité (Cochrane Kuryan 2017, méta-analyse en réseau Wen 2017). [2] [8] »
- `/pkr-vs-femtolasik/` : « Les méta-analyses comparatives ne montrent pas de différence significative entre la PKR et le Femto-LASIK sur l'acuité sans correction ni sur la meilleure acuité corrigée à 12 mois : la revue Cochrane Kuryan 2017 (11 essais randomisés, 428 yeux) et la méta-analyse en réseau Wen 2017 (48 essais randomisés) convergent sur ce point. [1] [4] »

### Sources vérifiées
- Kuryan J, Cheema A, Chuck RS. *Laser-assisted subepithelial keratectomy (LASEK) versus laser-assisted in-situ keratomileusis (LASIK) for correcting myopia.* Cochrane Database Syst Rev. 2017;2:CD011080. PMID 28197998. https://doi.org/10.1002/14651858.CD011080.pub2.
  - Comparaison **LASEK contre LASIK** : la PKR et le Femto-LASIK en tant que tels sont hors du champ de la revue.
  - **4 essais, 538 yeux de 392 participants**, dont 3 essais (154 participants) analysables ; critère principal à **12 mois** ; preuves de très faible certitude, conclusion d'**incertitude**. Le LASEK atteignait moins souvent ± 0,5 D à 12 mois (RR 0,69).
  - Les chiffres « 11 essais, 428 yeux » ne correspondent pas à cette revue, et aucun résultat au-delà de cinq ans n'y figure.
- Wen D et coll. Am J Ophthalmol. 2017;178:65-78. PMID 28336402. https://doi.org/10.1016/j.ajo.2017.03.013. 48 essais randomisés ; aucune différence d'efficacité, de sécurité, d'aberrations ni de sensibilité au contraste ; meilleure prédictibilité du FS-LASIK (OR 2,29 contre LASIK, 2,16 contre PKR). Ces chiffres, repris sur `/femtolasik/`, sont exacts. La méta-analyse ne porte pas sur un suivi de cinq ans.

### Formulations proposées
> `/pkr/` FR : Dans les comparaisons d'essais randomisés, la PKR et le Femto-LASIK ont une efficacité et une sécurité comparables, le Femto-LASIK gardant un avantage de prédictibilité réfractive (méta-analyse en réseau Wen 2017, 48 essais). [8] À long terme, la PKR garde des résultats stables : à 10 ans, Alió et coll. rapportent une bonne stabilité pour les myopies inférieures à −6 D. [1]
>
> `/pkr-vs-femtolasik/` FR : Dans la méta-analyse en réseau de Wen 2017 (48 essais randomisés), la PKR et le Femto-LASIK donnent une acuité sans correction et une meilleure acuité corrigée comparables ; le Femto-LASIK y est plus prédictible. La revue Cochrane Kuryan 2017, qui compare le LASEK au LASIK (4 essais, 538 yeux), conclut à une incertitude faute d'essais de qualité suffisante.

La référence Alió 2008 (Am J Ophthalmol 145(1):29-36, PMID 18154752) existe ; son contenu détaillé (stabilité à 10 ans) est à confirmer par le Dr Sanak avant d'être utilisé ainsi.

---

## 10. PKR : Margarit 2024 présenté comme « l'étude de référence »

**Statut : imprécision. À valider par le Dr Sanak.**

### Page concernée
`/pkr/` (FR) ; les pages NL et EN ne contiennent pas ces chiffres (écart entre langues).

### Phrases actuelles
- Encadré : « Résultats à 12 mois (TransPRK SmartPulse) : 96 % des yeux dans ± 0,50 D et 100 % dans ± 1,00 D de l'emmétropie visée, 100 % atteignent une acuité sans correction ≥ 20/25 (Margarit 2024). »
- Corps : « L'étude de référence sur le TransPRK avec technologie SmartPulse (Margarit 2024, J Clin Med ) rapporte 96 % des yeux dans ± 0,50 D de l'emmétropie visée à 12 mois, 100 % dans ± 1,00 D, et 100 % atteignant une acuité sans correction supérieure ou égale à 20/25. [6] »
- Plus loin : « l'incidence de haze significatif dans les cohortes contemporaines TransPRK est inférieure à 10 % »

### Source vérifiée
Margarit DA, Stanca HT, Mocanu V, et al. J Clin Med. 2024;13(20):6182. PMID 39458130, PMCID PMC11508999. https://doi.org/10.3390/jcm13206182. Étude **rétrospective monocentrique** (Timișoara), **92 yeux de 46 patients**, âge moyen 29 ans, suivi 12 mois, laser SCHWIND Amaris 750S. À 12 mois : UDVA ≥ 20/25 chez 100 %, 96 % à ± 0,50 D, astigmatisme ≤ 0,50 D chez 99 %, haze chez **8,70 %** des yeux. Le chiffre « 100 % à ± 1,00 D » ne figure pas dans le résumé ; le texte intégral PMC n'a pas été consulté pour ce point.

### Formulation proposée
> FR : Une étude rétrospective de 92 yeux opérés en TransPRK SmartPulse (Margarit 2024, J Clin Med) rapporte à 12 mois 96 % des yeux à ± 0,50 D de la correction visée et 100 % avec une acuité sans correction d'au moins 20/25 ; un haze est survenu chez 8,7 % des yeux. [6]

Retirer « 100 % dans ± 1,00 D » de l'encadré tant que ce chiffre n'est pas confirmé dans le texte intégral. Si le Dr Sanak opère avec un autre laser (le site mentionne l'Alcon WaveLight EX500 pour le Femto-LASIK), préciser que ces résultats concernent la plateforme SCHWIND.

---

## 11. Implants trifocaux : Zhu 2023 et Zhu 2025 appliqués au PRELEX et à FineVision

**Statut : imprécision. À valider par le Dr Sanak.**

### Pages concernées
`/prelex/`, `/presbytie/`, `/cataracte/` (FR). Les pages NL et EN du PRELEX ne donnent pas ces chiffres (écart entre langues).

### Phrases actuelles
- `/prelex/` : « La méta-analyse bayésienne de Zhu et coll. (13 études, 513 patients avec IOL trifocaux type PanOptix/FineVision) rapporte une indépendance complète aux lunettes chez 91,6 % des patients, avec 95,9 % pour la vision de loin, 96,3 % pour l'intermédiaire et 89,6 % pour le près. [2] [4] »
- `/prelex/`, encadré : « Halos rapportés dans 44 % des cas mais sévères chez moins de 5 %. »
- `/presbytie/`, encadré : « Résultats chiffrés : implants trifocaux (PanOptix, FineVision) : 91,6 % d'indépendance complète aux lunettes (méta-analyse de Zhu et coll. 2023, 13 études, 513 patients). »
- `/cataracte/` : « Halos rapportés dans 44 % des cas, sévères chez moins de 5 % et vraiment gênants chez moins de 3 %. [3] [6] »

### Sources vérifiées
- Zhu D, Ren S, Mills K, Hull J, Dhariwal M. Ophthalmol Ther. 2023;12(2):1157-1171. PMID 36745314. https://doi.org/10.1007/s40123-023-00657-5. Méta-analyse bayésienne limitée à l'implant **AcrySof PanOptix** (TFNTXX/TFATXX), chez des patients opérés de la **cataracte** ; 13 études, 513 patients : indépendance complète 91,6 % (IC 86,8-95,9 %). Les taux par distance (89,6 % près, 96,3 % intermédiaire, 95,9 % loin) portent sur **603 patients**. FineVision n'est pas inclus. Auteurs financés en partie par Alcon (fabricant de PanOptix).
- Zhu D, Karki S, Dhariwal M, Soini E, Asseburg C. Ophthalmol Ther. 2025;14(2):379-390. PMID 39718735. https://doi.org/10.1007/s40123-024-01085-9. PanOptix bilatéral, cataracte, 11 études, 580 patients, suivi 1 à 12 mois : halos 43,9 %, éblouissement 33,6 %, starbursts 30,4 % ; halos **sévères 5,4 %**, halos très gênants 1,4 %. Les auteurs résument : environ 5 % de troubles sévères et 3 % de troubles très gênants, tous types confondus.

### Formulations proposées
> `/prelex/` FR : Chez des patients opérés de la cataracte avec l'implant trifocal PanOptix, la méta-analyse de Zhu et coll. (2023, 13 études, 513 patients) rapporte une indépendance complète aux lunettes chez 91,6 % d'entre eux. Ces résultats proviennent de la chirurgie de la cataracte ; ils servent de repère pour le PRELEX, qui utilise la même technique. [4]
>
> `/prelex/` et `/cataracte/` FR, halos : Avec l'implant PanOptix, 44 % des patients signalent des halos ; ils sont jugés sévères par environ 5 % et très gênants par moins de 2 % (Zhu et coll. 2025, 580 patients).
>
> `/presbytie/` FR, encadré : Résultats chiffrés : implant trifocal PanOptix, 91,6 % d'indépendance complète aux lunettes après chirurgie de la cataracte (méta-analyse de Zhu et coll. 2023, 13 études, 513 patients).

Si ces chiffres sont ajoutés aux pages NL et EN :
> NL : Bij patiënten die een cataractoperatie met het trifocale PanOptix-implantaat ondergingen, meldt de meta-analyse van Zhu e.a. (2023, 13 studies, 513 patiënten) volledige onafhankelijkheid van een bril bij 91,6 %. Halo's worden door 44 % gemeld, ernstig bij ongeveer 5 % (Zhu e.a. 2025).
>
> EN : In patients who had cataract surgery with the PanOptix trifocal implant, the meta-analysis by Zhu et al. (2023, 13 studies, 513 patients) reports complete spectacle independence in 91.6%. Halos are reported by 44%, severe in about 5% (Zhu et al. 2025).

---

## 12. ICL : réversibilité présentée de façon absolue

**Statut : formulation à nuancer. À valider par le Dr Sanak.**

### Pages concernées
`/icl/`, `/nl/icl/`, `/en/icl/` (encadré, corps et FAQ, y compris le JSON-LD `FAQPage` qui reprend la réponse).

### Phrases actuelles
- FR, encadré : « Réversibilité : implant retirable ou remplaçable à tout moment. »
- FR, corps : « C'est un point qui distingue les ICL de toute autre technique réfractive. L'implant peut être retiré ou échangé à tout moment si les besoins visuels évoluent. [...] Cette flexibilité est propre à l'ICL. [4] »
- FR, FAQ et JSON-LD : « Oui. L'implant peut être retiré ou échangé à tout moment si les besoins visuels évoluent. »
- NL : « Omkeerbaarheid : implantaat op elk moment verwijderbaar of vervangbaar. » ; « Geen enkele andere refractieve techniek biedt deze flexibiliteit. [4] »
- EN : « Reversibility : implant can be removed or exchanged at any time. » ; « No other refractive technique offers this flexibility. [4] »
- NL uniquement, sur le Collamer : « Het degradeert niet, calcificeert niet, veroorzaakt geen ontstekingsreactie. » (phrase absente en FR et EN, écart entre langues).

### Source vérifiée
Parkhurst 2025 (PMID 40937096, https://doi.org/10.2147/OPTH.S537739) : l'explantation et l'échange sont possibles et ont été réalisés (2 échanges pour vault élevé, 1 explantation pour halos, explantations avec chirurgie de la cataracte), mais chaque geste est une chirurgie intraoculaire ; la perte endothéliale moyenne atteint 6,7 % à 3 ans et 20,5 % des yeux perdent au moins 10 % de cellules. Cette perte persiste après retrait de l'implant. La référence [4] (Sanders 2003) ne traite pas de la réversibilité. Le PRELEX et la cataracte reposent aussi sur un implant échangeable, ce qui rend « propre à l'ICL » discutable.

### Formulations proposées
> FR, encadré : Réversibilité : l'implant peut être retiré ou échangé par une nouvelle intervention si nécessaire ; la cornée n'ayant pas été modifiée, l'œil retrouve sa correction d'origine.
>
> FR, FAQ (et JSON-LD) : Oui, dans le sens où l'implant peut être retiré ou échangé lors d'une nouvelle intervention, la cornée restant intacte. C'est une chirurgie à l'intérieur de l'œil, décidée seulement si elle apporte un bénéfice clair.
>
> NL : Omkeerbaarheid : het implantaat kan bij een nieuwe ingreep verwijderd of vervangen worden; omdat het hoornvlies onaangeroerd bleef, keert het oog terug naar zijn oorspronkelijke correctie.
>
> EN : Reversibility : the implant can be removed or exchanged during a further procedure if needed; since the cornea was left untouched, the eye returns to its original correction.

Pour la phrase NL sur le Collamer, l'aligner sur le FR : « Het blijft stabiel in de tijd: structuur, transparantie en soepelheid blijven na jaren behouden. »

---

## 13. Seuils −6 / −8 D : repères de pratique présentés comme des règles, incohérents entre pages

**Statut : repère de pratique à confirmer. À valider par le Dr Sanak.**

### Phrases actuelles
- `/myopie/` FR, encadré : « Solutions chirurgicales : Femto-LASIK, PKR jusqu'à -8 D, implants ICL au-delà. » (NL : « Femto-LASIK, PRK tot -8 D, ICL-implantaten daarboven. » ; EN : « Femto-LASIK, PRK up to -8 D, ICL implants beyond. »)
- `/pkr/` FR : « Les guidelines ESCRS 2025 fixent le domaine d'indication de la PKR jusqu'à −6 D de myopie , +3 D d' hypermétropie et 4 D d' astigmatisme . » (NL/EN : « Voor bijziendheid tot 6 D [...] » / « For myopia up to 6 D [...] »)
- `/femtolasik-vs-icl/` FR : « Femto-LASIK : myopies jusqu'à -8 à -10 D » et « la plupart des chirurgiens réfractifs considèrent aujourd'hui l'ICL comme la technique de référence dès que la myopie dépasse -8 à -10 D. » (NL et EN identiques)
- `/icl/` FR : « Au-delà de −8 D, le laser retirerait trop de tissu cornéen. » ; FAQ et JSON-LD : « ce qui limite son usage aux corrections d'environ −8 D »
- `/nl/femto-lasik/` et `/en/femto-lasik/` : « bijziendheid tot -8 D » / « myopia up to -8 D ».
- `/myopie/` FR : « Point de vigilance : forte myopie au-delà de -6 D → suivi rétinien annuel recommandé. » attribué à la Société Française d'Ophtalmologie.

### Analyse
- La PKR est donnée jusqu'à −8 D sur la page myopie et jusqu'à −6 D sur la page PKR.
- Le Femto-LASIK est donné jusqu'à −8 D (pages Femto-LASIK NL/EN, ICL) et jusqu'à −8 à −10 D (page comparatif).
- « La plupart des chirurgiens réfractifs » n'est appuyé par aucune référence.
- Les « guidelines ESCRS 2025 » ne sont pas indexées sur PubMed et n'ont pas pu être vérifiées ; la référence [9] de la page PKR n'apparaît pas dans la liste extraite.
- La recommandation de fond d'œil annuel au-delà de −6 D attribuée à la SFO n'a pas pu être vérifiée (document non indexé sur PubMed).
- Pour mémoire, l'étude FDA EVO incluait des myopies dès −3 D (Parkhurst 2025) : la limite basse de l'ICL relève donc du choix du chirurgien.

### Formulation proposée (exemple pour la page myopie, à décliner)
> FR : Solutions chirurgicales : le laser (Femto-LASIK ou PKR) jusqu'à environ −6 à −8 D selon l'épaisseur de la cornée, l'implant ICL au-delà ou quand la cornée ne s'y prête pas. Ce seuil est un repère de ma pratique ; le bilan le fixe pour chaque œil.
>
> NL : Chirurgische oplossingen : laser (Femto-LASIK of PRK) tot ongeveer −6 à −8 D, afhankelijk van de hoornvliesdikte, ICL daarboven of wanneer het hoornvlies niet geschikt is. Deze grens is een richtpunt uit mijn praktijk; het vooronderzoek bepaalt ze per oog.
>
> EN : Surgical options : laser (Femto-LASIK or PRK) up to about −6 to −8 D depending on corneal thickness, ICL beyond that or when the cornea is unsuitable. This threshold is a guide from my practice; the preoperative exam sets it for each eye.

Le Dr Sanak choisit une seule valeur par technique (PKR, Femto-LASIK, ICL), reprise à l'identique sur toutes les pages et dans les JSON-LD.

---

## 14. ICL : âge limite, plage de correction et récupération

**Statut : repère de pratique à confirmer. À valider par le Dr Sanak.**

### Phrases actuelles
- FR : « Contre-indications : chambre antérieure trop étroite, densité endothéliale insuffisante, patients de plus de 40 ans (préférer PRELEX). » ; FAQ et JSON-LD : « Je pose des ICL jusqu'à 40 ans. » (NL et EN identiques)
- FR : « Indications principales : forte myopie de -6 à -18 D » ; « corrige jusqu'à −18 D »
- FR, encadré : « Récupération : vision fonctionnelle en 24 à 48 heures, stabilisation en 1 mois. » ; corps : « La plupart des patients décrivent une vision fonctionnelle le soir même, et une vision stable en quelques jours. [2] » (même écart en NL et EN)

### Analyse
- L'étude FDA EVO incluait des patients de **21 à 45 ans** (Parkhurst 2025, PMID 40937096). La limite de 40 ans est donc un choix de pratique, présenté comme une contre-indication.
- La plage étudiée par la FDA allait de −3 à −20 D d'équivalent sphérique (inclusion) ; la plage −6 à −18 D correspond plutôt au marquage européen et au choix du chirurgien, non vérifiable sur PubMed.
- La récupération est donnée en « 24 à 48 heures » dans l'encadré et « le soir même » dans le corps, avec une référence [2] erronée (voir point 2).

### Formulations proposées
> FR, encadré : Contre-indications : chambre antérieure trop étroite, densité endothéliale insuffisante. Repère de ma pratique : je pose des ICL jusqu'à 40 ans ; au-delà, le PRELEX est souvent plus logique.
>
> FR, encadré : Récupération : vision fonctionnelle dès le soir ou le lendemain, stabilisation en quelques semaines.
>
> NL : Contra-indicaties : te nauwe voorste oogkamer, onvoldoende endotheeldichtheid. Richtpunt uit mijn praktijk: ik plaats ICL tot 40 jaar; daarboven is PRELEX vaak logischer.
>
> EN : Contraindications : anterior chamber too narrow, insufficient endothelial density. Guide from my practice: I place ICLs up to age 40; beyond that, PRELEX is often more logical.

---

## 15. PRELEX : âges et durée de neuroadaptation variables d'une page à l'autre ; DOI erroné

**Statut : repère de pratique à confirmer, et erreur de DOI. À valider par le Dr Sanak.**

### Phrases actuelles (âge)
- `/prelex/` FR, encadré : « Indications principales : hypermétropes presbytes > 45 ans [...] » ; corps : « Le PRELEX s'adresse aux patients de plus de 45 ans présentant une presbytie installée [...] »
- `/prelex/` FR, FAQ : « À partir de 45 ans pour un hypermétrope presbyte, où le PRELEX est l'indication de première intention. Pour une presbytie isolée, le profil typique commence à 50 ans, quand le cristallin a fini de durcir. » ; autre FAQ : « Le PRELEX remplace le cristallin et est la solution de référence après 50 ans. »
- `/presbytie/` FR : « PRELEX (> 45 ans) » ; « Entre 45 et 55 ans, le PRELEX est souvent discuté. » ; « En général après 45-50 ans » ; « généralement après 48-50 ans ».

Le site donne donc 45, 45-50, 48-50, 45-55 et 50 ans selon les endroits. La consigne de départ (« après 40 ou 45 ans ») ne se retrouve pas telle quelle, mais la dispersion des seuils pose le même problème.

### Phrases actuelles (neuroadaptation)
- `/prelex/` FR, encadré : « Adaptation neurologique aux implants multifocaux : jusqu'à 1 an, 6 mois en moyenne. » (NL : « tot 1 jaar, 6 maanden gemiddeld » ; EN : « up to 1 year, 6 months on average »)
- `/prelex/` FR, corps : « L'adaptation neurologique aux implants multifocaux, si elle est nécessaire, prend généralement un à trois mois. [3] » (NL et EN identiques)
- `/prelex/` FR, FAQ : « L'adaptation neurologique aux implants multifocaux se fait sur deux à trois mois. »

### Source vérifiée (référence [3])
Le site cite « Nishi Y, Nishi H, Fukui M, Tatsumichi M, Nishi K. Clinical assessment of brain adaptation following multifocal intraocular lens implantation. BMC Ophthalmol. 2025;25:116. doi:10.1186/s12886-025-03946-8. »
- Sur PubMed : PMID 40055631, PMCID PMC11887361, DOI réel **10.1186/s12886-025-03955-7** (https://doi.org/10.1186/s12886-025-03955-7). Auteurs : Nishi Y, Nishi H, Fukui M, Tatsumichi M, Nishi K, Nishi O.
- Contenu : étude pilote rétrospective de **24 patients opérés de la cataracte**, qui relie la vitesse d'adaptation au temps de passation du MMSE. Les durées « 1 à 3 mois » et « 6 mois en moyenne » sont absentes de cet article.

### Formulations proposées
> FR, encadré : Récupération : vision fonctionnelle dès le lendemain, stabilisation en 2 à 4 semaines. L'adaptation aux implants multifocaux prend le plus souvent quelques semaines à quelques mois, parfois davantage.
>
> NL : Herstel : functioneel zicht vanaf de dag na de ingreep, stabilisatie in 2 tot 4 weken. De aanpassing aan multifocale implantaten duurt meestal enkele weken tot enkele maanden, soms langer.
>
> EN : Recovery : functional vision from the day after surgery, stabilisation in 2 to 4 weeks. Adapting to multifocal implants usually takes a few weeks to a few months, sometimes longer.
>
> FR, âge (à reprendre sur les pages PRELEX et presbytie) : Repère de ma pratique : le PRELEX se discute à partir de 45 ans chez l'hypermétrope presbyte, et vers 50 ans pour une presbytie isolée.

Corriger le DOI Nishi 2025 dans les trois langues.

---

## 16. Halos après LASIK : PROWL cité au-delà de son résumé

**Statut : imprécision mineure. À valider par le Dr Sanak.**

### Pages concernées
`/femtolasik/` et `/risques-laser/` (FR) ; sur `/risques-laser/`, la page FR ajoute une phrase absente des pages NL et EN.

### Phrases actuelles
- `/femtolasik/` : « Les études FDA PROWL-1 et PROWL-2 (Eydelman 2017, 574 patients suivis sur questionnaires validés) documentent l'apparition de nouveaux symptômes visuels chez 43 à 46 % des patients à 3 mois, avec disparition progressive dans la majorité des cas. [6] »
- `/risques-laser/` : « [...] avec disparition progressive dans la majorité des cas. Moins de 1 % rapportent une gêne majeure dans leurs activités quotidiennes. [2] [9] »

### Source vérifiée
Eydelman M et coll. JAMA Ophthalmol. 2017;135(1):13-22. PMID 27893066. https://doi.org/10.1001/jamaophthalmol.2016.4587. 262 militaires (PROWL-1) et 312 civils (PROWL-2), soit 574 participants ; questionnaires à 1 et 3 mois (et 6 mois pour PROWL-2). Nouveaux symptômes visuels à 3 mois : 43 % et 46 % : chiffres exacts. La « disparition progressive dans la majorité des cas » et le « moins de 1 % » de gêne majeure ne figurent pas dans le résumé ; le suivi s'arrête à 3 ou 6 mois. Le résumé insiste au contraire sur la nécessité d'informer les patients de ces nouveaux symptômes.

### Formulations proposées
> FR : Les études FDA PROWL-1 et PROWL-2 (Eydelman 2017, 574 patients) rapportent de nouveaux symptômes visuels (halos, éblouissement, images doubles) chez 43 à 46 % des patients à 3 mois. Ils diminuent le plus souvent avec le temps, et j'en parle systématiquement avant l'intervention. [6]
>
> NL : De FDA-studies PROWL-1 en PROWL-2 (Eydelman 2017, 574 patiënten) melden nieuwe visuele klachten (halo's, verblinding, dubbelzien) bij 43 tot 46 % van de patiënten na 3 maanden. Meestal nemen ze in de loop van de tijd af, en ik bespreek ze altijd vóór de ingreep.
>
> EN : The FDA PROWL-1 and PROWL-2 studies (Eydelman 2017, 574 patients) report new visual symptoms (halos, glare, double images) in 43 to 46% of patients at 3 months. They usually decrease over time, and I always discuss them before surgery.

Supprimer « Moins de 1 % rapportent une gêne majeure » ou le sourcer.

---

## 17. Remboursement : affirmations à confirmer auprès de sources officielles

**Statut : à confirmer hors PubMed. À valider par le Dr Sanak.**

### Phrases actuelles
- `/myopie/` FR : « La chirurgie réfractive reste à charge du patient en Belgique : l'INAMI la considère comme une alternative aux lunettes. »
- `/femtolasik-vs-icl/` FR : « Certaines mutuelles complémentaires belges proposent une prime de 100 à 500 € pour la chirurgie réfractive, quelle que soit la technique. Cette prime doit être demandée avant l'opération. » (NL : « Sommige aanvullende Belgische ziekenfondsverzekeringen bieden een tussenkomst van 100 tot 500 € [...] » ; EN : « Some supplementary health insurers offer a bonus of 100 to 500 euros. »)
- `/presbytie/` FR : « Le bilan préopératoire est facturé séparément et partiellement remboursé selon la mutuelle. »
- `/cataracte/` FR : « En Belgique, elle est remboursée par l'assurance maladie obligatoire dès lors que la cataracte affecte suffisamment la vision. »

### Analyse
Ces points ne relèvent pas de la littérature médicale et n'ont pas pu être vérifiés via PubMed. Il faut les confronter aux sources officielles (nomenclature INAMI/RIZIV, conditions actuelles des mutuelles) :
- la formulation « alternative aux lunettes » attribuée à l'INAMI demande une source officielle ;
- la fourchette 100 à 500 € et l'obligation de demande préalable dépendent de chaque mutuelle et changent souvent ;
- sur la page EN `/en/femto-lasik-vs-icl/`, « INAMI » est employé seul ; « INAMI/RIZIV (Belgian national health insurance) » serait plus clair pour un lecteur anglophone ;
- le renvoi NL vers « la page vooronderzoek » pour les modalités diffère du FR, qui renvoie vers « la page tarifs ».

### Formulation proposée
> FR : La chirurgie réfractive reste à charge du patient en Belgique. Certaines mutuelles accordent une prime dans le cadre de leur assurance complémentaire : le montant et les conditions varient, il vaut mieux les vérifier auprès de votre mutuelle avant l'intervention.
>
> NL : Refractieve chirurgie blijft in België ten laste van de patiënt. Sommige ziekenfondsen geven een tegemoetkoming via hun aanvullende verzekering: bedrag en voorwaarden verschillen, controleer ze best vóór de ingreep bij uw ziekenfonds.
>
> EN : Refractive surgery is paid by the patient in Belgium. Some health insurance funds (mutualités/ziekenfondsen) offer a contribution through their supplementary cover: amounts and conditions vary, so check with your fund before surgery.

---

## Affirmations vérifiées et exactes (pour information)

- Schallhorn 2017 (PMID 28532931, https://doi.org/10.1016/j.jcrs.2017.01.017) : 26/564 165 yeux après LASIK (0,0046 %) et 11/81 792 après PKR (1 cas sur 7 434, soit 0,013 %), HR 2,92. Les chiffres du site (0,005 % et 0,013 %, « environ trois fois ») sont exacts. Le résumé PubMed affiche « 0.0013% » pour la PKR, valeur incohérente avec « 1 case per 7434 » ; un erratum existe (PMID 29502611).
- Bohac 2018 (PMID 30359155, https://doi.org/10.1080/08820538.2018.1539183) : 30 167 yeux, suivi 2 à 8 ans, ectasie 0,033 %. Exact ; les 10 cas concernaient tous des volets au microkératome.
- Moshirfar 2021 (PMID 34300233, https://doi.org/10.3390/jcm10143067) : 14 985 yeux, DLK 4,3 %, 76 stades II, 25 stades III, 3 stades IV. Exact.
- Wen 2017 (PMID 28336402) : OR 2,29 et 2,16. Exact.
- Chung 2025 (PMID 39142448) et Igarashi 2014 (PMID 24239774) : chiffres exacts (voir point 1).
- Holden 2016 (PMID 26875007) : exact.
- Approbation FDA de l'EVO le 25 mars 2022 : confirmée par Packer 2022 (PMID 35645557).
- GEMINI 1 (Waring 2022, PMID 35238902, https://doi.org/10.1001/jamaophthalmol.2022.0059) : 30,7 % avec un gain de 3 lignes ou plus à J30 heure 3, début d'effet à 15 minutes. Les taux de céphalées cités sur `/presbytie/` (8,8 % contre 3,4 %) ne figurent pas dans le résumé et n'ont pas été vérifiés.

## Points non vérifiés faute d'accès

- Recommandations ESCRS 2025 sur les indications de la PKR et recommandation SFO sur le fond d'œil annuel au-delà de −6 D : documents non indexés sur PubMed.
- Références Cochener 2011, Brenner 2023, Lundström 2013 et 2022 (EUREQUO), Narayan 2023, Shoja 2007, Cohen 2018, Majmudar 2015, Erie 2005, Iskander 2001, Hong 2014, Sánchez-González 2021, Wallau 2009, Shortt 2013, Akram 2025, Alió 2008 : existence non contrôlée ou contrôlée sans relecture des chiffres associés, faute de temps dans cet audit ciblé.
- Numéro de dossier FDA « P030016/S035 » : non vérifiable via PubMed.
