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

const SITE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'site_final-3-6');
const VERIFIER = process.argv.includes('--verifier');

const LI = 'font-size:17px;color:var(--text-mid);line-height:1.65;margin-bottom:8px;';
const BTN = 'display:inline-block;background:var(--blue);color:#fff;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:500;font-size:14px;margin-top:12px;transition:opacity .2s;';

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

function cartesRdv(lang) {
  const t = T[lang];
  return CENTRES.filter((c) => c.consultation || c.bilan).map((c) => {
    const tels = c.telephones.map((x) => `<strong>${esc(x.affiche)}</strong> (${esc(x.libelle[lang])})`).join('<br>');
    const btn = c.rosa.length
      ? `\n          <a href="${ROSA[lang]}" target="_blank" rel="noopener" style="${BTN}" onmouseover="this.style.opacity='0.88'" onmouseout="this.style.opacity='1'">${t.rosaBtn}</a>`
      : '';
    return `<!-- ${c.id.toUpperCase()} -->
        <div style="background:#F4F2EC;border-radius:var(--radius-lg);padding:24px 28px;margin-bottom:16px;border:.5px solid var(--border);">
          <h3 style="color:var(--blue);margin-bottom:12px;">${esc(c.court[lang])} · ${esc(c.commune[lang])}</h3>
          <p>${esc(c.rue[lang])}<br>${c.codePostal} ${esc(c.commune[lang])}<br>${tels}</p>
          <p style="margin-top:6px;font-size:14px;color:var(--text-soft);font-style:italic;">${c.bilan ? t.cardBoth : t.cardConsult}</p>${btn}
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

const GENERATEURS = {
  'lieux-essentiel': listeEssentiel, 'lieux-sections': sectionsLieux,
  'rdv-essentiel': listeEssentiel, 'rdv-cartes': cartesRdv,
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
console.log(VERIFIER ? `${modifies} fichier(s) à régénérer` : `${modifies} fichier(s) écrits`);
if (VERIFIER && modifies) process.exit(1);
