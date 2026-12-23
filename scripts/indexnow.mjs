// Signale à Bing (et aux autres moteurs IndexNow) les pages modifiées.
// Usage : node scripts/indexnow.mjs            -> toutes les pages du sitemap
//         node scripts/indexnow.mjs a.html b/  -> fichiers ou chemins donnés
import { readFileSync, readdirSync } from 'node:fs';

const SITE = 'https://docteursanak.com';
const RACINE = new URL('../site_final-3-6/', import.meta.url);
const cle = readdirSync(RACINE).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!cle) throw new Error('Fichier de clé IndexNow introuvable');
const key = readFileSync(new URL(cle, RACINE), 'utf8').trim();

const versUrl = (p) => {
  p = p.replace(/^site_final-3-6\//, '').replace(/(^|\/)index\.html$/, '$1');
  return SITE + '/' + p.replace(/^\//, '');
};

let urls = process.argv.slice(2).filter((p) => !p.endsWith('.txt') || p === 'llms.txt').map(versUrl);
if (!urls.length) {
  const sitemap = readFileSync(new URL('sitemap.xml', RACINE), 'utf8');
  urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
urls = [...new Set(urls)];
if (!urls.length) { console.log('Aucune page à signaler'); process.exit(0); }

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'docteursanak.com', key, keyLocation: `${SITE}/${cle}`, urlList: urls }),
});
console.log(`IndexNow : ${urls.length} URL(s), réponse HTTP ${res.status}`);
if (res.status >= 400) process.exit(1);
