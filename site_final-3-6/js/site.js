/* Commun à toutes les pages : confort de lecture et menus accessibles au clavier.
   Le réglage reste dans ce navigateur (localStorage) : rien n'est transmis. */
(function () {
  var root = document.documentElement;
  var CLE = 'confort-lecture';
  function lire() { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } }
  function appliquer(r) {
    if (r.taille && r.taille !== 'normale') root.setAttribute('data-taille', r.taille); else root.removeAttribute('data-taille');
    if (r.contraste === 'renforce') root.setAttribute('data-contraste', 'renforce'); else root.removeAttribute('data-contraste');
  }
  appliquer(lire());

  var TXT = {
    fr: { bouton: 'Confort de lecture', titre: 'Confort de lecture', taille: 'Taille du texte', normale: 'Normale', grande: 'Grande', tres: 'Très grande', contraste: 'Contraste renforcé', note: 'Réglage gardé dans ce navigateur uniquement.' },
    nl: { bouton: 'Leescomfort', titre: 'Leescomfort', taille: 'Tekstgrootte', normale: 'Normaal', grande: 'Groot', tres: 'Zeer groot', contraste: 'Verhoogd contrast', note: 'Instelling alleen in deze browser bewaard.' },
    en: { bouton: 'Reading comfort', titre: 'Reading comfort', taille: 'Text size', normale: 'Normal', grande: 'Large', tres: 'Very large', contraste: 'Higher contrast', note: 'Setting kept in this browser only.' }
  };

  function init() {
    var lang = (root.lang || 'fr').slice(0, 2);
    var t = TXT[lang] || TXT.fr;
    var nav = document.getElementById('nav');

    /* Menus déroulants : bouton, aria-expanded, Échap pour fermer */
    var items = document.querySelectorAll('.nav-item');
    function fermer(sauf) {
      items.forEach(function (it) {
        if (it !== sauf) { it.classList.remove('open'); var b = it.querySelector('.nav-toggle'); if (b) b.setAttribute('aria-expanded', 'false'); }
      });
    }
    items.forEach(function (it, i) {
      var b = it.querySelector('.nav-toggle'); var dd = it.querySelector('.nav-dropdown');
      if (!b || !dd) return;
      if (!dd.id) dd.id = 'menu-' + (i + 1);
      b.setAttribute('aria-controls', dd.id);
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var ouvert = it.classList.toggle('open');
        b.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
        fermer(it);
      });
      it.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { it.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.focus(); }
      });
      it.addEventListener('focusout', function (e) {
        if (!it.contains(e.relatedTarget)) { it.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
      });
    });
    document.addEventListener('click', function () { fermer(null); });

    /* Menu mobile : état annoncé et Échap */
    var mb = document.getElementById('menu-btn'); var mm = document.getElementById('mobile-menu');
    if (mb && mm) {
      mb.setAttribute('aria-controls', 'mobile-menu');
      mb.setAttribute('aria-expanded', mm.classList.contains('open') ? 'true' : 'false');
      new MutationObserver(function () { mb.setAttribute('aria-expanded', mm.classList.contains('open') ? 'true' : 'false'); })
        .observe(mm, { attributes: true, attributeFilter: ['class'] });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mm.classList.contains('open')) { mm.classList.remove('open'); mb.focus(); }
      });
    }

    /* Confort de lecture */
    if (!nav) return;
    var wrap = document.createElement('div'); wrap.className = 'confort';
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'confort-btn'; btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'confort-panneau'); btn.setAttribute('aria-label', t.bouton); btn.title = t.bouton;
    btn.innerHTML = '<span aria-hidden="true">A<span style="font-size:1.25em">A</span></span>';
    var p = document.createElement('div'); p.className = 'confort-panneau'; p.id = 'confort-panneau'; p.hidden = true;
    p.setAttribute('role', 'group'); p.setAttribute('aria-label', t.titre);
    function opt(groupe, val, lib) { return '<button type="button" data-g="' + groupe + '" data-v="' + val + '">' + lib + '</button>'; }
    p.innerHTML = '<p>' + t.taille + '</p>' + opt('taille', 'normale', t.normale) + opt('taille', 'grande', t.grande) + opt('taille', 'tres-grande', t.tres) +
      '<p style="margin-top:.75rem">' + t.contraste + '</p>' + opt('contraste', 'renforce', t.contraste) +
      '<p style="font-weight:400;color:var(--text-soft);margin:.5rem 0 0">' + t.note + '</p>';
    function maj() {
      var r = lire();
      p.querySelectorAll('button').forEach(function (o) {
        var g = o.getAttribute('data-g'), v = o.getAttribute('data-v');
        var actif = g === 'taille' ? (r.taille || 'normale') === v : r.contraste === v;
        o.setAttribute('aria-pressed', actif ? 'true' : 'false');
      });
    }
    p.addEventListener('click', function (e) {
      e.stopPropagation();
      var o = e.target.closest('button'); if (!o) return;
      var r = lire(); var g = o.getAttribute('data-g'), v = o.getAttribute('data-v');
      if (g === 'taille') r.taille = v; else r.contraste = r.contraste === v ? '' : v;
      try { localStorage.setItem(CLE, JSON.stringify(r)); } catch (err) {}
      appliquer(r); maj();
    });
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      p.hidden = !p.hidden; btn.setAttribute('aria-expanded', p.hidden ? 'false' : 'true'); maj();
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) { p.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
    wrap.addEventListener('keydown', function (e) { if (e.key === 'Escape') { p.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
    wrap.appendChild(btn); wrap.appendChild(p);
    var cta = nav.querySelector('.nav-cta-link');
    nav.insertBefore(wrap, cta || nav.querySelector('.nav-menu-btn'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
