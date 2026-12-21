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
    acces: {
      fr: 'Tram 8 et 93, bus 38 et 60, arrêt Vleurgat, à 2 minutes à pied. Parking rue du Magistrat, avec accès direct au bâtiment.',
      nl: 'Tram 8 en 93, bus 38 en 60, halte Vleurgat, op 2 minuten lopen. Parking in de rue du Magistrat, met rechtstreekse toegang tot het gebouw.',
      en: 'Tram 8 and 93, bus 38 and 60, Vleurgat stop, a 2-minute walk. Parking on Rue du Magistrat with direct access to the building.',
    },
    // Accès vérifiés sur chirec.be et le fichier des lignes STIB le 21/12/2026.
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
      fr: 'Sur le campus de l\'hôpital Delta, au sud-est de Bruxelles. Métro 5, station Delta ; bus 71 et 72, arrêt CHIREC. Parking sur place, accès par le boulevard du Triomphe.',
      nl: 'Op de campus van het ziekenhuis Delta, in het zuidoosten van Brussel. Metro 5, station Delta; bus 71 en 72, halte CHIREC. Parking ter plaatse, bereikbaar via de Triomflaan.',
      en: 'On the Delta hospital campus in south-east Brussels. Metro 5, Delta station; bus 71 and 72, CHIREC stop. On-site parking, entrance from Boulevard du Triomphe.',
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
      fr: 'Dans le quartier européen, à 300 m de la gare de Bruxelles-Luxembourg. Métro Trône (lignes 2 et 6) ; bus 34, 38, 80 et 95, arrêt Idalie. Parking payant rue d\'Idalie.',
      nl: 'In de Europese wijk, op 300 m van het station Brussel-Luxemburg. Metro Troon (lijnen 2 en 6); bus 34, 38, 80 en 95, halte Idalie. Betaalparking in de rue d\'Idalie.',
      en: 'In the European quarter, 300 m from Brussels-Luxembourg station. Metro Trône (lines 2 and 6); bus 34, 38, 80 and 95, Idalie stop. Paid parking on Rue d\'Idalie.',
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
      fr: 'Au nord de Bruxelles. Tram 7 et bus 64 et 65, arrêt Chazal, à 2 minutes à pied. Pas de parking propre au centre : stationnement payant en rue.',
      nl: 'In het noorden van Brussel. Tram 7 en bus 64 en 65, halte Chazal, op 2 minuten lopen. Geen eigen parking: betalend parkeren op straat.',
      en: 'In north Brussels. Tram 7 and bus 64 and 65, Chazal stop, a 2-minute walk. No dedicated car park: paid on-street parking.',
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
