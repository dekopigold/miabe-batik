/* Miabé Batik : affichage du contenu de js/data.js et petits comportements. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  /* « à confirmer » mis en évidence */
  var tbc = function (t) { return esc(t).replace(/(\(?[^()]*à confirmer\)?)/g, function (m) { return '<span class="tbc">' + m + '</span>'; }); };
  var lienWa = function (msg) { return 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(msg || SITE.messageDefaut); };
  var ICONE_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';

  /* Produits */
  var grille = $('#produits');
  if (grille && window.PRODUITS) {
    grille.innerHTML = PRODUITS.map(function (p) {
      var aPrix = /\d/.test(p.prix);
      var msg = 'Bonjour Miabé Batik, je suis intéressé(e) par « ' + p.nom + ' »' + (aPrix ? ' à ' + p.prix + 'CFA' : '') + '. Pouvez-vous m’envoyer les photos' + (aPrix ? '' : ', le prix') + ' et le délai ? Ma taille : ';
      var visuel = p.image
        ? '<img src="' + esc(p.image) + '" alt="' + esc(p.nom) + ' : tissu batik" loading="lazy" width="720" height="540">'
        : '<div class="motif ' + esc(p.motif || 'm1') + '"><span>' + esc(p.nom) + '</span></div><span class="bientot">Photo sur demande</span>';
      return '<article class="produit">' +
        '<div class="produit-visuel">' + visuel + '<span class="etiquette">' + esc(p.type) + '</span></div>' +
        '<div class="produit-corps"><h3>' + esc(p.nom) + '</h3><p>' + esc(p.texte) + '</p>' +
        '<p class="produit-prix">' + tbc(p.prix) + '</p><span class="espace"></span>' +
        '<a class="btn btn-plein" href="' + lienWa(msg) + '" target="_blank" rel="noopener">' + ICONE_WA + 'Commander ce modèle</a></div>' +
        '</article>';
    }).join('');
  }

  /* Bandeau défilant : la liste est répétée pour une boucle sans à-coup */
  var piste = $('#bandeau');
  if (piste && window.BANDEAU) {
    var groupe = function (cache) {
      return '<ul class="bandeau-groupe"' + (cache ? ' aria-hidden="true"' : '') + '>' + BANDEAU.map(function (b) {
        var t = esc(b.texte);
        return '<li>' + (b.lien === 'wa'
          ? '<a href="' + lienWa('Bonjour Miabé Batik, ' + b.texte.charAt(0).toLowerCase() + b.texte.slice(1) + ' : j’aimerais en savoir plus.') + '" target="_blank" rel="noopener"' + (cache ? ' tabindex="-1"' : '') + '>' + t + '</a>'
          : t) + '</li>';
      }).join('') + '</ul>';
    };
    piste.innerHTML = groupe(false) + groupe(true);
  }

  /* Étapes, savoir-faire, occasions, FAQ */
  var remplir = function (sel, liste, gabarit) { var el = $(sel); if (el && liste) el.innerHTML = liste.map(gabarit).join(''); };
  remplir('#etapes', window.ETAPES, function (e) { return '<li><h3>' + esc(e.titre) + '</h3><p>' + esc(e.texte) + '</p></li>'; });
  remplir('#savoir', window.SAVOIR_FAIRE, function (e, i) { return '<li><span>0' + (i + 1) + '</span><div><strong>' + esc(e.titre) + '</strong><p>' + esc(e.texte) + '</p></div></li>'; });
  var pictos = ['◆', '✦', '❖'];
  remplir('#occasions', window.OCCASIONS, function (e, i) { return '<article class="carte-occasion"><span class="pastille" aria-hidden="true">' + pictos[i % 3] + '</span><h3>' + esc(e.titre) + '</h3><p>' + esc(e.texte) + '</p></article>'; });
  remplir('#faq', window.FAQ, function (e, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(e.q) + '</summary><p>' + tbc(e.r) + '</p></details>'; });

  /* Données FAQ pour Google */
  if (window.FAQ) {
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(function (e) { return { '@type': 'Question', name: e.q, acceptedAnswer: { '@type': 'Answer', text: e.r } }; }) });
    document.head.appendChild(ld);
  }

  /* Liens WhatsApp */
  $$('.js-wa').forEach(function (a) {
    a.href = lienWa(a.getAttribute('data-msg'));
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $$('.js-wa-num').forEach(function (a) { a.textContent = SITE.whatsappAffiche; });

  /* Coordonnées */
  var c = $('#c-adresse'); if (c) c.innerHTML = tbc(SITE.adresse);
  c = $('#c-horaires'); if (c) c.innerHTML = tbc(SITE.horaires);
  if (SITE.email && $('#c-email')) { $('#c-email').textContent = SITE.email; $('#c-email').href = 'mailto:' + SITE.email; $('#c-email-li').hidden = false; }
  if (SITE.avertissement && $('#avertissement')) { $('#avertissement').textContent = SITE.avertissement; $('#avertissement').hidden = false; }
  $$('.js-annee').forEach(function (e) { e.textContent = new Date().getFullYear(); });
  $$('.js-nom').forEach(function (e) { e.textContent = SITE.nom; });

  /* Menu téléphone */
  var burger = $('#burger'), menu = $('#menu');
  if (burger && menu) {
    var fermer = function () { menu.classList.remove('ouvert'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Ouvrir le menu'); };
    burger.addEventListener('click', function () {
      var ouvert = menu.classList.toggle('ouvert');
      burger.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
      burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', fermer); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermer(); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target) && !burger.contains(e.target)) fermer(); });
  }

  /* Section visible soulignée dans le menu */
  if (menu && 'IntersectionObserver' in window) {
    var liens = $$('a[href^="#"]', menu);
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (!en.isIntersecting) return;
        liens.forEach(function (l) { l.classList.toggle('actif', l.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    liens.forEach(function (l) { var s = $(l.getAttribute('href')); if (s) obs.observe(s); });
  }
})();
