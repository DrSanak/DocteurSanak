# Politique de confidentialité : écarts entre le texte et le code (21/12/2026)

Revue en lecture seule : fichiers du projet laissés intacts, fonctions en ligne jamais appelées. Ce document décrit des écarts constatés entre le code et le texte publié ; il ne constitue pas un avis de conformité au RGPD.

Pages comparées : `site_final-3-6/confidentialite/index.html` (FR), `nl/privacy/index.html`, `en/privacy/index.html`, et les mentions légales dans les trois langues. Les trois politiques sont des traductions fidèles l'une de l'autre : chaque écart FR existe à l'identique en NL et en EN, à la même place (numéros de ligne NL/EN = ligne FR moins 4). Chaque correction proposée ci-dessous en FR est donc à reporter dans les deux autres langues.

Rappel : la date « Dernière mise à jour : septembre 2026 » (FR l.166, NL/EN l.162) ne doit changer qu'après relecture réelle du texte corrigé.

---

## 1. Ce que fait le code (inventaire)

### Sous-traitants et services effectivement utilisés

| Service | Rôle | Preuve dans le code | Localisation |
|---|---|---|---|
| Netlify (hébergement statique) | sert toutes les pages | `netlify.toml` | Netlify, Inc., États-Unis (CDN mondial) |
| Netlify Forms | formulaire de contact FR/NL/EN | `rendez-vous/index.html:510` (`data-netlify="true"`), `nl/afspraak/index.html:465`, `en/appointment/index.html:464`, envoi `js/contact-form-fr.js:11` | stockage des soumissions chez Netlify, États-Unis |
| Netlify Functions | réception du questionnaire, calcul, PDF, envoi | `netlify/functions/questionnaire.js`, `netlify.toml` (`[functions]`) | région d'exécution non fixée dans le code : par défaut, Netlify exécute les fonctions aux États-Unis (à vérifier dans Netlify > Site configuration > Functions > Region) |
| Netlify Blobs | compteur anti-abus (empreintes d'IP) | `questionnaire.js:13`, `:38` (`region: 'eu-central-1'`) | Francfort (UE), selon le paramètre du code |
| Brevo (API transactionnelle) | envoi du PDF par email | `questionnaire.js:22`, `:69-85` | Sendinblue SAS, France |
| Boîte de réception `QUESTIONNAIRE_TO` | réception finale du PDF | `questionnaire.js:70` | fournisseur inconnu depuis le code (variable d'environnement) : à identifier |
| pdf-lib | génération du PDF | `package.json`, `lib/pdf.js:175-185` | bibliothèque locale, exécutée dans la fonction ; aucun service externe |

Éléments absents du code :

- Mesure d'audience : aucun script Google Analytics, GTM, Plausible ou autre dans les pages HTML (seuls `base.js`, `home.js`, `contact-form-*.js`, `questionnaire.js` et des blocs JSON-LD sont chargés). Netlify Analytics, s'il est activé, fonctionne côté serveur et n'apparaît pas dans le code : à vérifier dans le tableau de bord.
- Polices : auto-hébergées (`site_final-3-6/fonts/fonts.css`, `font-src 'self'`). Google Fonts absent.
- CDN externes : aucun script, aucune feuille de style, aucun iframe externe. Google Maps et Doctena sont de simples liens sortants (`lieux-de-consultation/`, `rendez-vous/index.html:117`).

Résidu à signaler : la CSP (`site_final-3-6/netlify.toml:11`) autorise encore `googletagmanager.com` et `google-analytics.com` et contient une empreinte `sha256` d'un script en ligne qui n'existe plus dans aucune page. L'effet sur les données est nul aujourd'hui, mais ce résidu est à nettoyer pour que la CSP reflète la politique (« aucun outil de mesure d'audience »).

### Données médicales dans les URL, logs, événements, erreurs

- URL : le questionnaire part en `POST` JSON vers `/.netlify/functions/questionnaire` (`questionnaire.js:406-408`, `questionnaire-schema.js:9`). Le formulaire de contact part en `POST` urlencodé dans le corps de la requête (`contact-form-fr.js:11`). Les réponses ne passent donc jamais par un paramètre GET, une query string ou un fragment `#`.
- Événements analytiques : aucun (pas d'outil d'analyse).
- Logs : la fonction écrit seulement `questionnaire: échec <première ligne du message d'erreur>` (`questionnaire.js:118`) et un avertissement générique (`:63`). Les erreurs possibles sont « configuration mail absente », « brevo <code> » ou une erreur pdf-lib ; les erreurs de validation (qui contiennent l'identifiant du champ) ne sont jamais journalisées. Le front-end ne contient aucun `console.*`.
- Réponses au navigateur : toujours `{ "ok": true|false }` avec un code HTTP, en `no-store` (`questionnaire.js:25-28`). Le score et les drapeaux ne sont jamais renvoyés (`analyse.js:1-2`).
- Navigateur : les réponses restent en mémoire JavaScript, sans `localStorage` ni `sessionStorage`. Le formulaire est créé avec `autocomplete: 'on'` (`questionnaire.js:474`) : le navigateur peut mémoriser certaines saisies (le prénom au minimum) dans son historique de remplissage automatique. Point mineur, à décider.

### Stockage, accessibilité publique, indexation

- Réponses et PDF : construits en mémoire, envoyés à Brevo, jamais écrits sur disque ni dans Blobs (`questionnaire.js:113-117`). Les résultats et les PDF n'ont donc aucune URL publique.
- Le seul stockage serveur est le compteur anti-abus dans Netlify Blobs (`questionnaire.js:43-66`), voir l'écart 4.
- Soumissions du formulaire de contact : conservées par Netlify Forms dans le tableau de bord du site jusqu'à suppression manuelle (comportement de Netlify Forms, hors code).
- `robots.txt` : `Allow: /` pour tous, sitemap déclaré. Les trois pages du questionnaire n'ont pas de `noindex` et figurent dans `sitemap.xml` (l.386, 396, 406). Ce sont des pages vides de données personnelles, leur indexation ne pose pas de problème de confidentialité. La fonction répond 405 à tout GET (`questionnaire.js:89`).
- En-têtes : `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, CSP restrictive (hors résidu GA) dans `site_final-3-6/netlify.toml`.

### Score de sécheresse oculaire

- Le questionnaire calcule un score **SPEED** (sur 28), et non un score OSDI : `lib/analyse.js:5-17`.
- Calcul uniquement côté fonction (`analyse.js:1-2`, `questionnaire.js:114`) ; le navigateur ne calcule rien (`questionnaire.js:1-3`) et envoie uniquement les réponses brutes (`questionnaire.js:406`).
- La fonction produit aussi des drapeaux rouges et orange (`analyse.js:45-73`) et une « grille d'orientation » vers des techniques (`analyse.js:75-95`, par exemple « Trifocale envisageable », « SMILE ou PRK plutôt que LASIK »). Score, drapeaux et grille figurent uniquement dans le PDF envoyé au Dr Sanak.

### Textes de consentement affichés

- Questionnaire FR (`questionnaire-schema.js:136`) : case obligatoire « J'accepte que ces informations soient transmises au Dr Sanak pour préparer ma consultation. Elles ne sont pas conservées sur ce site et sont traitées conformément à la politique de confidentialité. » Contrôle serveur : `validate.js:77-79`. Équivalents NL/EN : `questionnaire-nl.js:110`, `questionnaire-en.js:110`.
- Formulaire de contact FR (`rendez-vous/index.html:549`) : « Vos données sont traitées uniquement pour répondre à votre demande. » Le formulaire ne propose ni case à cocher ni lien vers la politique. Même texte en NL (`nl/afspraak/index.html:504`) et EN (`en/appointment/index.html:503`).

---

## 2. Écarts entre la politique et le code

### Écart 1. « Données collectées » ignore le questionnaire et le champ « Type de consultation »

- La politique dit (FR l.101) : « Le site collecte des données personnelles uniquement lorsque vous remplissez volontairement le formulaire de contact », puis liste nom, email, téléphone, message.
- Le code : deux collectes existent, le formulaire de contact et le questionnaire (`questionnaire.js:406-408`). Le formulaire de contact envoie aussi un champ `consultation` (`rendez-vous/index.html:527-541` : Myopie, Cataracte, Bilan préopératoire, etc.), absent de la liste. Ce champ et le message libre peuvent révéler une information de santé.
- Correction proposée (FR) :

> Le site collecte des données personnelles dans deux cas seulement, lorsque vous les transmettez volontairement : le formulaire de contact et le questionnaire pré-opératoire (décrit plus bas). Le formulaire de contact recueille votre nom et prénom, votre adresse email, votre numéro de téléphone (facultatif), le type de consultation choisi dans la liste et le contenu de votre message. Le type de consultation et le message peuvent contenir des informations relatives à votre santé : limitez-les à ce qui est utile pour organiser le rendez-vous.

### Écart 2. « Aucune donnée n'est collectée à votre insu lors de votre simple navigation »

- La politique dit (FR l.108) : « Aucun cookie de suivi (tracking) ni outil de mesure d'audience n'est utilisé sur ce site. Aucune donnée n'est collectée à votre insu lors de votre simple navigation. »
- Le code : la première phrase est exacte (aucun script de mesure, aucun cookie posé par le site). La seconde est trop absolue : l'hébergeur Netlify reçoit, comme tout serveur web, l'adresse IP, le navigateur et la page demandée de chaque visiteur, et les traite pour servir les pages et assurer la sécurité. La CSP (`site_final-3-6/netlify.toml:11`) autorise toujours Google Analytics et GTM, ce qui contredit visuellement la politique pour qui l'inspecte.
- Correction proposée (FR) :

> Le site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience ni de suivi publicitaire. Comme tout site web, il est servi par un hébergeur (Netlify, voir « Destinataires ») qui reçoit techniquement l'adresse IP, le type de navigateur et la page demandée lors de chaque visite. Ces données servent uniquement à afficher les pages et à protéger le site contre les abus ; elles ne sont pas exploitées par le Dr Sanak.

- Action technique associée : retirer `googletagmanager.com`, `google-analytics.com` et l'empreinte `sha256` orpheline de la CSP. Vérifier dans le tableau de bord que Netlify Analytics est désactivé, sinon le mentionner.

### Écart 3. Base légale du formulaire de contact : consentement sans case et sans lien, données de santé sans article 9

- La politique dit (FR l.119-122) : consentement « donné en remplissant et en envoyant le formulaire de contact » (art. 6.1.a) et mesures précontractuelles (art. 6.1.b).
- Le code : le formulaire affiche seulement « Vos données sont traitées uniquement pour répondre à votre demande » (`rendez-vous/index.html:549`), sans lien vers la politique ni case. Le champ `consultation` et le message peuvent contenir des données de santé, pour lesquelles la politique ne cite aucune exception de l'article 9.
- Correction proposée (FR) pour la politique, à valider par un juriste :

> Le traitement des données du formulaire de contact repose sur les mesures précontractuelles prises à votre demande (article 6.1.b du RGPD), puisqu'il sert à organiser une consultation. Les informations de santé que vous choisissez d'indiquer (type de consultation, contenu du message) sont traitées par un médecin tenu au secret professionnel, en vue de votre prise en charge (article 9.2.h du RGPD).

- Correction proposée (FR) pour la note sous le formulaire :

> Les champs marqués d'un * sont obligatoires. Vos données servent uniquement à répondre à votre demande et à organiser votre rendez-vous. Détails dans la <a href="/confidentialite/">politique de confidentialité</a>.

  (NL : lien `/nl/privacy/`, EN : lien `/en/privacy/`.)

### Écart 4. Empreinte de l'IP : « chiffrée », « au plus deux heures », « sans possibilité de retrouver l'adresse »

- La politique dit (FR l.156) : « une empreinte chiffrée de l'adresse IP est conservée au plus deux heures, sans possibilité de retrouver l'adresse ».
- Le code :
  - Il s'agit d'un hachage SHA-256 salé et tronqué (`questionnaire.js:35`) : le mot « chiffrée » est inexact.
  - Les empreintes sont stockées dans Netlify Blobs, région `eu-central-1` (`questionnaire.js:38`), et en mémoire de l'instance (`:32`, `:46-49`).
  - Le nettoyage n'a lieu qu'au moment d'un envoi suivant, et ne supprime que les deux fenêtres horaires précédentes (`questionnaire.js:58-61`). Une empreinte reste donc stockée indéfiniment si aucun questionnaire n'arrive dans les deux heures qui suivent (par exemple envoi à 10 h, suivant à 15 h : la fenêtre de 10 h n'est jamais effacée).
  - Avec le sel (variable `RATE_LIMIT_SALT`), l'espace des adresses IPv4 permet de retrouver une adresse par essais successifs : l'empreinte relève de la pseudonymisation, et la formule « sans possibilité » va trop loin.
- Correction proposée (FR), en supposant que le code soit corrigé pour purger toutes les fenêtres expirées (sinon la durée annoncée reste fausse) :

> Pour limiter les envois abusifs (cinq par heure au maximum), une empreinte de votre adresse IP est calculée par hachage avec une clé secrète. Cette empreinte est enregistrée pendant environ deux heures chez Netlify (Netlify Blobs, centre de données de Francfort, Union européenne), puis supprimée. Elle ne contient pas l'adresse en clair et ne sert à aucun autre usage.

- Action technique associée : dans `allow()`, lister et supprimer toutes les clés dont le préfixe est antérieur à `bucket - 1`, et pas seulement `bucket - 1` et `bucket - 2` (ou fixer une expiration indépendante des envois).

### Écart 5. « Absence de stockage » et « ni chez l'hébergeur » : Netlify Functions absent, localisation de l'exécution non déclarée

- La politique dit (FR l.156) : « les réponses ne sont enregistrées ni sur ce site ni chez l'hébergeur. Elles sont transformées en un document PDF envoyé par email au Dr Sanak, puis effacées de la mémoire du serveur. » La seule mention de Netlify et du transfert hors UE (l.127) concerne le formulaire de contact.
- Le code : les réponses de santé transitent par une fonction Netlify (`netlify/functions/questionnaire.js`), qui les valide, calcule le score et génère le PDF. La région d'exécution n'est fixée nulle part dans `netlify.toml` ; sauf configuration contraire dans le tableau de bord, l'exécution a lieu aux États-Unis. La formule « ni chez l'hébergeur » est exacte pour le stockage, mais la politique omet que l'hébergeur traite ces données le temps de la requête, et où.
- Correction proposée (FR), à ajuster une fois la région vérifiée :

> Vos réponses sont envoyées de manière chiffrée (HTTPS) à une fonction exécutée par l'hébergeur Netlify, Inc. (sous-traitant, États-Unis ; région d'exécution : [à compléter]). Cette fonction vérifie les réponses, calcule les éléments décrits ci-dessous et produit un document PDF, le tout en mémoire. Les réponses et le PDF ne sont écrits ni sur le site, ni dans une base de données, ni dans un fichier chez Netlify ; ils disparaissent de la mémoire du serveur à la fin du traitement. Les transferts vers les États-Unis reposent sur le EU-US Data Privacy Framework, auquel Netlify a adhéré.

### Écart 6. Brevo et la boîte de réception : copies du PDF hors du site

- La politique dit (FR l.156) : « L'envoi de l'email est assuré par Brevo (Sendinblue SAS, Paris), dont les serveurs sont situés dans l'Union européenne. » Le pied du PDF dit : « Document généré automatiquement, aucune copie conservée » (`lib/pdf.js:184`).
- Le code : le PDF complet (réponses de santé, score, drapeaux) est envoyé en pièce jointe base64 à l'API Brevo (`questionnaire.js:72-83`), puis arrive dans la boîte `QUESTIONNAIRE_TO` (`:70`). Le nom du fichier contient le prénom (`lib/pdf.js:346-349`), le titre du PDF aussi (`:179`). Brevo conserve des journaux d'envoi transactionnel pendant une durée propre à son service ; le fournisseur de la boîte de réception n'est pas nommé et peut se situer hors UE. La politique ne mentionne ni l'un ni l'autre.
- Correction proposée (FR) :

> Le document PDF est envoyé par email au Dr Sanak via le service d'envoi Brevo (Sendinblue SAS, France, sous-traitant), puis reçu dans la messagerie professionnelle du cabinet ([nom du fournisseur et localisation à compléter]). Brevo conserve un journal technique des envois pendant la durée prévue par son service ([à vérifier dans le compte Brevo]). L'objet de l'email ne contient aucune information médicale ; le nom du fichier joint comporte votre prénom et la date d'envoi.

- Action technique possible : remplacer « aucune copie conservée » par « aucune copie conservée sur le site » dans `lib/pdf.js:184`.

### Écart 7. « Aucune décision automatisée ni aucun profilage »

- La politique dit (FR l.154) : « Un score de sécheresse oculaire et des points d'attention sont calculés pour orienter l'entretien. Aucune décision n'est prise automatiquement » ; et (l.161) : « Aucune décision automatisée ni aucun profilage n'est effectué à partir de vos données. »
- Le code : le calcul automatique d'un score SPEED (`analyse.js:7-17`), de drapeaux de risque (`analyse.js:45-73`) et d'une grille d'orientation vers des techniques chirurgicales (`analyse.js:75-95`) constitue une évaluation automatisée d'aspects de santé, ce qui correspond à la définition du profilage (article 4.4 du RGPD). L'absence de décision fondée exclusivement sur ce calcul reste exacte, puisque le résultat n'est lu que par le médecin et jamais renvoyé au patient (`questionnaire.js:121`). La politique ne nomme pas le score.
- Correction proposée (FR) pour la finalité :

> Finalité : préparer la consultation de bilan pré-opératoire. À partir de vos réponses, un calcul automatique produit le score de sécheresse oculaire SPEED (sur 28), une liste de points d'attention (par exemple un traitement ou un antécédent à vérifier) et des pistes à discuter en consultation. Ce calcul se fait uniquement sur le serveur ; son résultat figure seulement dans le document adressé au Dr Sanak et ne vous est pas affiché.

- Correction proposée (FR) pour la section « Décisions automatisées et profilage » :

> Le questionnaire pré-opératoire fait l'objet d'un calcul automatique décrit plus haut (score SPEED, points d'attention). Ce calcul sert d'aide à la préparation de l'entretien. Toute décision médicale est prise par le Dr Sanak, en consultation, après examen et discussion avec vous ; aucune décision produisant des effets à votre égard n'est fondée exclusivement sur un traitement automatisé. Le formulaire de contact et la navigation sur le site ne donnent lieu à aucun calcul de ce type.

### Écart 8. Durée de conservation du formulaire de contact chez Netlify

- La politique dit (FR l.131) : « Demandes sans suite : 12 mois maximum à compter du dernier contact, puis suppression. »
- Le code : les soumissions sont conservées par Netlify Forms (`data-netlify="true"`) dans le tableau de bord, et éventuellement copiées dans la boîte de notification, jusqu'à suppression manuelle. Le code ne prévoit aucune purge automatique. L'engagement de 12 mois n'est tenu que si quelqu'un supprime les soumissions à la main, dans Netlify et dans la messagerie.
- Correction proposée (FR) :

> Les messages du formulaire de contact sont conservés dans l'espace Netlify du site et dans la messagerie du cabinet. Les demandes sans suite sont supprimées de ces deux emplacements au plus tard 12 mois après le dernier échange. Les demandes ayant donné lieu à une consultation peuvent être intégrées à votre dossier médical, conservé conformément à la loi du 22 août 2002 relative aux droits du patient.

- Action organisationnelle : prévoir un rappel de purge (Netlify > Forms > soumissions, et boîte de notification). Netlify Forms filtre aussi le spam via un service tiers (Akismet, selon la documentation de Netlify) : à vérifier et, le cas échéant, à mentionner parmi les destinataires.

### Écart 9. Section « Destinataires » incomplète et affirmation « prestataire conforme au RGPD »

- La politique dit (FR l.125-127) : « Vos données sont destinées exclusivement au Dr Serdal Sanak », Netlify pour « le formulaire » ; et (l.136) : « hébergement chez un prestataire conforme au RGPD ».
- Le code : quatre prestataires interviennent (Netlify hébergement + Forms + Functions + Blobs, Brevo, fournisseur de messagerie), avec des localisations différentes (États-Unis, Francfort, France, inconnu). La conformité d'un prestataire est une affirmation que le site ne peut pas vérifier.
- Correction proposée (FR) pour « Destinataires » :

> Vos données sont destinées exclusivement au Dr Serdal Sanak. Elles ne sont ni vendues, ni louées, ni cédées à des fins commerciales. Pour fonctionner, le site fait appel aux sous-traitants suivants, qui agissent sur instruction et n'utilisent pas vos données pour leur propre compte :
> - Netlify, Inc. (États-Unis) : hébergement du site, réception du formulaire de contact, exécution de la fonction du questionnaire, stockage temporaire des empreintes anti-abus (centre de données de Francfort). Les transferts vers les États-Unis reposent sur le EU-US Data Privacy Framework.
> - Sendinblue SAS, marque Brevo (France) : envoi par email du document issu du questionnaire.
> - [Fournisseur de messagerie, pays] : réception des messages et des documents au cabinet.

- Correction proposée (FR) pour « Sécurité » :

> Des mesures techniques et organisationnelles sont mises en œuvre pour protéger vos données : connexion chiffrée (HTTPS), absence de stockage des réponses du questionnaire sur le site, limitation des envois, accès réservé au Dr Sanak, recours à des sous-traitants liés par un accord de traitement des données.

### Écart 10. Point mineur : remplissage automatique du navigateur

- La politique et le commentaire de `questionnaire.js:1-3` disent qu'aucune réponse n'est conservée dans le navigateur.
- Le code : le formulaire est créé avec `autocomplete: 'on'` (`questionnaire.js:474`) et le prénom porte `autocomplete: 'given-name'` (`questionnaire-schema.js:38`). Le navigateur peut donc mémoriser localement certaines saisies, ce qui est utile pour le prénom mais discutable pour les champs libres sur un ordinateur partagé.
- Proposition : passer `autocomplete="off"` sur les `textarea` et champs texte libres (`history`, `why`, `concerns`, `*_detail`), garder `given-name` sur le prénom. La politique peut rester en l'état sur ce point.

---

## 3. Points conformes au texte

- Le questionnaire ne demande ni nom de famille, ni date de naissance, ni email, ni téléphone (`questionnaire-schema.js:35-41`) : conforme à la politique (FR l.153).
- Consentement explicite par case obligatoire, contrôlé côté serveur (`validate.js:77-79`) : conforme (FR l.155).
- Réponses jamais écrites sur disque ni en base, jamais renvoyées au navigateur : conforme pour le stockage.
- Absence d'outil de mesure d'audience, polices auto-hébergées, absence de CDN externe : conforme (FR l.108, première phrase).
- Les seuls champs conservés sont ceux attendus par le schéma (`validate.js:30-91`) : tout champ supplémentaire envoyé est ignoré.

## 4. Mentions légales

- FR/NL/EN cohérentes entre elles (« Dernière mise à jour : mai 2026 »).
- L'hébergeur est nommé (Netlify, Inc., San Francisco). L'adresse « 44 Montgomery Street, Suite 300 » est à vérifier sur le site de Netlify, qui a changé d'adresse à plusieurs reprises.
- Les mentions légales renvoient à la politique pour les données personnelles : aucun ajout nécessaire, une fois la liste des sous-traitants complétée dans la politique.

## 5. Récapitulatif des vérifications à faire hors code

1. Région d'exécution des fonctions Netlify (tableau de bord, et disponibilité selon le plan Free).
2. Netlify Analytics activé ou non.
3. Fournisseur et localisation de la boîte `QUESTIONNAIRE_TO` et de la boîte de notification Netlify Forms.
4. Durée de conservation des journaux transactionnels dans le compte Brevo, et possibilité de la réduire.
5. Accords de traitement (DPA) signés ou acceptés avec Netlify et Brevo.
6. Filtrage anti-spam de Netlify Forms (Akismet) et réglage associé.
7. Présence effective de `RATE_LIMIT_SALT` dans les variables d'environnement (sinon, sel aléatoire par instance, `questionnaire.js:31`).
