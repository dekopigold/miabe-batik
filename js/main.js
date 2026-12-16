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
  var ICONE_PANIER = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-panier"/></svg>';

  /* Produits */
  var grille = $('#produits');
  if (grille && window.PRODUITS) {
    grille.innerHTML = PRODUITS.map(function (p) {
      var aPrix = /\d/.test(p.prix);
      var msg = 'Bonjour Miabé Batik, je suis intéressé(e) par « ' + p.nom + ' »' + (aPrix ? ' à ' + p.prix + 'CFA' : '') + '. Pouvez-vous m’envoyer les photos' + (aPrix ? '' : ', le prix') + ' et le délai ? Ma taille : ';
      var visuel = p.image
        ? '<img src="' + esc(p.image) + '" alt="' + esc(p.nom) + ' : tissu batik" loading="lazy" width="720" height="540">'
        : '<div class="motif ' + esc(p.motif || 'm1') + '"><span>' + esc(p.nom) + '</span></div><span class="bientot">Photo sur demande</span>';
      var i = PRODUITS.indexOf(p);
      var tailles = p.tailles || window.TAILLES || [];
      var couleurs = p.couleurs || window.COULEURS || [];
      var choix = function (nom, liste) {
        if (!liste.length) return '';
        var id = 'p' + i + '-' + nom;
        return '<label for="' + id + '"><span>' + (nom === 'taille' ? (p.tailles ? 'Longueur' : 'Taille') : 'Couleur') + '</span>' +
          '<select id="' + id + '" data-choix="' + nom + '">' + liste.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join('') + '</select></label>';
      };
      var avecPanier = p.panier !== false;
      return '<article class="produit" data-i="' + i + '">' +
        '<div class="produit-visuel">' + visuel + '<span class="etiquette">' + esc(p.type) + '</span></div>' +
        '<div class="produit-corps"><h3>' + esc(p.nom) + '</h3><p>' + esc(p.texte) + '</p>' +
        '<p class="produit-prix">' + tbc(p.prix) + '</p><span class="espace"></span>' +
        (avecPanier
          ? '<div class="choix">' + choix('taille', tailles) + choix('couleur', couleurs) + '</div>' +
            '<button class="btn btn-plein js-ajouter" type="button">' + ICONE_PANIER + 'Ajouter au panier</button>' +
            '<a class="lien-direct" href="' + lienWa(msg) + '" target="_blank" rel="noopener">ou commander directement sur WhatsApp</a>'
          : '<a class="btn btn-plein" href="' + lienWa(msg) + '" target="_blank" rel="noopener">' + ICONE_WA + 'Demander un devis</a>') +
        '</div></article>';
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

  /* ---------- Panier (gardé dans le navigateur, envoyé sur WhatsApp) ---------- */

  /* Offre des fêtes : active jusqu'au soir du jour de fin */
  var P = window.PROMO || {};
  var promoActive = !!(P.actif && P.fin && new Date() <= new Date(P.fin + 'T23:59:59'));
  var promoMin = P.minArticles || 4, promoTaux = +P.taux || 0;
  var MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  var finTexte = P.fin ? (function (d) { return (+d[2]) + (d[2] === '01' ? 'er' : '') + ' ' + MOIS[+d[1] - 1] + ' ' + d[0]; })(P.fin.split('-')) : '';
  var remplirPromo = function (t, debut) {
    var r = promoTaux ? 'une remise de ' + promoTaux + ' %' : 'une réduction spéciale';
    var rc = promoTaux ? '-' + promoTaux + ' %' : 'Réduction spéciale';
    t = String(t || '').replace(/\{min\}/g, promoMin).replace(/\{fin\}/g, finTexte).replace(/\{remise_court\}/g, rc).replace(/\{remise\}/g, r);
    return debut ? t.charAt(0).toUpperCase() + t.slice(1) : t;
  };
  (function () {
    var bloc = $('#promo'), piste = $('#promo-piste'), points = $('#promo-points');
    if (!bloc || !promoActive || !(P.diapos || []).length) return;
    bloc.hidden = false;
    piste.innerHTML = P.diapos.map(function (d, i) {
      var href = d.lien === 'wa' ? lienWa(remplirPromo(d.message)) : (d.lien || '#creations');
      var ext = d.lien === 'wa' ? ' target="_blank" rel="noopener"' : '';
      return '<article class="promo-diapo promo-d' + (i % 3 + 1) + '" role="group" aria-roledescription="annonce" aria-label="' + (i + 1) + ' sur ' + P.diapos.length + '">' +
        '<p class="promo-surtitre">' + esc(remplirPromo(d.surtitre)) + '</p>' +
        '<h2>' + esc(remplirPromo(d.titre, true)) + '</h2><p>' + esc(remplirPromo(d.texte)) + '</p>' +
        (d.image ? '<img class="promo-image" src="' + esc(d.image) + '" alt="" width="240" height="240" loading="lazy">' : '') + '<span class="promo-badge' + (d.image ? ' avec-image' : '') + '" aria-hidden="true"><b>' + (i === 0 ? esc(remplirPromo('{remise_court}')) : 'Fêtes') + '</b><span>jusqu’au ' + esc(finTexte.replace(/ \d{4}$/, '')) + '</span></span>' + '<a class="btn ' + (d.lien === 'wa' ? 'btn-wa' : 'btn-clair') + '" href="' + href + '"' + ext + '>' + (d.lien === 'wa' ? ICONE_WA : '') + esc(d.bouton) + '</a></article>';
    }).join('');
    var diapos = $$('.promo-diapo', piste), n = diapos.length, cur = 0, minuteur = null;
    points.innerHTML = diapos.map(function (_, i) { return '<button type="button" aria-label="Annonce ' + (i + 1) + '"></button>'; }).join('');
    var pts = $$('button', points);
    var marquer = function (i) { cur = i; pts.forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); }); };
    var aller = function (i) { i = (i + n) % n; piste.scrollTo({ left: diapos[i].offsetLeft - piste.offsetLeft, behavior: 'smooth' }); marquer(i); };
    pts.forEach(function (b, i) { b.addEventListener('click', function () { aller(i); relancer(); }); });
    $$('.promo-fleche', bloc).forEach(function (b) { b.addEventListener('click', function () { aller(cur + +b.getAttribute('data-sens')); relancer(); }); });
    piste.addEventListener('scroll', function () { var i = Math.round(piste.scrollLeft / piste.clientWidth); if (i !== cur && i < n) marquer(i); }, { passive: true });
    piste.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { aller(cur + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { aller(cur - 1); e.preventDefault(); } });
    var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var arreter = function () { clearInterval(minuteur); minuteur = null; };
    var relancer = function () { arreter(); if (!calme && n > 1) minuteur = setInterval(function () { if (!document.hidden) aller(cur + 1); }, 6000); };
    bloc.addEventListener('mouseenter', arreter); bloc.addEventListener('mouseleave', relancer);
    bloc.addEventListener('focusin', arreter); bloc.addEventListener('focusout', relancer);
    piste.addEventListener('touchstart', arreter, { passive: true });
    marquer(0); relancer();
  })();

  var CLE = 'miabe-panier-v1';
  var panier = [];
  try { panier = JSON.parse(localStorage.getItem(CLE)) || []; } catch (e) { panier = []; }
  var garder = function () { try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) {} };
  var montant = function (prix) { var n = String(prix).replace(/[^\d]/g, ''); return n ? parseInt(n, 10) : 0; };
  var fcfa = function (n) { return n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' F CFA'; };
  var tiroir = $('#panier'), fond = $('#panier-fond'), liste = $('#panier-liste'), totalEl = $('#panier-total'), compteur = $('#panier-compte'), envoyer = $('#panier-envoyer');
  var dernierFocus = null;

  /* Remise des fêtes : seulement si l'offre court, le seuil est atteint et le taux est fixé */
  var remise = function (nb, total) {
    var ok = promoActive && nb >= promoMin;
    return { ok: ok, montant: ok && promoTaux ? Math.round(total * promoTaux / 100) : 0 };
  };

  var afficher = function () {
    var nb = panier.reduce(function (t, a) { return t + a.qte; }, 0);
    if (compteur) { compteur.textContent = nb; compteur.hidden = nb === 0; }
    $$('.js-panier-ouvrir').forEach(function (b) { b.setAttribute('aria-label', 'Ouvrir le panier, ' + nb + ' article' + (nb > 1 ? 's' : '')); });
    if (!liste) return;
    if (!panier.length) {
      liste.innerHTML = '<li class="panier-vide">Votre panier est vide. Choisissez un modèle, sa taille et sa couleur, puis « Ajouter au panier ».</li>';
    } else {
      liste.innerHTML = panier.map(function (a, k) {
        var detail = [a.taille, a.couleur].filter(Boolean).map(esc).join(' · ');
        var prix = montant(a.prix) ? fcfa(montant(a.prix) * a.qte) : esc(a.prix);
        return '<li class="article"><div><strong>' + esc(a.nom) + '</strong><span>' + detail + '</span></div>' +
          '<div class="qte"><button type="button" data-k="' + k + '" data-d="-1" aria-label="Retirer un ' + esc(a.nom) + '">−</button><b>' + a.qte + '</b><button type="button" data-k="' + k + '" data-d="1" aria-label="Ajouter un ' + esc(a.nom) + '">+</button></div>' +
          '<div class="article-prix">' + prix + '</div>' +
          '<button type="button" class="suppr" data-k="' + k + '" aria-label="Supprimer ' + esc(a.nom) + ' du panier">Supprimer</button></li>';
      }).join('');
    }
    var total = panier.reduce(function (t, a) { return t + montant(a.prix) * a.qte; }, 0);
    var sansPrix = panier.some(function (a) { return !montant(a.prix); });
    var r = remise(nb, total), promoEl = $('#panier-promo');
    if (promoEl) {
      promoEl.hidden = !promoActive || !nb;
      if (promoActive && nb) promoEl.innerHTML = r.ok
        ? '🎉 Offre des fêtes : ' + (promoTaux ? '<b>-' + promoTaux + ' %</b> appliqués (−' + fcfa(r.montant) + ')' : '<b>réduction spéciale</b> confirmée sur WhatsApp')
        : 'Offre des fêtes : encore <b>' + (promoMin - nb) + ' article' + (promoMin - nb > 1 ? 's' : '') + '</b> pour profiter ' + remplirPromo('{remise}').replace(/^une /, 'd’une ') + '.';
    }
    if (totalEl) totalEl.innerHTML = fcfa(total - r.montant) + (sansPrix ? '<small>+ articles au prix donné sur WhatsApp</small>' : '');
    if (envoyer) envoyer.disabled = !panier.length;
  };

  var ouvrir = function () {
    if (!tiroir) return;
    dernierFocus = document.activeElement;
    tiroir.classList.add('ouvert'); fond.hidden = false; tiroir.setAttribute('aria-hidden', 'false');
    document.body.classList.add('panier-actif');
    setTimeout(function () { var f = $('.panier-fermer'); if (f) f.focus(); }, 50);
  };
  var fermerPanier = function () {
    if (!tiroir || !tiroir.classList.contains('ouvert')) return;
    tiroir.classList.remove('ouvert'); fond.hidden = true; tiroir.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('panier-actif');
    if (dernierFocus && dernierFocus.focus) dernierFocus.focus();
  };
  $$('.js-panier-ouvrir').forEach(function (b) { b.addEventListener('click', ouvrir); });
  $$('.panier-fermer, #panier-fond, .js-panier-continuer').forEach(function (b) { b.addEventListener('click', fermerPanier); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermerPanier(); });

  /* Ajouter depuis une carte */
  if (grille) grille.addEventListener('click', function (e) {
    var btn = e.target.closest('.js-ajouter'); if (!btn) return;
    var carte = btn.closest('.produit'), p = PRODUITS[+carte.getAttribute('data-i')];
    var t = carte.querySelector('[data-choix="taille"]'), c = carte.querySelector('[data-choix="couleur"]');
    var art = { nom: p.nom, prix: p.prix, taille: t ? t.value : '', couleur: c ? c.value : '', qte: 1 };
    var meme = panier.filter(function (a) { return a.nom === art.nom && a.taille === art.taille && a.couleur === art.couleur; })[0];
    if (meme) meme.qte++; else panier.push(art);
    garder(); afficher();
    var texte = btn.innerHTML;
    btn.classList.add('ajoute'); btn.innerHTML = '✓ Ajouté au panier';
    setTimeout(function () { btn.classList.remove('ajoute'); btn.innerHTML = texte; }, 1600);
    var bulle = $('.btn-panier'); if (bulle) { bulle.classList.remove('saute'); void bulle.offsetWidth; bulle.classList.add('saute'); }
  });

  /* Quantités et suppression */
  if (liste) liste.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = +b.getAttribute('data-k');
    if (b.classList.contains('suppr')) panier.splice(k, 1);
    else { panier[k].qte += +b.getAttribute('data-d'); if (panier[k].qte < 1) panier.splice(k, 1); }
    garder(); afficher();
  });

  /* Vider : deux appuis (pas de boîte confirm) */
  var vider = $('#panier-vider');
  if (vider) vider.addEventListener('click', function () {
    if (!panier.length) return;
    if (vider.getAttribute('data-sur') !== '1') {
      vider.setAttribute('data-sur', '1'); vider.textContent = 'Appuyez encore pour vider';
      setTimeout(function () { vider.removeAttribute('data-sur'); vider.textContent = 'Vider le panier'; }, 3000);
      return;
    }
    panier = []; garder(); afficher(); vider.removeAttribute('data-sur'); vider.textContent = 'Vider le panier';
  });

  /* Envoi sur WhatsApp */
  if (envoyer) envoyer.addEventListener('click', function () {
    if (!panier.length) return;
    var nom = ($('#panier-nom') || {}).value || '', lieu = ($('#panier-lieu') || {}).value || '';
    var lignes = panier.map(function (a) {
      var d = [a.taille, a.couleur].filter(Boolean).join(', ');
      var prix = montant(a.prix) ? fcfa(montant(a.prix) * a.qte) : 'prix à me donner';
      return '• ' + a.qte + ' × ' + a.nom + (d ? ' (' + d + ')' : '') + ' : ' + prix;
    });
    var total = panier.reduce(function (t, a) { return t + montant(a.prix) * a.qte; }, 0);
    var nb = panier.reduce(function (t, a) { return t + a.qte; }, 0), r = remise(nb, total);
    var ligneRemise = !r.ok ? '' : promoTaux
      ? '\nOffre des fêtes (-' + promoTaux + ' %) : −' + fcfa(r.montant) + '\nTotal après remise : ' + fcfa(total - r.montant)
      : '\nOffre des fêtes : j’ai ' + nb + ' articles, merci de m’appliquer la réduction.';
    var msg = 'Bonjour Miabé Batik, je voudrais commander :\n' + lignes.join('\n') +
      '\nTotal : ' + fcfa(total) + (panier.some(function (a) { return !montant(a.prix); }) ? ' (+ articles à chiffrer)' : '') + ligneRemise +
      (nom ? '\nNom : ' + nom : '') + (lieu ? '\nLivraison / quartier : ' + lieu : '') +
      '\nMerci de me confirmer la disponibilité et le délai.';
    window.open(lienWa(msg), '_blank', 'noopener');
  });

  afficher();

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
  /* Formulaire de contact : ouvre WhatsApp avec le message rédigé */
  var form = $('#formulaire-contact');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nom = form.nom.value.trim(), tel = form.tel.value.trim(), msg = form.message.value.trim();
    form.nom.setAttribute('aria-invalid', nom ? 'false' : 'true');
    form.message.setAttribute('aria-invalid', msg ? 'false' : 'true');
    $('#form-erreur').hidden = !!(nom && msg);
    if (!nom || !msg) { (nom ? form.message : form.nom).focus(); return; }
    var texte = 'Bonjour Miabé Batik,\n\nSujet : ' + form.sujet.value + '\n\n' + msg + '\n\nNom : ' + nom + (tel ? '\nTéléphone : ' + tel : '');
    window.open(lienWa(texte), '_blank', 'noopener');
  });
})();
