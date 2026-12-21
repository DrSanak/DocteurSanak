# Audit et refonte graphique, accessibilité, rendez-vous : 21 décembre 2026

Branche : `refonte/audit-design-a11y` (partie de `main` après la PR #37). Rien n'est publié en production : la branche attend votre validation.

Documents liés, dans ce dossier `seo/` :
- `validation-medicale-2026-12-21.md` : 17 points scientifiques, avec la phrase actuelle, la source vérifiée sur PubMed et la formulation proposée en FR, NL et EN. **Aucune de ces corrections n'est appliquée.**
- `confidentialite-ecarts-2026-12-21.md` : 10 écarts entre la politique de confidentialité et le code, avec un paragraphe corrigé pour chacun. **Aucune modification juridique n'est appliquée.**
- `audit-2026-12-21/` : captures avant et après, mesures avant (`mesures-avant.json`).

## 1. Problèmes trouvés

1. **Quatre feuilles de style concurrentes.** `prelex.css`, `comparison.css` et `rendez-vous.css` étaient des copies anciennes de `base.css` (environ 150 règles sur 170 identiques). Elles portaient un logo à 110 px de haut (364 × 110 sur 37 pages au lieu de 192 × 58), un bandeau de titre de 55 % de la hauteur d'écran et des tailles de texte plus petites (texte courant à 15 px sur les pages NL et EN d'intervention).
2. **Textes trop petits.** Menu à 13 px, langues à 12 px, étiquettes à 11 px, références à 12-13 px, pied de page à 12 px, cartes à 13 px, boutons à 13-14 px. Environ 1 400 tailles écrites en dur dans les pages, dont près de 700 sous 15 px.
3. **En-tête différent selon les pages** : hauteur 72, 113, 129, 130 ou 154 px.
4. **Rendez-vous** : premier bouton de réservation à 1 471 px sur ordinateur, à 2 079 px sur mobile. Numéros de téléphone en texte simple, sans lien d'appel. Les pages NL et EN annonçaient « deux lieux de consultation » au lieu de quatre.
5. **Accueil** : boutons à 717 px sur ordinateur et 847 px sur mobile.
6. **Accessibilité** : menus déroulants ouverts seulement au survol (inaccessibles au clavier, liens `href="#"`), pas de lien d'évitement, pas de repère `<main>`, état du menu mobile non annoncé.
7. **Transports** : deux indications fausses : tram 8 à l'arrêt Delta, trams 55 et 92 à Europe-Lambermont. Aucune de ces lignes ne passe à ces arrêts.
8. **Sécurité** : la politique de sécurité du contenu (CSP) autorisait encore Google Tag Manager et Google Analytics, absents du site.
9. **SEO** : six pages juridiques sans hreflang. Tout le reste est propre : canonicals, réciprocité hreflang, sitemap, aucune page orpheline, aucun titre dupliqué, un seul H1 par page.

## 2. Corrections appliquées

- **Système graphique unique** dans `base.css` : couleurs, échelle typographique en rem et clamp(), espacements sur une grille de 8 px, rayons, boutons et focus. Toutes les pages chargent `base.css`, puis au besoin une petite feuille propre à la page.
  - `prelex.css` est supprimée.
  - `comparison.css` (8 règles) et `rendez-vous.css` (22 règles) ne gardent que ce qui est propre à leur page.
  - `home.css` perd ses 70 règles d'en-tête et de pied de page en double.
- **En-tête identique partout** :
  - logo de 192 px de large sur ordinateur, 140 à 160 px sur mobile ; en-tête de 84 px, 68 px sur mobile ;
  - menu complet à 16 px dès 1 480 px, resserré à 14 px entre 1 340 et 1 479 px (variante choisie par le Dr Sanak), menu repliable sous 1 340 px ;
  - le sélecteur de langue reste visible jusqu'à 600 px ;
  - le menu s'ouvre en panneau latéral sur tablette et ordinateur ;
  - sous 480 px, le bouton affiche « Rendez-vous » ; le libellé complet reste lu par les lecteurs d'écran.
- **Menus au clavier** : les intitulés sont des boutons (`aria-expanded`, `aria-controls`). Les menus s'ouvrent au focus et au clic, et se ferment avec Échap ou quand le focus en sort. Le menu mobile annonce son état et se ferme avec Échap.
- **Lien « Aller au contenu »** et repère `<main id="contenu">` sur les 87 pages.
- **Confort de lecture** (bouton « AA ») : taille normale, grande ou très grande, et contraste renforcé. Le réglage est gardé dans le navigateur (localStorage). Rien n'est transmis et aucun widget externe n'est utilisé.
- **Typographie** : aucun texte utile sous 15 px. Les 1 384 tailles écrites en dur dans les pages et le générateur sont converties en rem et remontées au minimum de 15 px.
- **Boutons** : trois niveaux (principal, secondaire, lien). Hauteur minimale de 48 px, texte à 16 px en graisse 600, rayon de 8 px, survol, focus, appui et état désactivé cohérents.
- **`prefers-reduced-motion`** respecté. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.
- **Accueil (FR, NL, EN)** :
  - ordre : nom, spécialité, boutons, puis trois éléments de confiance (FEBO ajouté, responsable de l'ophtalmologie dans quatre cliniques CHIREC, sept langues), puis les deux paragraphes ;
  - H1 et textes validés en PR #35 inchangés ;
  - portrait recadré en 4:5 sur mobile.
- **Pages d'intervention (15)** : « L'essentiel » et « En pratique » côte à côte au-dessus de 960 px, l'un sous l'autre en dessous. Les contre-indications restent dans « L'essentiel », visibles dès le haut de la page.
- **Rendez-vous (FR, NL, EN)**, avec le formulaire existant conservé :
  - trois chemins en haut : prendre une consultation, demander un bilan, « J'ai déjà rendez-vous » (préparation et questionnaire) ;
  - fiches de centre générées depuis `js/centres.js` : téléphone cliquable (`tel:`), « bilan oui / non », accès vérifiés, lien d'itinéraire ;
  - sur Rosa, la fiche indique le lieu et les motifs à choisir ; Europe-Lambermont affiche « par téléphone uniquement » ;
  - aucun nouveau lien de réservation : le profil Rosa reste le seul lien.
- **Accès vérifiés** auprès du CHIREC et de la STIB, consultés le 21/12/2026 :
  - Delta : métro 5 et bus 71/72 ;
  - Parc Léopold : métro Trône et bus 34/38/80/95 ;
  - Europe-Lambermont : tram 7 et bus 64/65, arrêt Chazal ;
  - City Clinic Louise : tram 8/93 et bus 38/60, arrêt Vleurgat.
  - « Proximité du Parlement européen » retirée sur 6 pages : le CHIREC ne le mentionne pas. La gare de Luxembourg à 300 m est confirmée.
- **Questionnaire (FR, NL, EN)** :
  - bouton « Commencer le questionnaire » en haut ;
  - libellés à 18 px, champs à 17 px, focus plus visible, erreurs en gras ;
  - les 5 étapes, la logique, le calcul et la transmission sont inchangés.
- **CSP** : Google Tag Manager, Google Analytics et une empreinte de script devenue inutile sont retirés. Le site n'a aucun script en ligne.
- **Polices** : préchargement des deux fichiers principaux.
- **hreflang** ajouté sur les 6 pages juridiques.
- **NL et EN rendez-vous** : « deux lieux » corrigé en « quatre centres ».

## 3. Fichiers modifiés

- `site_final-3-6/css/` :
  - `base.css` (système commun) ;
  - `home.css`, `comparison.css`, `rendez-vous.css` (allégées) ;
  - `questionnaire.css` (lisibilité) ;
  - `prelex.css` supprimée.
- `site_final-3-6/js/site.js` (nouveau : confort de lecture, menus clavier). `js/centres.js` : accès vérifiés.
- `scripts/centres/generer.mjs` : chemins de rendez-vous, fiches de centre, tailles en rem.
- `site_final-3-6/netlify.toml` : CSP.
- Les 87 pages HTML : lien vers les feuilles de style, script, lien d'évitement, `<main>`, menus en boutons, tailles en rem. Les pages d'accueil, de rendez-vous, du questionnaire et d'intervention ont aussi des changements de structure.

## 4. Tailles de texte, avant et après (mesurées dans Chrome)

| Élément | Avant (ordinateur) | Après (ordinateur) | Après (mobile 375 px) |
|---|---|---|---|
| Menu | 13 px | 16 px | menu repliable, liens à 17 px |
| Sélecteur de langue | 12 px | 16 px | dans le menu |
| H1 pages intérieures | 52 px | 46 px | 32 px |
| H1 accueil | 38 px | 46 px | 32 px |
| H2 | 22-34 px | 33 px | 26 px |
| H3 | 19 px | 23 px | 21 px |
| Introduction d'article | 15-17 px | 20 px | 18 px |
| Texte courant | 15 px (NL/EN) à 17 px | 18 px | 18 px |
| Listes | 15-17 px | 18 px | 18 px |
| Encadrés | 15-17 px | 17 px | 17 px |
| Tableaux | 15 px | 17 px (en-têtes 16 px) | 17 px |
| Questions FAQ | 17 px | 20 px, graisse 600 | 18 px |
| Réponses FAQ | 17 px | 18 px | 18 px |
| Références | 12-13 px | 15 px | 15 px |
| Étiquettes de section | 11 px | 15 px | 15 px |
| Boutons | 13-14 px | 16 px | 16 px (15 px dans l'en-tête) |
| Pied de page | 12 px | 15 px | 15 px |
| Champs du questionnaire | 16 px | 17 px | 17 px |
| Plus petite taille utile | 11 px | 15 px | 15 px |

Les appels de référence en exposant ([1], [2]) restent à 0,8 em, soit environ 12 px. C'est un choix typographique usuel ; ils doivent rester discrets.

## 5. Système graphique (variables CSS dans `base.css`)

- **Couleurs** :
  - `--blue` #143D6B, `--blue-mid` #23578A, `--blue-light` #EAF3FA ;
  - `--text-dark` #262624 ; `--text-mid` #3D403F et `--text-soft` #555856, légèrement assombris pour un contraste supérieur à 7:1 et 5:1 sur blanc ;
  - `--warm` #F7F7F4, `--green` #176B59, `--border` #DCE4EA ;
  - `--focus` #0B57D0.
- **Texte** : `--fs-meta` 15, `--fs-small` 16, `--fs-box` 17, `--fs-body` 18 px ; `--fs-lead` 18 à 20, `--fs-h4` 18 à 20, `--fs-h3` 21 à 23, `--fs-h2` 26 à 33, `--fs-h1` 32 à 46 px.
- **Interlignes** : titres 1,22, texte 1,65, listes 1,6, tableaux 1,5. Mesure de 68 caractères.
- **Espacements** : 8, 16, 24, 32, 48, 64, 80 px (`--sp-1` à `--sp-7`). Largeur maximale de 1 180 px.

## 6. Captures

Dans `seo/audit-2026-12-21/` :
- `avant-accueil-1363.jpg` et `apres-accueil-1363.jpg` ;
- `avant-rendez-vous-1363.jpg` et `apres-rendez-vous-1363.jpg` ;
- `avant-mobile-375-320.jpg` et `apres-mobile-375-320.jpg` (accueil et rendez-vous à 375 px, ICL à 320 px).

## 7. Tests effectués

- **Débordement horizontal.** 18 pages, dont l'accueil, ICL et rendez-vous dans les trois langues, myopie, comparatif, questionnaire, tarifs, lieux, cataracte, confidentialité, presbytie et sécheresse. Largeurs testées : 320, 375, 390, 430, 768, 1 024, 1 280, 1 363, 1 440 et 1 920 px. Résultat : aucun débordement, et aucun texte utile sous 15 px.
- **Menu complet sur une ligne.** Mesuré à 1 500, 1 536, 1 600 et 1 920 px, en FR, NL et EN.
- **Menus déroulants au clavier.** Testés sur /nl/icl/ à 1 600 px : ouverture au focus, `aria-expanded` à vrai au clic, fermeture avec Échap.
- **Menu mobile et panneau de confort de lecture.** Ouverts et fermés à la souris et avec Échap.
- **Questionnaire.** La page se charge sans erreur dans la console. Un clic sur « Continuer » avec des champs vides affiche bien les 4 erreurs attendues. Aucun envoi n'a été fait.
- **Générateur des centres.** `--verifier` : 0 page à régénérer.
- **JSON-LD.** 0 erreur sur toutes les pages.
- **Liens internes.** 6 664 vérifiés, 0 cassé, 0 ancre manquante.
- **Structure HTML.** Un seul `<main>` et un seul H1 par page.
- **Tirets cadratins.** 0 dans les fichiers modifiés ; les anciens commentaires CSS ont été nettoyés.
- **Non testé.** Zoom navigateur à 200 % avec Chrome : le zoom ne se pilote pas depuis l'extension. Les largeurs de 640 à 960 px reproduisent l'essentiel de son effet, puisqu'un écran de 1 280 px zoomé à 200 % équivaut à 640 px. Le contrôle « très grande taille » (125 %) a aussi été ouvert sans débordement apparent, mais pas mesuré page par page.
- **Non testé.** Lecteur d'écran réel (VoiceOver), Safari, Firefox, appareils iOS et Android réels.

## 8. Accessibilité (WCAG 2.2 AA)

**Fait :**
- focus visible de 3 px ;
- lien d'évitement et repère `<main>` ;
- menus utilisables au clavier ;
- cibles d'au moins 44 à 48 px ;
- texte minimal à 15 px ;
- reflow à 320 px sans défilement horizontal ;
- `prefers-reduced-motion` respecté ;
- contraste renforcé disponible ;
- zoom jamais bloqué (le viewport ne contient ni `user-scalable=no` ni `maximum-scale`) ;
- libellés du questionnaire et messages d'erreur plus lisibles.

**Reste à faire :**
- audit au lecteur d'écran ;
- vérification des textes alternatifs des schémas SVG ;
- tableaux de comparaison sur mobile à revoir un par un (ils tiennent à 320 px, mais certains sont denses) ;
- liens « → » répétés, dont l'intitulé seul est parfois peu explicite.

## 9. SEO et GEO

**Contrôlé :**
- canonicals, réciprocité hreflang, sitemap, pages orphelines, titres dupliqués, H1 unique et JSON-LD valide : aucun défaut, hormis l'absence de hreflang sur les 6 pages juridiques, maintenant corrigée ;
- `@id` du médecin stable (`#physician`, 179 références).

**Robots.txt inchangé** (`Allow: /` pour tous les robots, dont Googlebot, Bingbot, OAI-SearchBot, PerplexityBot et GPTBot). Votre préférence sur GPTBot reste donc telle quelle. Si vous voulez autoriser la recherche des IA sans autoriser l'entraînement, il faudra le dire explicitement.

**Pas encore fait :**
- revue détaillée des types JSON-LD page par page (MedicalProcedure, Hospital, BreadcrumbList) ;
- renforcement du maillage myopie → forte myopie → ICL → comparatif → bilan → tarifs → rendez-vous ;
- pages de forte myopie et de choix des implants de cataracte.

Ce sont des changements de contenu : je préfère les traiter dans une branche séparée.

## 10. Performance

- **Fait :**
  - polices auto-hébergées et préchargées ;
  - une feuille de style de moins à télécharger sur 28 pages, et les feuilles allégées pèsent moins ;
  - un script commun de 6 Ko.
- **Images** : 204 Ko au total, déjà en WebP pour le portrait et le logo.
- **Aucune mesure Lighthouse ni donnée terrain (CrUX)** n'a été réalisée dans cette session. Pour avoir des chiffres réels, il faut lancer PageSpeed Insights sur l'aperçu Netlify, puis sur la production.

## 11. Points médicaux à valider (rien n'est modifié)

Le détail est dans `seo/validation-medicale-2026-12-21.md`. Les plus importants :
1. **ICL.**
   - Les chiffres 90,7 % (± 0,50 D) et 99,0 % (± 1,00 D) sont des résultats **à 3 ans**, pas à 12 mois. L'étude est **Parkhurst et al. 2025** (PMID 40937096) ; Packer n'en est que l'avant-dernier auteur.
   - 629 yeux ont été inclus et 579 évalués à 3 ans, chez des patients de 21 à 45 ans.
   - L'encadré FR et la page comparatif sont concernés. Sur les pages NL et EN, la ligne de résultats est absente.
2. **ICL, références.** Plusieurs sont erronées ou introuvables (Igarashi 2012, Alfonso 2011, titres Sanders 2003 et Igarashi 2014).
3. **Myopie.**
   - Deux essais sur le temps en extérieur sont confondus : Shanghai 2022 et Guangzhou 2015.
   - Le taux de prévalence européen est mal contextualisé.
4. **Repères de pratique à confirmer.**
   - PKR jusqu'à −6 ou −8 D selon les pages.
   - Femto-LASIK à −8 ou −10 D.
   - ICL après 40 ans, plage de −6 à −18 D.
   - Âge de début de la PRELEX : 45, 48 ou 50 ans selon les pages.
   - Temps d'adaptation PRELEX.
   - Réversibilité de l'ICL « à tout moment ».
5. **Sécheresse oculaire, ectasie, Cochrane PKR, PROWL, Zhu (PanOptix).** Chiffres contradictoires ou sources mal décrites.
6. **Remboursement.** « Prime de 100 à 500 € » et INAMI : à confirmer avec des sources belges officielles.

## 12. Actions externes

- **CHIREC (chirec.be).**
  - Retirer Cavell, Jean Monnet et Basilique de votre fiche et ajouter City Clinic Louise.
  - Signaler que le bus 71 est indiqué à Vleurgat alors que la STIB ne l'y fait pas passer.
  - Signaler que les pages NL de Parc Léopold et d'Europe-Lambermont sont en français.
- **Rosa.**
  - Ajouter « première consultation » pour Delta.
  - Retirer Jean Monnet et Cavell.
  - Mettre le 02 434 81 03 pour Parc Léopold.
  - Les fiches du site indiquent les motifs actuellement proposés.
- **Netlify** (tableau de bord), pour finaliser la politique de confidentialité :
  - région d'exécution des fonctions ;
  - Analytics activé ou non ;
  - durée de conservation des soumissions de Forms et purge ;
  - présence de `RATE_LIMIT_SALT`.
- **Brevo** : durée des journaux et contrat de sous-traitance.
- **Messagerie** qui reçoit les PDF : fournisseur et contrat.
- **Google Business Profile** : vérifier les quatre centres.

## 13. Limites

- Aucun déploiement, aucun envoi réel de formulaire ou de questionnaire.
- Ni lecteur d'écran, ni navigateur autre que Chrome, ni appareil mobile réel.
- Zoom à 200 % approché par les largeurs étroites, pas testé avec le zoom du navigateur.
- Pas de mesure de performance.
- Les styles écrits directement dans les pages (environ 1 400 attributs `style`) sont harmonisés en taille, mais pas encore remplacés par des classes. C'est le prochain chantier technique utile.
- Les textes médicaux et juridiques sont inchangés en attendant votre validation.

## 14. Recommandations par priorité

1. **Valider les points médicaux 1 à 3** (ICL, références, myopie). Ce sont des erreurs factuelles visibles.
2. **Valider la politique de confidentialité corrigée**, surtout la durée de conservation de l'empreinte IP. Le texte annonce 2 heures, alors que le code ne purge qu'au passage suivant (correction de code proposée dans le document). Le questionnaire et le profilage sont aussi à mentionner.
3. **Relire l'aperçu de cette branche**, surtout l'en-tête compact sous 1 480 px et la page rendez-vous, puis la fusionner.
4. Mettre à jour Rosa et la fiche CHIREC, pour que les motifs affichés sur le site correspondent.
5. Mesurer avec PageSpeed Insights sur l'aperçu, puis en production.
6. Branche suivante : maillage forte myopie et ICL, pages de choix d'implants, remplacement des styles en ligne par des classes.
