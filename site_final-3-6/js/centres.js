/* Centres du Dr Serdal Sanak : source unique des informations pratiques.

   Ce fichier alimente :
   - le questionnaire préopératoire (navigateur et fonction Netlify), qui ne
     propose que les lieux de bilan ;
   - les blocs générés des pages HTML (listes « Consultations » et
     « Bilans préopératoires », cartes, JSON-LD Physician), réécrits par
     `node scripts/centres/generer.mjs`.

   Validé par le Dr Sanak : consultations dans quatre centres à Bruxelles ;
   bilans préopératoires à City Clinic Louise, à l\'Hôpital Delta et au Parc
   Léopold ; Europe-Lambermont reçoit les consultations uniquement.
   Ces listes ne disent rien des lieux d'intervention.

   Ne rien ajouter qui n'ait été vérifié : pas d'horaire, de tarif, d'examen
   sur place, de lien de réservation ou de délai. Un champ inconnu reste à
   null ; les pages renvoient alors vers un contact vérifié. */

export const CONTACT_EMAIL = 'contact@docteursanak.com';

export const ROSA = {
  fr: 'https://rosa.be/fr/hp/serdal-sanak/',
  nl: 'https://rosa.be/nl/hp/serdal-sanak/',
  en: 'https://rosa.be/fr/hp/serdal-sanak/',
};

/* Langues parlées en consultation, distinctes des langues du site (fr, nl, en). */
export const LANGUES_CONSULTATION = [
  { code: 'fr', fr: 'français', nl: 'Frans', en: 'French' },
  { code: 'nl', fr: 'néerlandais', nl: 'Nederlands', en: 'Dutch' },
  { code: 'en', fr: 'anglais', nl: 'Engels', en: 'English' },
  { code: 'tr', fr: 'turc', nl: 'Turks', en: 'Turkish' },
  { code: 'ku', fr: 'kurde', nl: 'Koerdisch', en: 'Kurdish' },
  { code: 'fa', fr: 'persan', nl: 'Perzisch', en: 'Persian' },
  { code: 'it', fr: 'italien', nl: 'Italiaans', en: 'Italian' },
];

/* Ordre d'affichage : celui des listes validées par le médecin.

   telephones : numéros relevés sur chirec.be le 21/12/2026, avec le libellé
   officiel de la ligne (aucun n'y est appelé « standard »).
   rosa : motifs réservables en ligne sur le profil Rosa du médecin, relevés
   le 21/12/2026 ; liste vide = pas de réservation en ligne pour ce lieu.
   notePratique (facultatif) : mention propre à un centre, ajoutée sous l'accès
   (le lieu d'intervention n'est pas déduit de ces listes). */
export const CENTRES = [
  {
    id: 'city-clinic-louise',
    consultation: true,
    bilan: true,
    nom: { fr: 'CHIREC Centre médical City Clinic Louise', nl: 'CHIREC Medisch centrum City Clinic Louise', en: 'CHIREC City Clinic Louise Medical Centre' },
    court: { fr: 'City Clinic Louise', nl: 'City Clinic Louise', en: 'City Clinic Louise' },
    rue: { fr: 'Avenue Louise 235B', nl: 'Louizalaan 235B', en: 'Avenue Louise 235B' },
    codePostal: '1050',
    commune: { fr: 'Ixelles', nl: 'Elsene', en: 'Ixelles' },
    zone: { fr: 'Avenue Louise', nl: 'Louizalaan', en: 'Avenue Louise' },
    telephones: [
      { affiche: '02 434 20 00', e164: '+3224342000', libelle: { fr: 'rendez-vous', nl: 'afspraken', en: 'appointments' } },
    ],
    rosa: [
      { id: 'premiere', fr: 'première consultation', nl: 'eerste consultatie', en: 'first consultation' },
      { id: 'suivi', fr: 'consultation de suivi', nl: 'opvolgconsultatie', en: 'follow-up consultation' },
    ],
    maps: 'Centre Médical City Clinic Louise Avenue Louise 235B 1050 Ixelles',
    acces: { fr: '', nl: '', en: '' },
  },
  {
    id: 'delta',
    consultation: true,
    bilan: true,
    nom: { fr: 'CHIREC Hôpital Delta', nl: 'CHIREC Hôpital Delta', en: 'CHIREC Delta Hospital' },
    court: { fr: 'Hôpital Delta', nl: 'Delta Ziekenhuis', en: 'Delta Hospital' },
    rue: { fr: 'Boulevard du Triomphe 201', nl: 'Triomflaan 201', en: 'Boulevard du Triomphe 201' },
    codePostal: '1160',
    commune: { fr: 'Auderghem', nl: 'Oudergem', en: 'Auderghem' },
    zone: { fr: 'Sud-est de Bruxelles', nl: 'Zuidoosten van Brussel', en: 'South-east Brussels' },
    telephones: [
      { affiche: '02 434 81 09', e164: '+3224348109', libelle: { fr: 'ophtalmologie', nl: 'oogheelkunde', en: 'ophthalmology' } },
    ],
    rosa: [
      { id: 'laser-candidat', fr: 'laser des yeux : suis-je candidat ?', nl: 'laserbehandeling van de ogen: kom ik in aanmerking?', en: 'laser eye surgery: am I a candidate?' },
      { id: 'cataracte-bilan', fr: 'cataracte : bilan avant opération', nl: 'staar: vooronderzoek vóór de operatie', en: 'cataract: preoperative exam' },
    ],
    maps: 'Hôpital Delta Chirec Boulevard du Triomphe 201 Auderghem',
    acces: {
      fr: 'Sur le campus de l\'hôpital Delta, au sud-est de Bruxelles. Accès en métro (ligne 5, station Delta) et en tram (ligne 8, arrêt Delta). Parking sur place.',
      nl: 'Op de campus van het ziekenhuis Delta, in het zuidoosten van Brussel. Bereikbaar met de metro (lijn 5, halte Delta) en de tram (lijn 8, halte Delta). Parking ter plaatse.',
      en: 'On the Delta hospital campus in south-east Brussels. Access by metro (line 5, Delta station) and tram (line 8, Delta stop). On-site parking.',
    },
  },
  {
    id: 'parc-leopold',
    consultation: true,
    bilan: true,
    nom: { fr: 'CHIREC Centre médical du Parc Léopold', nl: 'CHIREC Medisch centrum Parc Léopold', en: 'CHIREC Parc Léopold Medical Centre' },
    court: { fr: 'Parc Léopold', nl: 'Parc Léopold', en: 'Parc Léopold' },
    rue: { fr: 'Rue du Trône 100', nl: 'Troonstraat 100', en: 'Rue du Trône 100' },
    codePostal: '1050',
    commune: { fr: 'Ixelles', nl: 'Elsene', en: 'Ixelles' },
    zone: { fr: 'Quartier européen', nl: 'Europese wijk', en: 'European quarter' },
    telephones: [
      { affiche: '02 434 81 03', e164: '+3224348103', libelle: { fr: 'information patients du centre', nl: 'patiënteninformatie van het centrum', en: 'centre patient information' } },
    ],
    rosa: [
      { id: 'premiere', fr: 'première consultation', nl: 'eerste consultatie', en: 'first consultation' },
      { id: 'suivi', fr: 'consultation de suivi', nl: 'opvolgconsultatie', en: 'follow-up consultation' },
    ],
    maps: 'Centre médical Parc Léopold Rue du Trône 100 Ixelles',
    acces: {
      fr: 'À proximité de la gare de Bruxelles-Luxembourg et du Parlement européen, pratique pour les patients qui travaillent dans le quartier européen.',
      nl: 'Vlak bij het station Brussel-Luxemburg en het Europees Parlement, praktisch voor patiënten die in de Europese wijk werken.',
      en: 'Close to Brussels-Luxembourg station and the European Parliament, convenient for patients who work in the European quarter.',
    },
  },
  {
    id: 'lambermont',
    consultation: true,
    bilan: false,
    nom: { fr: 'CHIREC Centre médical Europe-Lambermont', nl: 'CHIREC Medisch centrum Europe-Lambermont', en: 'CHIREC Europe-Lambermont Medical Centre' },
    court: { fr: 'Europe-Lambermont', nl: 'Europe-Lambermont', en: 'Europe-Lambermont' },
    rue: { fr: 'Rue des Pensées 1-5', nl: 'Rue des Pensées 1-5', en: 'Rue des Pensées 1-5' },
    codePostal: '1030',
    commune: { fr: 'Schaerbeek', nl: 'Schaarbeek', en: 'Schaerbeek' },
    zone: { fr: 'Nord de Bruxelles', nl: 'Noorden van Brussel', en: 'North Brussels' },
    telephones: [
      { affiche: '02 434 24 11', e164: '+3224342411', libelle: { fr: 'rendez-vous, par téléphone uniquement', nl: 'afspraken, enkel telefonisch', en: 'appointments, by phone only' } },
    ],
    rosa: [],
    maps: 'Centre médical Europe Lambermont Rue des Pensées 1 Schaerbeek',
    acces: {
      fr: 'Au nord de Bruxelles, à proximité du boulevard Lambermont. Accessible en tram (lignes 55 et 92) et en bus.',
      nl: 'In het noorden van Brussel, in de nabijheid van de Lambermontlaan. Bereikbaar met de tram (lijnen 55 en 92) en de bus.',
      en: 'In the north of Brussels, close to Boulevard Lambermont. Accessible by tram (lines 55 and 92) and by bus.',
    },
  },
];

export const CONSULTATIONS = CENTRES.filter((c) => c.consultation);
export const BILANS = CENTRES.filter((c) => c.bilan);

export function centreById(id) {
  return CENTRES.find((c) => c.id === id) || null;
}

export function adresse(c, lang) {
  return c.rue[lang] + ', ' + c.codePostal + ' ' + c.commune[lang];
}
