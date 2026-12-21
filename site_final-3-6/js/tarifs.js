/* Tarifs indicatifs : source commune de la fiche « En pratique ».

   Repris tels qu'ils sont publiés sur /tarifs/, /nl/tarieven/ et /en/prices/
   (fourchettes par œil). `node scripts/centres/generer.mjs --verifier` échoue
   si une fourchette d'ici ne figure plus mot pour mot sur ces trois pages.

   Aucune date de validité n'est publiée : le champ reste à null et n'est pas
   affiché. Le devis remis au bilan fait foi. */

export const PAGE_TARIFS = { fr: '/tarifs/', nl: '/nl/tarieven/', en: '/en/prices/' };

/* Prestations comprises et exclues, d'après la section « Tarif d'intervention :
   ce qui est inclus » de la page tarifaire. */
export const INCLUS = {
  fr: 'consultation préopératoire finale, intervention, suivi postopératoire d\'un an',
  nl: 'laatste preoperatieve consultatie, ingreep, postoperatieve opvolging gedurende één jaar',
  en: 'final preoperative consultation, procedure, one-year postoperative follow-up',
};
export const EXCLUS = {
  fr: 'bilan préopératoire, médicaments prescrits après l\'intervention',
  nl: 'preoperatief vooronderzoek, geneesmiddelen voorgeschreven na de ingreep',
  en: 'preoperative exam, medication prescribed after the procedure',
};

/* unite : 'oeil' (par œil) ou 'deux-yeux' (pour les deux yeux).
   complement : précision publiée avec la fourchette, s'il y en a une.
   inami : la page tarifaire ne donne pas de fourchette, seulement la prise
   en charge ; la fiche renvoie alors vers la page. */
export const TARIFS = {
  femtolasik: { min: 1700, max: 2250, unite: 'oeil', complement: null, validite: null },
  pkr: { min: 1700, max: 2250, unite: 'oeil', complement: null, validite: null },
  icl: { min: 2700, max: 3500, unite: 'oeil', complement: { fr: 'implant compris', nl: 'implantaat inbegrepen', en: 'implant included' }, validite: null },
  prelex: { min: 3000, max: 4000, unite: 'oeil', complement: null, validite: null },
  cataracte: {
    min: null, max: null, unite: null, validite: null,
    inami: { fr: 'Prise en charge par l\'INAMI, supplément selon l\'implant.', nl: 'Terugbetaald door het RIZIV, supplement naargelang het implantaat.', en: 'Covered by INAMI, supplement depending on the implant.' },
  },
};

const UNITE = { oeil: { fr: 'par œil', nl: 'per oog', en: 'per eye' }, 'deux-yeux': { fr: 'pour les deux yeux', nl: 'voor beide ogen', en: 'for both eyes' } };
const A = { fr: ' à ', nl: ' tot ', en: ' to ' };

/* « 1700 à 2250 € par œil », sous la forme publiée sur la page tarifaire. */
export function fourchette(t, lang) {
  if (t.min == null) return null;
  return t.min + A[lang] + t.max + ' € ' + UNITE[t.unite][lang];
}
