/* Interventions décrites sur le site : données de la fiche « En pratique ».

   La fiche est générée par `node scripts/centres/generer.mjs` entre les
   marqueurs <!-- centres:pratique-ID --> et <!-- /centres:pratique-ID -->.

   - courant / medical : noms déjà publiés dans « L'essentiel » de chaque page.
   - tarif : clé de TARIFS (js/tarifs.js).
   - motifs : identifiants des motifs Rosa à proposer (js/centres.js), dans
     l'ordre d'affichage. La fiche indique quels centres offrent chaque motif.
   - revision : date de relecture médicale documentée par le Dr Sanak
     (AAAA-MM-JJ). Laisser à null tant qu'elle n'est pas confirmée : la ligne
     n'est alors pas affichée. Ne jamais la remplir automatiquement. */

export const SPECIALITE = {
  fr: 'chirurgien ophtalmologue, chirurgie réfractive et cataracte',
  nl: 'oogchirurg, refractieve en cataractchirurgie',
  en: 'ophthalmic surgeon, refractive and cataract surgery',
};

export const INTERVENTIONS = {
  femtolasik: {
    courant: { fr: 'Femto-LASIK, laser des yeux', nl: 'Femto-LASIK, ooglaser', en: 'Femto-LASIK, laser eye surgery' },
    medical: { fr: 'LASIK (Laser-Assisted In Situ Keratomileusis) avec volet découpé au laser femtoseconde', nl: 'LASIK (Laser-Assisted In Situ Keratomileusis) met flap gesneden door femtosecondelaser', en: 'LASIK (Laser-Assisted In Situ Keratomileusis) with a flap cut by femtosecond laser' },
    tarif: 'femtolasik', motifs: ['laser-candidat', 'premiere'], revision: null,
  },
  pkr: {
    courant: { fr: 'PKR, laser de surface', nl: 'PRK, oppervlaktelaser', en: 'PRK, surface laser' },
    medical: { fr: 'Photokératectomie réfractive (PRK)', nl: 'Fotorefractieve keratectomie (PRK)', en: 'Photorefractive keratectomy (PRK)' },
    tarif: 'pkr', motifs: ['laser-candidat', 'premiere'], revision: null,
  },
  icl: {
    courant: { fr: 'Implant ICL', nl: 'ICL-implantaat', en: 'ICL implant' },
    medical: { fr: 'Implant phaque de chambre postérieure (Implantable Collamer Lens)', nl: 'Fakisch implantaat in de achterste oogkamer (Implantable Collamer Lens)', en: 'Posterior chamber phakic implant (Implantable Collamer Lens)' },
    tarif: 'icl', motifs: ['laser-candidat', 'premiere'], revision: null,
  },
  prelex: {
    courant: { fr: 'PRELEX, implant multifocal', nl: 'PRELEX, multifocaal implantaat', en: 'PRELEX, multifocal implant' },
    medical: { fr: 'Remplacement du cristallin par un implant multifocal ou trifocal (PRESbyopic Lens EXchange)', nl: 'Vervanging van de ooglens door een multifocaal of trifocaal implantaat (PRESbyopic Lens EXchange)', en: 'Replacement of the crystalline lens with a multifocal or trifocal implant (PRESbyopic Lens EXchange)' },
    tarif: 'prelex', motifs: ['laser-candidat', 'premiere'], revision: null,
  },
  cataracte: {
    courant: { fr: 'Opération de la cataracte', nl: 'Staaroperatie', en: 'Cataract surgery' },
    medical: { fr: 'Phacoémulsification aux ultrasons avec pose d\'un implant intraoculaire', nl: 'Fako-emulsificatie via ultrageluid met plaatsing van een intraoculair implantaat', en: 'Ultrasound phacoemulsification with intraocular implant placement' },
    tarif: 'cataracte', motifs: ['cataracte-bilan', 'premiere'], revision: null,
  },
};
