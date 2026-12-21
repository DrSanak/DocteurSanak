/* Réécrit les informations pratiques des centres à partir de la source unique
   site_final-3-6/js/centres.js.

   Ce qui est généré :
   - les blocs HTML entre <!-- centres:NOM --> et <!-- /centres:NOM -->
     (pages lieux de consultation, rendez-vous, Dr Sanak, llms.txt) ;
   - dans chaque page, les champs location et areaServed du JSON-LD Physician.
   Le reste du JSON-LD (affiliation, jobTitle : fonctions hospitalières) et le
   texte rédigé des pages ne sont pas touchés.

   Usage, depuis la racine du dépôt :
     node scripts/centres/generer.mjs            écrit les fichiers
     node scripts/centres/generer.mjs --verifier n'écrit rien, échoue si une
                                                 page n'est pas à jour */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CENTRES, CONSULTATIONS, BILANS, ROSA, CONTACT_EMAIL, adresse } from '../../site_final-3-6/js/centres.js';
import { TARIFS, PAGE_TARIFS, INCLUS, EXCLUS, fourchette } from '../../site_final-3-6/js/tarifs.js';
import { INTERVENTIONS, SPECIALITE } from '../../site_final-3-6/js/interventions.js';

const SITE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'site_final-3-6');
const VERIFIER = process.argv.includes('--verifier');

const LI = 'font-size:1.0625rem;color:var(--text-mid);line-height:1.65;margin-bottom:8px;';
const BTN = 'margin-top:12px;';

const T = {
  fr: {
    consultations: 'Consultations', bilans: 'Bilans préopératoires', sep: ' : ',
    consultUniq: 'consultations uniquement, pas de bilan préopératoire sur ce site',
    adresse: 'Adresse', telephone: 'Téléphone', surPlace: 'Sur place',
    roleBoth: 'Consultations et bilans préopératoires.', roleConsult: 'Consultations uniquement. Le bilan préopératoire se fait à City Clinic Louise, à l\'Hôpital Delta ou au Parc Léopold.',
    enLigne: 'En ligne', rosaMotifs: 'Sur {rosa}, motifs proposés : ', pasRosa: 'Pas de réservation en ligne pour ce site, rendez-vous par téléphone.',
    maps: 'Voir sur Google Maps →', rosaBtn: 'Prendre rendez-vous en ligne sur Rosa →',
    cardBoth: 'Consultations et bilans préopératoires.', cardConsult: 'Consultations uniquement. Rendez-vous par téléphone.',
    jsonBoth: 'Consultations et bilans préopératoires en chirurgie réfractive et cataracte à ', jsonConsult: 'Consultations en chirurgie réfractive et cataracte à ', jsonConsultFin: ' (pas de bilan préopératoire sur ce site).',
    llmsConsult: 'Consultations (4 centres)', llmsBilan: 'Bilans préopératoires (3 centres, pas à Europe-Lambermont)',
  },
  nl: {
    consultations: 'Consultaties', bilans: 'Preoperatieve vooronderzoeken', sep: ': ',
    consultUniq: 'enkel consultaties, geen preoperatief vooronderzoek op deze locatie',
    adresse: 'Adres', telephone: 'Telefoon', surPlace: 'Ter plaatse',
    roleBoth: 'Consultaties en preoperatieve vooronderzoeken.', roleConsult: 'Enkel consultaties. Het preoperatieve vooronderzoek gebeurt in City Clinic Louise, het Delta Ziekenhuis of Parc Léopold.',
    enLigne: 'Online', rosaMotifs: 'Via {rosa}, beschikbare motieven: ', pasRosa: 'Geen online afspraken voor deze locatie, afspraken per telefoon.',
    maps: 'Bekijk op Google Maps →', rosaBtn: 'Online een afspraak maken via Rosa →',
    cardBoth: 'Consultaties en preoperatieve vooronderzoeken.', cardConsult: 'Enkel consultaties. Afspraken per telefoon.',
    jsonBoth: 'Consultaties en preoperatieve vooronderzoeken in refractieve en cataractchirurgie in ', jsonConsult: 'Consultaties in refractieve en cataractchirurgie in ', jsonConsultFin: ' (geen preoperatief vooronderzoek op deze locatie).',
  },
  en: {
    consultations: 'Consultations', bilans: 'Preoperative exams', sep: ': ',
    consultUniq: 'consultations only, no preoperative exam at this site',
    adresse: 'Address', telephone: 'Telephone', surPlace: 'On site',
    roleBoth: 'Consultations and preoperative exams.', roleConsult: 'Consultations only. The preoperative exam takes place at City Clinic Louise, Delta Hospital or Parc Léopold.',
    enLigne: 'Online', rosaMotifs: 'On {rosa}, reasons offered: ', pasRosa: 'No online booking for this site, appointments by phone.',
    maps: 'View on Google Maps →', rosaBtn: 'Book online on Rosa →',
    cardBoth: 'Consultations and preoperative exams.', cardConsult: 'Consultations only. Appointments by phone.',
    jsonBoth: 'Consultations and preoperative exams in refractive and cataract surgery in ', jsonConsult: 'Consultations in refractive and cataract surgery in ', jsonConsultFin: ' (no preoperative exam at this site).',
  },
};
const PAGES_LIEUX = { fr: '/lieux-de-consultation/', nl: '/nl/consultatielocaties/', en: '/en/consultation-locations/' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mapsUrl = (c) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.maps).replace(/%20/g, '+');
const tel = (t, lang) => esc(t.affiche) + ' (' + esc(t.libelle[lang]) + ')';
const lieu = (c, lang) => esc(c.court[lang]) + ' (' + esc(c.commune[lang]) + ')';

function listeEssentiel(lang) {
  const t = T[lang];
  const consult = CONSULTATIONS.map((c) => lieu(c, lang)).join(', ');
  const bilans = BILANS.map((c) => lieu(c, lang)).join(', ');
  const seul = CONSULTATIONS.filter((c) => !c.bilan).map((c) => esc(c.court[lang])).join(', ');
  return [
    `<li style="${LI}"><strong style="color:var(--blue);">${t.consultations}${t.sep}</strong>${consult}.</li>`,
    `<li style="${LI}"><strong style="color:var(--blue);">${t.bilans}${t.sep}</strong>${bilans}.</li>`,
    seul ? `<li style="${LI}"><strong style="color:var(--blue);">${seul}${t.sep}</strong>${t.consultUniq}.</li>` : '',
  ].filter(Boolean).map((l) => '        ' + l).join('\n');
}

function sectionsLieux(lang) {
  const t = T[lang];
  return CENTRES.filter((c) => c.consultation || c.bilan).map((c) => {
    const tels = c.telephones.map((x) => tel(x, lang)).join(', ');
    const role = c.bilan ? t.roleBoth : t.roleConsult;
    const enLigne = c.rosa.length
      ? t.rosaMotifs.replace('{rosa}', `<a href="${ROSA[lang]}" target="_blank" rel="noopener">Rosa</a>`) + c.rosa.map((m) => esc(m[lang])).join(lang === 'fr' ? ' ; ' : '; ') + '.'
      : t.pasRosa;
    const extra = [c.acces[lang], c.notePratique ? c.notePratique[lang] : ''].filter(Boolean).join(' ');
    return `<section class="section" style="padding-top:8px;padding-bottom:24px;">
  <div class="inner">
    <div class="two-col">
      <div class="prose fade-in">
        <div class="section-eyebrow">${esc(c.zone[lang])}</div>
        <h2 class="section-title">${esc(c.nom[lang])}, ${esc(c.commune[lang])}</h2>
        <p><strong>${t.adresse}.</strong> ${esc(adresse(c, lang))}.<br><strong>${t.telephone}.</strong> ${tels}.</p>
        <p><strong>${t.surPlace}.</strong> ${role}<br><strong>${t.enLigne}.</strong> ${enLigne}</p>${extra ? `\n        <p>${esc(extra)}</p>` : ''}
        <p><a href="${mapsUrl(c)}" target="_blank" rel="noopener">${t.maps}</a></p>
      </div>
    </div>
  </div>
</section>`;
  }).join('\n\n');
}

const RDV = {
  fr: {
    chTitre: 'Que souhaitez-vous faire ?',
    c1: 'Prendre une consultation', c1t: 'Quatre centres à Bruxelles. Réservation sur Rosa pour City Clinic Louise, l\'Hôpital Delta et le Parc Léopold, par téléphone pour Europe-Lambermont.', c1b: 'Choisir un centre',
    c2: 'Demander un bilan préopératoire', c2t: 'Trois centres : City Clinic Louise, Hôpital Delta et Parc Léopold. À l\'Hôpital Delta, il peut suivre la consultation le jour même.', c2b: 'Faire une demande de bilan',
    c3: 'J\'ai déjà rendez-vous', c3t: 'Lentilles à arrêter, durée, accompagnant : ce qu\'il faut prévoir. Avant un bilan, le questionnaire préopératoire se remplit en ligne.', c3b: 'Me préparer', c3q: 'Questionnaire préopératoire',
    q: '/bilan/questionnaire/',
    tel: 'Téléphone', bilanOui: 'Bilan préopératoire : oui', bilanNon: 'Bilan préopératoire : non, consultations uniquement',
    rosaChoix: 'Sur Rosa, choisissez le lieu « {lieu} » puis l\'un de ces motifs : ', acces: 'Accès',
    itin: 'Itinéraire sur Google Maps', rosaBtn: 'Réserver sur Rosa', parTel: 'Rendez-vous par téléphone uniquement.',
  },
  nl: {
    chTitre: 'Wat wilt u doen?',
    c1: 'Een consultatie boeken', c1t: 'Vier centra in Brussel. Online boeken via Rosa voor City Clinic Louise, Delta Ziekenhuis en Parc Léopold, telefonisch voor Europe-Lambermont.', c1b: 'Een centrum kiezen',
    c2: 'Een preoperatief vooronderzoek aanvragen', c2t: 'Drie centra: City Clinic Louise, Delta Ziekenhuis en Parc Léopold. In het Delta Ziekenhuis kan het dezelfde dag volgen op de consultatie.', c2b: 'Een vooronderzoek aanvragen',
    c3: 'Ik heb al een afspraak', c3t: 'Lenzen stoppen, duur, begeleider: wat u moet voorzien. Vóór een vooronderzoek vult u de preoperatieve vragenlijst online in.', c3b: 'Me voorbereiden', c3q: 'Preoperatieve vragenlijst',
    q: '/nl/vooronderzoek/vragenlijst/',
    tel: 'Telefoon', bilanOui: 'Preoperatief vooronderzoek: ja', bilanNon: 'Preoperatief vooronderzoek: nee, enkel consultaties',
    rosaChoix: 'Kies op Rosa de locatie "{lieu}" en daarna een van deze motieven: ', acces: 'Bereikbaarheid',
    itin: 'Route via Google Maps', rosaBtn: 'Boeken via Rosa', parTel: 'Afspraken enkel telefonisch.',
  },
  en: {
    chTitre: 'What would you like to do?',
    c1: 'Book a consultation', c1t: 'Four centres in Brussels. Online booking on Rosa for City Clinic Louise, Delta Hospital and Parc Léopold, by phone for Europe-Lambermont.', c1b: 'Choose a centre',
    c2: 'Request a preoperative exam', c2t: 'Three centres: City Clinic Louise, Delta Hospital and Parc Léopold. At Delta Hospital it can follow the consultation on the same day.', c2b: 'Request an exam',
    c3: 'I already have an appointment', c3t: 'Contact lenses to stop, duration, companion: what to plan. Before an exam, the preoperative questionnaire is filled in online.', c3b: 'Prepare my visit', c3q: 'Preoperative questionnaire',
    q: '/en/preoperative-exam/questionnaire/',
    tel: 'Phone', bilanOui: 'Preoperative exam: yes', bilanNon: 'Preoperative exam: no, consultations only',
    rosaChoix: 'On Rosa, choose the location "{lieu}", then one of these reasons: ', acces: 'Getting there',
    itin: 'Directions on Google Maps', rosaBtn: 'Book on Rosa', parTel: 'Appointments by phone only.',
  },
};

function cheminsRdv(lang) {
  const r = RDV[lang];
  const carte = (titre, texte, liens) => `    <div class="chemin">
      <h3 class="chemin-titre">${titre}</h3>
      <p>${texte}</p>
      <div class="chemin-actions">${liens}</div>
    </div>`;
  return `<section class="section chemins-section" aria-labelledby="chemins-titre">
  <div class="inner">
    <h2 id="chemins-titre" class="section-title">${r.chTitre}</h2>
    <div class="chemins">
${carte(esc(r.c1), esc(r.c1t), `<a class="btn btn-primary" href="#centres">${esc(r.c1b)}</a>`)}
${carte(esc(r.c2), esc(r.c2t), `<a class="btn btn-secondary" href="#formulaire">${esc(r.c2b)}</a>`)}
${carte(esc(r.c3), esc(r.c3t), `<a class="btn btn-secondary" href="#preparer">${esc(r.c3b)}</a><a class="lien" href="${r.q}">${esc(r.c3q)} →</a>`)}
    </div>
  </div>
</section>`;
}

function cartesRdv(lang) {
  const r = RDV[lang];
  return CENTRES.filter((c) => c.consultation || c.bilan).map((c) => {
    const tels = c.telephones.map((x) => `<a href="tel:${x.e164}">${esc(x.affiche)}</a> (${esc(x.libelle[lang])})`).join('<br>');
    const rosa = c.rosa.length
      ? `\n          <p>${esc(r.rosaChoix.replace('{lieu}', c.court.fr))}${c.rosa.map((m) => '<strong>' + esc(m[lang]) + '</strong>').join(lang === 'fr' ? ' ; ' : '; ')}.</p>
          <a href="${ROSA[lang]}" target="_blank" rel="noopener" class="btn btn-primary">${esc(r.rosaBtn)} <span class="visually-hidden">(${esc(c.court[lang])})</span></a>`
      : `\n          <p><strong>${esc(r.parTel)}</strong></p>`;
    const acces = c.acces[lang] ? `\n          <p class="centre-acces"><strong>${esc(r.acces)}.</strong> ${esc(c.acces[lang])}</p>` : '';
    return `<!-- ${c.id.toUpperCase()} -->
        <div class="centre-carte">
          <h3>${esc(c.court[lang])} · ${esc(c.commune[lang])}</h3>
          <p>${esc(c.rue[lang])}, ${c.codePostal} ${esc(c.commune[lang])}<br><strong>${esc(r.tel)}${lang === 'fr' ? ' :' : ':'}</strong> ${tels}</p>
          <p class="centre-bilan ${c.bilan ? 'oui' : 'non'}">${esc(c.bilan ? r.bilanOui : r.bilanNon)}</p>${acces}${rosa}
          <p><a class="lien" href="${mapsUrl(c)}" target="_blank" rel="noopener">${esc(r.itin)} →</a></p>
        </div>`;
  }).join('\n\n        ');
}

function cartesDr(lang) {
  const t = T[lang];
  return CENTRES.filter((c) => c.consultation || c.bilan).map((c) =>
    `<a href="${PAGES_LIEUX[lang]}" class="card-item fade-in"><div class="card-item-title">${esc(c.court[lang])} · ${esc(c.commune[lang])}</div><div class="card-item-text">${esc(c.rue[lang])}, ${c.codePostal}. ${c.bilan ? t.cardBoth : t.cardConsult}</div></a>`,
  ).map((l) => '      ' + l).join('\n');
}

function llms() {
  const ligne = (c) => `- ${c.nom.fr}, ${adresse(c, 'fr')}. Tél. ${c.telephones.map((x) => x.affiche + ' (' + x.libelle.fr + ')').join(', ')}.`;
  return [
    T.fr.llmsConsult + ' :',
    ...CONSULTATIONS.map(ligne),
    T.fr.llmsBilan + ' : ' + BILANS.map((c) => c.court.fr).join(', ') + '.',
    `Europe-Lambermont reçoit les consultations uniquement. Demandes de bilan : ${CONTACT_EMAIL}.`,
  ].join('\n');
}

/* ── Fiche « En pratique » des pages d'intervention ────────────────────── */
const P = {
  fr: {
    titre: 'En pratique', medecin: 'Médecin', technique: 'Technique', nomMedical: 'Nom médical', region: 'Région et affiliation',
    regionTxt: 'Bruxelles, CHIREC. Les interventions ont lieu au sein du réseau CHIREC.',
    consult: 'Consultations', consultTxt: 'Quatre centres CHIREC à Bruxelles : ', bilan: 'Bilan préopératoire', bilanTxt: 'Trois centres : ',
    jourMeme: 'À l\'Hôpital Delta, il peut se faire le jour même de la consultation.', adresses: 'Adresses et téléphones',
    tarif: 'Tarif indicatif', comprend: 'Comprend : ', exclut: 'Non compris : ', valide: 'Valable jusqu\'au ', devis: 'Le devis précis est remis à l\'issue du bilan préopératoire.', detail: 'Détail des tarifs',
    rdv: 'Prendre rendez-vous', rdvRosa: 'Sur Rosa, motif ', ou: ' ou ', parTel: ' : par téléphone, ', rosaLien: 'Prendre rendez-vous sur Rosa',
    revision: 'Dernière relecture médicale', q: ['« ', ' »'],
  },
  nl: {
    titre: 'In de praktijk', medecin: 'Arts', technique: 'Techniek', nomMedical: 'Medische naam', region: 'Regio en aansluiting',
    regionTxt: 'Brussel, CHIREC. De ingrepen vinden plaats binnen het CHIREC-netwerk.',
    consult: 'Consultaties', consultTxt: 'Vier CHIREC-centra in Brussel: ', bilan: 'Preoperatief vooronderzoek', bilanTxt: 'Drie centra: ',
    jourMeme: 'In het Delta Ziekenhuis kan het dezelfde dag als de consultatie.', adresses: 'Adressen en telefoonnummers',
    tarif: 'Indicatief tarief', comprend: 'Inbegrepen: ', exclut: 'Niet inbegrepen: ', valide: 'Geldig tot ', devis: 'De precieze kostenraming krijgt u na het preoperatieve vooronderzoek.', detail: 'Alle tarieven',
    rdv: 'Afspraak maken', rdvRosa: 'Via Rosa, motief ', ou: ' of ', parTel: ': per telefoon, ', rosaLien: 'Afspraak maken via Rosa',
    revision: 'Laatste medische nalezing', q: ['“', '”'],
  },
  en: {
    titre: 'In practice', medecin: 'Doctor', technique: 'Technique', nomMedical: 'Medical name', region: 'Region and affiliation',
    regionTxt: 'Brussels, CHIREC. Procedures take place within the CHIREC network.',
    consult: 'Consultations', consultTxt: 'Four CHIREC centres in Brussels: ', bilan: 'Preoperative exam', bilanTxt: 'Three centres: ',
    jourMeme: 'At Delta Hospital, it can be done the same day as the consultation.', adresses: 'Addresses and phone numbers',
    tarif: 'Indicative price', comprend: 'Includes: ', exclut: 'Not included: ', valide: 'Valid until ', devis: 'The precise quote is given at the end of the preoperative exam.', detail: 'Full price list',
    rdv: 'Book an appointment', rdvRosa: 'On Rosa, reason ', ou: ' or ', parTel: ': by phone, ', rosaLien: 'Book on Rosa',
    revision: 'Last medical review', q: ['“', '”'],
  },
};
const PAGES_DR = { fr: '/dr-serdal-sanak/', nl: '/nl/dr-serdal-sanak/', en: '/en/dr-serdal-sanak/' };
const DT = 'font-size:1rem;font-weight:600;color:var(--blue);margin:0;';
const DD = 'font-size:1.0625rem;color:var(--text-mid);line-height:1.6;margin:2px 0 0;';
const LIGNE = 'padding:12px 0;border-top:.5px solid var(--border);';
const dateLongue = (iso, lang) => new Date(iso + 'T12:00:00Z').toLocaleDateString({ fr: 'fr-BE', nl: 'nl-BE', en: 'en-GB' }[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function pratique(id, lang) {
  const iv = INTERVENTIONS[id];
  if (!iv) throw new Error('intervention inconnue : ' + id);
  const p = P[lang];
  const liste = (cs) => cs.map((c) => lieu(c, lang)).join(', ');
  const ligne = (dt, dd) => `        <div style="${LIGNE}"><dt style="${DT}">${dt}</dt><dd style="${DD}">${dd}</dd></div>`;

  const t = TARIFS[iv.tarif];
  const f = fourchette(t, lang);
  const tarif = f
    ? esc(f) + (t.complement ? ', ' + esc(t.complement[lang]) : '') + '. ' + p.comprend + esc(INCLUS[lang]) + '. ' + p.exclut + esc(EXCLUS[lang]) + '.'
      + (t.validite ? ' ' + p.valide + esc(dateLongue(t.validite, lang)) + '.' : '') + ' ' + p.devis
    : esc(t.inami[lang]);

  const motifs = iv.motifs.map((mid) => {
    const centres = CONSULTATIONS.filter((c) => c.rosa.some((m) => m.id === mid));
    if (!centres.length) return '';
    const libelle = centres[0].rosa.find((m) => m.id === mid)[lang];
    return p.q[0] + esc(libelle) + p.q[1] + ' (' + centres.map((c) => esc(c.court[lang])).join(', ') + ')';
  }).filter(Boolean);
  const parTel = CONSULTATIONS.filter((c) => !c.rosa.length).map((c) => esc(c.court[lang]) + p.parTel + esc(c.telephones[0].affiche));
  const rdv = p.rdvRosa + motifs.join(p.ou) + '.' + parTel.map((x) => ' ' + x + '.').join('')
    + `<br><a href="${ROSA[lang]}" target="_blank" rel="noopener">${p.rosaLien} →</a>`;

  const lignes = [
    ligne(p.medecin, `<a href="${PAGES_DR[lang]}">Dr Serdal Sanak</a>, ${esc(SPECIALITE[lang])}.`),
    ligne(p.technique, esc(iv.courant[lang]) + '.<br>' + p.nomMedical + T[lang].sep + esc(iv.medical[lang]) + '.'),
    ligne(p.region, esc(p.regionTxt)),
    ligne(p.consult, p.consultTxt + liste(CONSULTATIONS) + '.'),
    ligne(p.bilan, p.bilanTxt + liste(BILANS) + '. ' + esc(p.jourMeme) + `<br><a href="${PAGES_LIEUX[lang]}">${p.adresses} →</a>`),
    ligne(p.tarif, tarif + `<br><a href="${PAGE_TARIFS[lang]}">${p.detail} →</a>`),
    ligne(p.rdv, rdv),
    iv.revision ? ligne(p.revision, `<time datetime="${iv.revision}">${esc(dateLongue(iv.revision, lang))}</time>`) : '',
  ].filter(Boolean);

  return `<section style="padding-top:16px;padding-bottom:8px;" class="section" aria-labelledby="en-pratique">
  <div class="inner">
    <div style="background:#F4F2EC;border:.5px solid var(--border);border-radius:var(--radius);padding:20px 24px 8px;">
      <h2 id="en-pratique" style="font-family:var(--font-serif);font-size:var(--fs-h4);font-weight:400;color:var(--blue);margin:0 0 6px;">${p.titre}</h2>
      <dl style="margin:0;">
${lignes.join('\n')}
      </dl>
    </div>
  </div>
</section>`;
}

const GENERATEURS = {
  'lieux-essentiel': listeEssentiel, 'lieux-sections': sectionsLieux,
  'rdv-essentiel': listeEssentiel, 'rdv-cartes': cartesRdv, 'rdv-chemins': cheminsRdv,
  'dr-cartes': cartesDr, llms: () => llms(),
};

/* ── JSON-LD Physician ─────────────────────────────────────────────────── */
function clinique(c, lang) {
  const t = T[lang];
  const o = {
    '@type': 'MedicalClinic',
    '@id': 'https://docteursanak.com/#clinic-' + c.id,
    name: c.nom[lang] + ' · Dr Serdal Sanak',
    description: c.bilan ? t.jsonBoth + c.commune[lang] + '.' : t.jsonConsult + c.commune[lang] + t.jsonConsultFin,
    telephone: c.telephones[0].e164,
    address: { '@type': 'PostalAddress', streetAddress: c.rue[lang], addressLocality: c.commune[lang], addressRegion: { fr: 'Bruxelles', nl: 'Brussel', en: 'Brussels' }[lang], postalCode: c.codePostal, addressCountry: 'BE' },
  };
  if (c.rosa.length) o.url = ROSA[lang];
  return o;
}

function majPhysician(d, lang) {
  if (Array.isArray(d.location)) d.location = CONSULTATIONS.map((c) => clinique(c, lang));
  if (Array.isArray(d.areaServed)) {
    const premier = d.areaServed[0];
    const dernier = d.areaServed[d.areaServed.length - 1];
    const communes = [...new Set(CONSULTATIONS.map((c) => c.commune[lang]))].map((n) => ({ '@type': 'City', name: n }));
    d.areaServed = [premier, ...communes, ...(dernier && dernier['@type'] === 'AdministrativeArea' ? [dernier] : [])];
  }
  return d;
}

function jsonLd(s, lang) {
  return s.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, b, z) => {
    let d;
    try { d = JSON.parse(b); } catch { return m; }
    if (!d || !String(d['@type']).includes('Physician')) return m;
    const nouveau = JSON.stringify(majPhysician(d, lang), null, 1);
    return nouveau === JSON.stringify(JSON.parse(b), null, 1) ? m : a + '\n' + nouveau + '\n' + z;
  });
}

/* ── Parcours des fichiers ─────────────────────────────────────────────── */
function fichiers(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...fichiers(p));
    else if (e.name.endsWith('.html') || e.name === 'llms.txt') out.push(p);
  }
  return out;
}

const MARQUE = /(<!-- centres:([a-z-]+) -->\n?)([\s\S]*?)(\n?[ \t]*<!-- \/centres:\2 -->)/g;
let modifies = 0;
for (const f of fichiers(SITE)) {
  const rel = path.relative(SITE, f);
  const lang = rel.startsWith('nl' + path.sep) ? 'nl' : rel.startsWith('en' + path.sep) ? 'en' : 'fr';
  const avant = fs.readFileSync(f, 'utf8');
  let s = avant.replace(MARQUE, (m, a, nom, _c, z) => {
    if (nom.startsWith('pratique-')) return a + pratique(nom.slice('pratique-'.length), lang) + z;
    if (!GENERATEURS[nom]) throw new Error(`${rel} : bloc inconnu ${nom}`);
    return a + GENERATEURS[nom](lang) + z;
  });
  if (f.endsWith('.html')) s = jsonLd(s, lang);
  if (s !== avant) {
    modifies++;
    if (VERIFIER) console.log('pas à jour :', rel);
    else { fs.writeFileSync(f, s); console.log('écrit :', rel); }
  }
}
const texte = (f) => fs.readFileSync(path.join(SITE, f, 'index.html'), 'utf8').replace(/<[^>]+>/g, ' ').replace(/&#39;|&rsquo;|’/g, '\'').replace(/\s+/g, ' ');
let ecarts = 0;
for (const lang of ['fr', 'nl', 'en']) {
  const page = texte(PAGE_TARIFS[lang]);
  for (const [k, t] of Object.entries(TARIFS)) {
    const attendu = fourchette(t, lang) || t.inami[lang].replace(/\.$/, '');
    if (!page.includes(attendu)) { ecarts++; console.log(`tarif ${k} (${lang}) absent de ${PAGE_TARIFS[lang]} : « ${attendu} »`); }
  }
}
if (ecarts) process.exitCode = 1;
console.log(VERIFIER ? `${modifies} fichier(s) à régénérer` : `${modifies} fichier(s) écrits`);
if (VERIFIER && modifies) process.exit(1);
