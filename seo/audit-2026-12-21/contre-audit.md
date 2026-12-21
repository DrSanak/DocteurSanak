# Contre-audit du 21 décembre 2026

Ce document examine le résultat de la refonte (branche `refonte/audit-design-a11y`, PR #38) tel qu'il s'affiche dans Chrome, servi en local.

## Méthode

- **Mesures automatiques** sur les 87 pages, à 390 px (smartphone), 820 px (tablette) et 1 363 px (portable) : 261 combinaisons. Pour chacune :
  - débordement horizontal ;
  - texte sous 15 px ;
  - contraste WCAG du texte sur son fond réel (hors fonds en dégradé ou en image) ;
  - sauts dans la hiérarchie des titres ;
  - images sans texte alternatif ;
  - lignes trop longues ;
  - petites cibles tactiles.
- **Planches de captures** : 2 à 5 écrans par page, à différents niveaux de défilement, pour lire chaque page sur toute sa longueur.
- **Parcours par profil** :
  - laser à 25 ans : accueil, Femto-LASIK, rendez-vous ;
  - forte myopie à 35 ans : ICL, comparatif ;
  - presbytie à 50 ans : presbytie, PRELEX ;
  - cataracte à 75 ans : cataracte ;
  - patient malvoyant : taille « très grande » et contraste renforcé, sur mobile ;
  - expatrié anglophone : EN, rendez-vous ;
  - patient néerlandophone : NL, afspraak ;
  - prise de rendez-vous seule.
- **Contrôles techniques** : générateur des centres, JSON-LD, liens et ancres, un seul H1 par page, tirets cadratins.

## Défauts trouvés, du plus grave au moins grave

| # | Défaut | Profil touché | Origine | Statut |
|---|---|---|---|---|
| 1 | Bouton « Commencer le questionnaire » : texte foncé sur fond bleu, contraste de 1,38:1 (minimum 4,5:1), presque illisible | Tous, surtout malvoyant | **Régression de la refonte** | Corrigé |
| 2 | En taille « très grande » sur smartphone, le bouton ☰ du menu sort de l'écran : plus de navigation | Malvoyant | **Régression de la refonte** | Corrigé |
| 3 | Boutons Rosa : le nom du centre, prévu pour les lecteurs d'écran, s'affiche « Réserver sur Rosa  (City Clinic Louise) » avec un double espace | Rendez-vous | **Régression de la refonte** | Corrigé |
| 4 | « L'essentiel » et « En pratique » décalés de 28 px vers la droite par rapport au titre et au reste de la page | Tous, sur ordinateur | **Régression de la refonte** | Corrigé |
| 5 | NL et EN : « Kies op Rosa de locatie "Delta Ziekenhuis" », alors que Rosa affiche probablement les noms français | Néerlandophone, anglophone | Refonte | Corrigé : noms français (« Hôpital Delta ») dans les trois langues, à confirmer sur Rosa |
| 6 | Questionnaire : le bouton « Commencer » venait après trois paragraphes, soit environ 700 px de lecture sur mobile | Rendez-vous, 75 ans | Refonte | Corrigé : placé après le premier paragraphe |
| 7 | Étiquettes « Vous cherchez la technique adaptée ? » et « Prendre rendez-vous » sur fond bleu : contraste de 4,0:1 | Malvoyant | Avant la refonte | Corrigé : 7,9:1 |
| 8 | Bloc auteur (66 pages) : « Prendre rendez-vous sur Rosa » en simple texte bleu de 22 px de haut, cible tactile trop petite | Rendez-vous, 75 ans | Avant la refonte | Corrigé : bouton secondaire de 48 px |
| 9 | Pastille « bilan : non, consultations uniquement » en forme d'ovale déformé quand elle passe sur deux lignes (NL, EN) | Néerlandophone | Refonte | Corrigé |
| 10 | Sauts de titres : H1 vers H3 sur 4 pages juridiques NL/EN, H2 vers H4 sur les 3 comparatifs PKR | Lecteur d'écran | Avant la refonte | Corrigé |
| 11 | EN et NL : deux-points précédés d'une espace à la française (« Phone : », « Telefoon : ») sur 26 pages | Anglophone, néerlandophone | Avant la refonte | Corrigé |
| 12 | Lignes trop longues : paragraphe « Chirurgie réfractive à Bruxelles » de l'accueil sur 1 180 px, soit plus de 120 caractères ; encadré de citation de la page myopie ; introduction du questionnaire | Tous | Avant la refonte | Corrigé : 68 caractères |

**Essai annulé.** J'ai agrandi les légendes des schémas, qui s'affichent à 10-11 px. Les captures ont montré des chevauchements : « 2 · remodelage » se superposait à la mention « docteursanak.com ». J'ai annulé la retouche (point 15 ci-dessous).

J'ai aussi égalisé la hauteur des deux encadrés. Cela laissait un grand vide bleu sous « L'essentiel », et j'ai annulé.

## Problèmes restants, non corrigés

13. **Menu à 14 px entre 1 340 et 1 479 px.** C'est votre choix (variante B), mais c'est sous le plancher de 15 px du cahier des charges. Il est lisible ; à 1 480 px et au-delà, le menu repasse à 16 px.
14. **Pages très longues sur smartphone.**
    - Exemples : cataracte 24 000 px en taille « très grande », Femto-LASIK 18 200 px, ICL 8 500 px sur ordinateur.
    - Un patient de 25 ans qui veut prendre rendez-vous depuis Femto-LASIK doit remonter, ou utiliser le bouton de l'en-tête (toujours visible).
    - C'est une question de contenu : un sommaire repliable ou des sections raccourcies relèvent de vos choix éditoriaux.
15. **Légendes des schémas SVG à 10-11 px** (« charnière », « dans l'épaisseur de la cornée »), sur environ 70 schémas. Pour les corriger sans chevauchement, il faut redessiner chaque schéma ; une règle CSS globale ne suffit pas.
16. **Redondance sur la page rendez-vous.** L'encadré « L'essentiel pour prendre rendez-vous » répète en partie les trois chemins et les fiches de centre. Je l'ai gardé parce qu'il contient les horaires du samedi à Delta et la durée des consultations. Il pourrait être raccourci à ces deux informations.
17. **Accueil : troisième personne puis première personne.** « Le Dr Serdal Sanak est chirurgien… Il pratique… », puis « Qui suis-je : Je traite… ». C'est une question de texte, toujours en attente de votre décision.
18. **Contact direct en EN.** L'anglais dit « I will do my best to see you as soon as possible », le français « La demande est traitée sous quelques jours ouvrés » : les deux promesses diffèrent, à harmoniser selon ce que vous souhaitez dire.
19. **Points médicaux** (`seo/validation-medicale-2026-12-21.md`) **et confidentialité** (`seo/confidentialite-ecarts-2026-12-21.md`) : en attente de votre validation. L'encadré ICL affiche toujours « Résultats à 12 mois… Packer 2025 », et l'encadré Femto-LASIK « Résultats à 12 mois… Sandoval 2016 ».

## Évaluation par profil

- **Patient de 25 ans, laser.**
  - L'accueil mène en un clic à « Chirurgie laser », puis à Femto-LASIK.
  - Le tarif, la récupération et les contre-indications sont lisibles dans « L'essentiel » dès le premier écran.
  - Le bouton de rendez-vous reste visible en haut. La page est très longue (point 14).
- **Patient de 35 ans, forte myopie.**
  - La page ICL donne l'essentiel et la pratique côte à côte.
  - Le tableau « Quand l'implant ICL est préféré au laser » est clair.
  - Le chiffre des résultats est à corriger (point 19).
- **Patiente de 50 ans, presbytie.**
  - Le tableau par âge (40-45, 45-50, 50 et plus) est lisible sur tablette.
  - Les âges de début de la PRELEX diffèrent d'une page à l'autre (document médical, point 15).
- **Patient de 75 ans, cataracte.**
  - En taille « très grande » sur smartphone, le texte est confortable et le menu reste accessible depuis la correction du point 2.
  - Le remboursement INAMI est indiqué en tête.
- **Patient malvoyant.**
  - Contraste renforcé, trois tailles de texte, focus visible et lien « Aller au contenu ».
  - Aucun texte utile sous 15 px, hors menu à 14 px et schémas.
  - Défauts restants : les schémas (point 15).
- **Expatrié anglophone.**
  - Parcours complet en anglais, adresses avec les noms de rues en français, motifs Rosa traduits.
  - Le bouton de l'en-tête devient « Book » sur smartphone.
- **Patient néerlandophone.**
  - Parcours complet en néerlandais, avec « Elsene » et « Oudergem ».
  - Les noms de lieux Rosa sont donnés en français, comme sur Rosa.
- **Prise de rendez-vous seule.**
  - Depuis n'importe quelle page : bouton de l'en-tête, puis trois chemins, puis la fiche du centre avec le téléphone cliquable et le bouton Rosa.
  - Trois actions au maximum.
  - Europe-Lambermont est clairement indiqué « par téléphone uniquement ».

## Vérification finale, après corrections

- **Mesures automatiques** sur les 87 pages à 390, 820 et 1 363 px : 0 débordement, 0 texte utile sous 15 px (hors menu à 14 px voulu), 0 défaut de contraste détecté, 0 saut de titre.
- **Générateur des centres** : 0 page à régénérer.
- **JSON-LD** : 0 erreur. **Liens internes** : 0 cassé. **Ancres** : 0 manquante. **H1** : un seul par page. **Tirets cadratins** : 0.
- **Vérification visuelle** des corrections 1 à 4, 6, 8 et 9.

**Non vérifié :**
- le contraste sur les fonds en dégradé (bandeaux de titre) : le script ne les mesure pas, mais le texte y est bleu foncé sur un fond très clair ;
- lecteur d'écran réel, Safari, Firefox, téléphones réels ;
- zoom navigateur à 200 %.

## Preuves visuelles

Dans ce dossier :
- `contre-audit-icl-1363-apres.jpg` : page ICL sur ordinateur, encadrés alignés sur le titre, menu complet à 14 px ;
- `contre-audit-en-rendez-vous-390.jpg` : page rendez-vous anglaise sur smartphone, en 5 écrans ;
- `comparaison-en-tete-1363.jpg`, ainsi que les captures avant/après de l'accueil, de la page rendez-vous et du mobile.

Les mesures brutes de départ sont dans `mesures-avant.json`.

## Décisions du 21/12/2026 après la simulation

- Menu à 14 px : accepté.
- Longueur des pages : acceptée, le contenu est voulu.
- Légendes des schémas : acceptées à leur taille actuelle.
- Page rendez-vous : l'encadré devient « Durées et horaires » (FR), « Duur en openingsuren » (NL), « Duration and hours » (EN). Il ne garde que les durées et les horaires ; la liste des centres, la mention Rosa et le contact direct, déjà présents plus haut ou plus bas, sont retirés.
- Accueil : la troisième personne puis le « je » sous « Qui suis-je » restent tels quels.
- Contact direct : NL et EN reprennent la promesse française (« quelques jours ouvrés »).
- Encadré ICL : la mention « à 12 mois » est retirée. Le nom d'auteur « Packer 2025 » reste à valider (document de validation médicale).
