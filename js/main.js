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

  /* Teintes des pastilles de couleur (nom affiché → couleur CSS) */
  var TEINTES = { 'rose et brun': 'linear-gradient(135deg, #e8a5ad 0 50%, #6f2f31 50%)', 'jaune et ocre': 'linear-gradient(135deg, #f0dc78 0 50%, #c97f12 50%)', 'noir et lilas': 'linear-gradient(135deg, #22252e 0 50%, #b9a3d6 50%)', 'vert et bordeaux': 'linear-gradient(135deg, #2f8a5e 0 50%, #6e1f34 50%)', 'rouge brique': '#9c3b2e', 'rose et vert': 'linear-gradient(135deg, #e04f9a 0 50%, #7cc243 50%)', 'jaune et blanc': 'linear-gradient(135deg, #e8c22e 0 50%, #fffaf3 50%)', 'moutarde': '#c98a2e', 'bleu et blanc': 'linear-gradient(135deg, #2b8cb0 0 50%, #fffaf3 50%)', 'jaune': '#e8c22e', 'blanc rayé vert': 'repeating-linear-gradient(90deg, #fffaf3 0 4px, #3f7a4a 4px 6px)', 'blanc rayé rouge': 'repeating-linear-gradient(90deg, #fffaf3 0 4px, #a8322d 4px 6px)', 'bleu indigo': '#2f4f86', 'indigo': '#2f4f86', 'marron': '#7a4a2a', 'ocre': '#c98a2e', 'vert': '#3f7a4a', 'rouge': '#a8322d', 'noir': '#1d1712', 'blanc': '#fffaf3', 'beige': '#e8d8bf', 'violet': '#6b3f7a', 'rose': '#d9768f', 'orange': '#d9742b', 'bordeaux': '#6e1f24' };
  var teinte = function (nom) { return TEINTES[String(nom).toLowerCase()] || ''; };
  var deCh = function (nom) { var p = (window.PRODUITS || []).filter(function (x) { return x.nom === nom; })[0]; if (p && p.type === 'Ensemble') return 'l’ensemble '; return /^[AEIOUYÉÈ]/i.test(nom) ? 'l’' : (/^robe/i.test(nom) ? 'la ' : 'le '); };
  /* « Taille : M », « Longueur : 2 mètres », « Sur mesure »… */
  var ligneTaille = function (a) { return !a.taille ? '' : /^sur mesure/i.test(a.taille) ? 'Sur mesure' : /mètre|longueur/i.test(a.taille) ? 'Longueur : ' + (/^autre/i.test(a.taille) ? 'à préciser' : a.taille) : 'Taille : ' + a.taille; };
  var ligneCouleur = function (a) { return !a.couleur ? '' : 'Couleur : ' + (/^autre/i.test(a.couleur) ? 'à préciser' : a.couleur.toLowerCase()); };
  var prixCfa = function (prix) { return /\d/.test(prix) && !/CFA/.test(prix) ? prix + ' CFA' : prix; };
  /* Remplit un message de TEXTES ; une ligne dont la valeur est vide disparaît, sauf si garderVides */
  var gabarit = function (t, v, garderVides) {
    return t.split('\n').filter(function (l) { var m = l.match(/\{(\w+)\}/); return !m || v[m[1]] || (garderVides && /^(Prénom|Livraison)/.test(l)); })
      .map(function (l) { return l.replace(/\{(\w+)\}/g, function (x, k) { return v[k] || ''; }); }).join('\n').replace(/\n{3,}/g, '\n\n');
  };
  var msgProduit = function (p, taille, couleur) {
    if (p.message) return p.message;
    var a = { taille: taille, couleur: couleur };
    return gabarit(TEXTES.waUn, { modele: p.nom, taille: ligneTaille(a), couleur: ligneCouleur(a), prix: prixCfa(p.prix) }, true) +
      (/^sur mesure/i.test(taille || '') ? '\n' + TEXTES.waSurMesure : '');
  };

  /* Produits */
  var grille = $('#produits');
  if (grille && window.PRODUITS) {
    var photo = function (p, vue) { return 'img/produits/' + p.id + '-' + vue + '.webp'; };
    /* Photos HD : le navigateur choisit 640 ou 1000 px selon l'écran (net sur téléphone, léger partout) */
    var TAILLES_PHOTO = '(min-width: 700px) 360px, calc(100vw - 40px)';
    var jeu = function (p, vue) { return p.hd ? 'img/produits/' + p.id + '-' + vue + '-720.webp 720w, ' + photo(p, vue) + ' 1000w' : ''; };
    grille.innerHTML = PRODUITS.map(function (p, i) {
      var secours = p.image
        ? '<img class="secours" src="' + esc(p.image) + '" alt="' + esc(p.nom) + '" loading="lazy" width="720" height="900">'
        : '<div class="motif ' + esc(p.motif || 'm1') + '"><span>' + esc(p.nom) + '</span></div>';
      /* La vraie photo (img/produits/<id>-face.webp) remplace le secours dès qu'elle existe */
      var visuel = secours + (p.id ? '<img class="vraie" data-vue="face" src="' + photo(p, 'face') + '"' + (p.hd ? ' srcset="' + jeu(p, 'face') + '" sizes="' + TAILLES_PHOTO + '"' : '') + ' alt="' + esc(p.nom) + ' portée, de face" loading="lazy" width="1080" height="1350" hidden>' : '');
      var NOMS_VUES = { jaune: 'en jaune et ocre', 'jaune-detail': 'en jaune et ocre, de près', face: 'de face', dos: 'de dos', detail: 'en gros plan', profil: 'de profil', coloris: 'dans ses autres coloris', ocre: 'en ocre', duo: 'en violet et ocre', nuit: 'en soirée', portrait: 'en portrait', sac: 'avec son sac Miabé', 'vert-bordeaux': 'en vert et bordeaux', 'rouge-brique': 'en rouge brique', vert: 'en blanc rayé vert', rouge: 'en blanc rayé rouge' };
      var vignettes = p.id ? '<div class="vignettes" hidden>' + (p.vues || ['face', 'dos', 'detail']).map(function (v) {
        return '<button type="button" data-vue="' + v + '" data-grand="' + photo(p, v) + '" data-jeu="' + jeu(p, v) + '" aria-label="Voir ' + esc(p.nom) + ' ' + esc(NOMS_VUES[v] || 'coloris ' + v) + '" hidden><img src="' + photo(p, v + '-mini') + '" data-secours="' + photo(p, v) + '" alt="" loading="lazy" width="54" height="68"></button>';
      }).join('') + '</div>' : '';
      var tailles = p.tailles || window.TAILLES || [];
      var couleurs = p.couleurs || window.COULEURS || [];
      var choix = function (nom, liste) {
        if (!liste.length) return '';
        var id = 'p' + i + '-' + nom;
        return '<label for="' + id + '"><span>' + (nom === 'taille' ? (p.categorie === 'tissus' ? 'Longueur' : 'Taille') : 'Couleur') + '</span>' +
          '<select id="' + id + '" data-choix="' + nom + '">' + liste.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join('') + '</select></label>';
      };
      var avecPanier = p.panier !== false;
      var pastilles = avecPanier && couleurs.length ? '<div class="pastilles" aria-label="Couleurs disponibles">' + couleurs.filter(teinte).map(function (c, k) {
        return '<button type="button" class="pastille-couleur" style="--c:' + teinte(c) + '" data-couleur="' + esc(c) + '" aria-label="' + esc(c) + '" title="' + esc(c) + '"' + (k === 0 ? ' aria-pressed="true"' : ' aria-pressed="false"') + '></button>';
      }).join('') + '</div>' : '';
      var insta = p.instagram || (window.SITE && SITE.instagram);
      return '<article class="produit" data-i="' + i + '" data-cat="' + esc(p.categorie || '') + '">' +
        '<div class="produit-visuel">' + visuel + '<span class="etiquette' + (/coup de c/i.test(p.etiquette || '') ? ' coeur' : '') + '">' + (/coup de c/i.test(p.etiquette || '') ? '♥ ' : '') + esc(p.etiquette || p.type) + '</span>' + vignettes + '</div>' +
        '<div class="produit-corps"><h3>' + esc(p.nom) + '</h3><p>' + esc(p.texte) + '</p>' +
        '<p class="produit-prix">' + esc(p.prix) + '</p>' + pastilles + '<span class="espace"></span>' +
        (avecPanier
          ? '<div class="choix">' + choix('taille', tailles) + choix('couleur', couleurs) + '</div>' +
            (p.categorie !== 'tissus' ? '<button class="lien-guide js-guide" type="button">Guide des tailles</button><p class="note-mesure" hidden>' + esc(TEXTES.surMesure) + '</p>' : '') +
            '<button class="btn btn-plein js-ajouter" type="button">' + ICONE_PANIER + 'Ajouter au panier</button>' +
            '<a class="lien-direct js-direct" href="#" target="_blank" rel="noopener">ou commander ' + esc(deCh(p.nom) + p.nom.replace(/^Robe /, '')) + ' sur WhatsApp</a><p class="rassure">Rien à payer maintenant.</p>'
          : '<a class="btn btn-plein" href="' + lienWa(msgProduit(p)) + '" target="_blank" rel="noopener">' + ICONE_WA + esc(p.bouton || 'Demander un devis') + '</a>') +
        (insta && p.categorie !== 'sur-mesure' ? '<a class="lien-insta" href="' + esc(insta) + '" target="_blank" rel="noopener">Voir nos modèles portés sur Instagram →</a>' : '') +
        '</div></article>';
    }).join('');

    /* Lien WhatsApp direct : suit la taille et la couleur choisies */
    var majDirect = function (carte) {
      var p = PRODUITS[+carte.getAttribute('data-i')], a = $('.js-direct', carte);
      if (!a) return;
      var t = $('[data-choix="taille"]', carte), c = $('[data-choix="couleur"]', carte);
      a.href = lienWa(msgProduit(p, t && t.value, c && c.value));
      var nm = $('.note-mesure', carte); if (nm) nm.hidden = !(t && /^sur mesure/i.test(t.value));
      var sel = c && c.value;
      $$('.pastille-couleur', carte).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-couleur') === sel ? 'true' : 'false'); });
    };
    $$('.produit', grille).forEach(majDirect);
    /* Téléphone : pendant qu'une fiche occupe l'écran, les boutons flottants ne la recouvrent pas */
    if ('IntersectionObserver' in window) {
      var vues = new Set();
      var obs = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (en) { if (en.isIntersecting) vues.add(en.target); else vues.delete(en.target); });
        document.body.classList.toggle('dans-catalogue', vues.size > 0);
      }, { rootMargin: '-35% 0px -35% 0px' });
      $$('.produit', grille).forEach(function (c) { if ($('.js-ajouter', c)) obs.observe(c); });
    }
    /* Choisir une couleur montre la photo de ce coloris, si elle existe */
    var montrerCouleur = function (carte) {
      var p = PRODUITS[+carte.getAttribute('data-i')], sel = $('[data-choix="couleur"]', carte);
      var vue = p.vueCouleur && sel && p.vueCouleur[sel.value];
      var b = vue && $('.vignettes button[data-vue="' + vue + '"]', carte);
      if (b && !b.hidden) b.click();
    };
    grille.addEventListener('change', function (e) { var c = e.target.closest('.produit'); if (c) { majDirect(c); if (e.target.getAttribute('data-choix') === 'couleur') montrerCouleur(c); } });
    grille.addEventListener('click', function (e) {
      /* Téléphone : le texte coupé à deux lignes s'ouvre au toucher */
      var txt = e.target.closest('.produit-corps > p:not(.produit-prix):not(.note-mesure):not(.rassure)');
      if (txt) { txt.classList.toggle('ouvert'); return; }
      var pc = e.target.closest('.pastille-couleur');
      if (pc) { var carte = pc.closest('.produit'), sel = $('[data-choix="couleur"]', carte); if (sel) { sel.value = pc.getAttribute('data-couleur'); majDirect(carte); montrerCouleur(carte); } return; }
      var v = e.target.closest('.vignettes button');
      if (v) {
        var vis = v.closest('.produit-visuel'), grand = $('.vraie', vis);
        var j = v.getAttribute('data-jeu');
        if (j) { grand.sizes = TAILLES_PHOTO; grand.srcset = j; } else grand.removeAttribute('srcset');
        grand.src = v.getAttribute('data-grand'); grand.alt = v.getAttribute('aria-label').replace(/^Voir /, '');
        $$('.vignettes button', vis).forEach(function (b) { b.setAttribute('aria-current', b === v ? 'true' : 'false'); });
      }
    });

    /* Vraies photos : affichées seulement si le fichier existe */
    $$('.produit', grille).forEach(function (carte) {
      var vraie = $('.vraie', carte), vis = $('.produit-visuel', carte);
      if (!vraie) return;
      /* Photos HD : elles existent, on les montre tout de suite (le navigateur charge la bonne taille, à la demande) */
      if (PRODUITS[+carte.getAttribute('data-i')].hd) { vraie.hidden = false; vis.classList.add('avec-photo'); }
      else {
        var test = new Image();
        test.onload = function () { vraie.hidden = false; vis.classList.add('avec-photo'); };
        test.src = vraie.getAttribute('src');
      }
      var nb = 0;
      $$('.vignettes button', carte).forEach(function (b) {
        var t = new Image();
        var im = $('img', b);
        t.onload = function () { b.hidden = false; nb++; if (nb > 1) $('.vignettes', carte).hidden = false; };
        t.onerror = function () { if (t.src.indexOf('-mini') > 0) { im.src = im.getAttribute('data-secours'); t.src = im.src; } };
        t.src = im.getAttribute('src');
      });
    });

    /* Filtres */
    var filtres = $('#filtres');
    if (filtres && window.CATEGORIES) {
      var presentes = CATEGORIES.filter(function (c) { return c.id === 'tout' || PRODUITS.some(function (p) { return p.categorie === c.id; }); });
      filtres.innerHTML = presentes.map(function (c, k) { return '<button type="button" data-cat="' + esc(c.id) + '" aria-pressed="' + (k === 0) + '">' + esc(c.nom) + '</button>'; }).join('');
      filtres.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var cat = b.getAttribute('data-cat');
        $$('button', filtres).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('.produit', grille).forEach(function (c) { c.hidden = cat !== 'tout' && c.getAttribute('data-cat') !== cat; });
      });
    }
  }

  /* Avis clientes : section visible seulement s'il y a de vrais avis */
  if (window.AVIS && AVIS.length && $('#avis')) {
    $('#avis').innerHTML = AVIS.map(function (a) {
      return '<figure class="avis">' + (a.photo ? '<img src="' + esc(a.photo) + '" alt="' + esc(a.prenom) + ' porte sa tenue Miabé Batik" loading="lazy" width="320" height="400">' : '') +
        '<blockquote>« ' + esc(a.texte) + ' »</blockquote><figcaption><strong>' + esc(a.prenom) + '</strong>' + (a.lieu ? ', ' + esc(a.lieu) : '') + (a.modele ? ' · a commandé ' + esc(deCh(a.modele) + a.modele) : '') + '</figcaption></figure>';
    }).join('');
    $('#avis-bloc').hidden = false;
  }

  /* Photos de l'atelier : prises dès que les fichiers existent */
  var PA = window.PHOTOS_ATELIER || {};
  var essayer = function (src, ok) { if (!src) return; var t = new Image(); t.onload = function () { ok(src); }; t.src = src; };
  essayer(PA.savoirFaire, function (src) { var i = $('#photo-savoir'); if (i) { i.removeAttribute('srcset'); i.src = src; i.alt = 'L’atelier Miabé Batik : pose de la cire sur le tissu'; } var c = $('#credit-savoir'); if (c) c.hidden = true; });
  if (window.matchMedia('(min-width: 900px)').matches) essayer(PA.haut, function (src) { var i = $('.hero-img'); if (i) { i.removeAttribute('srcset'); i.src = src; } var c = $('.hero .credit'); if (c) c.hidden = true; });

  /* Icônes fines du bandeau (trait 1.6, couleur du texte) */
  var trait = function (d) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var ICONES = {
    camion: trait('<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
    wa: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>',
    pinceau: trait('<path d="M14.5 4.5l5 5-7.8 7.8-5-5z"/><path d="M6.7 12.3c-2 .4-3.2 2-3.2 4.2 0 1.3-.6 2.2-1.5 3 3.3.4 6.8-.6 7.7-3.2"/><path d="M17 2.5l4.5 4.5"/>'),
    groupe: trait('<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.6 14.2c2.6-.3 4.5 1.3 4.9 4.3"/>'),
    repere: trait('<path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0C18.5 14.9 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/>'),
    etiquette: trait('<path d="M3 12.6V4h8.6L21 13.4 13.4 21z"/><circle cx="7.6" cy="8.6" r="1.4"/>'),
    cadeau: trait('<path d="M4 11h16v10H4zM3 7.5h18V11H3zM12 7.5V21"/><path d="M12 7.5C10.5 4 7 3.5 7 5.6 7 7 9.6 7.5 12 7.5zM12 7.5c1.5-3.5 5-4 5-1.9 0 1.4-2.6 1.9-5 1.9z"/>')
  };

  /* Bandeau défilant : la liste est répétée pour une boucle sans à-coup */
  var piste = $('#bandeau');
  if (piste && window.BANDEAU) {
    var groupe = function (cache) {
      return '<ul class="bandeau-groupe"' + (cache ? ' aria-hidden="true"' : '') + '>' + BANDEAU.filter(function (b) { return !b.promo || (window.PROMO && PROMO.actif && new Date() <= new Date(PROMO.fin + 'T23:59:59')); }).map(function (b) {
        var t = (ICONES[b.icone] || '') + '<span>' + esc(b.texte) + '</span>';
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
  remplir('#livraison-cas', window.LIVRAISON, function (e) { return '<article class="carte-occasion"><h3>' + esc(e.titre) + '</h3><p>' + esc(e.texte) + '</p></article>'; });
  remplir('#guide-lignes', window.GUIDE_TAILLES, function (e) { return '<tr><th scope="row">' + esc(e.taille) + '</th><td>' + esc(e.poitrine) + '</td><td>' + esc(e.hanches) + '</td></tr>'; });
  var pictos = ['◆', '✦', '❖'];
  remplir('#occasions', window.OCCASIONS, function (e, i) { return '<article class="carte-occasion"><span class="pastille" aria-hidden="true">' + pictos[i % 3] + '</span><h3>' + esc(e.titre) + '</h3><p>' + esc(e.texte) + '</p></article>'; });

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
    t = String(t || '').replace(/\{min\}/g, promoMin).replace(/\{fin\}/g, finTexte).replace(/\{fin_court\}/g, finTexte.replace(/ \d{4}$/, '')).replace(/\{remise_court\}/g, rc).replace(/\{remise\}/g, r);
    return debut ? t.charAt(0).toUpperCase() + t.slice(1) : t;
  };
  (function () {
    var bloc = $('#promo'), B = P.bande;
    if (!bloc || !promoActive || !B) return;
    $('#promo-texte').textContent = remplirPromo(B.texte, true);
    var l = $('#promo-lien'); l.textContent = B.bouton; l.href = lienWa(remplirPromo(B.message));
    bloc.hidden = false;
  })();

  /* FAQ par thème (textes dans data.js ; {min}, {fin}, {remise} viennent de PROMO) */
  var faqEl = $('#faq');
  if (faqEl && window.FAQ) {
    var questions = FAQ.filter(function (e) { return !e.promo || promoActive; }).map(function (e) { return { theme: e.theme, q: e.q, r: remplirPromo(e.r), ouvert: e.ouvert }; });
    var themes = [];
    questions.forEach(function (e) { if (themes.indexOf(e.theme) < 0) themes.push(e.theme); });
    faqEl.innerHTML = themes.map(function (t) {
      return '<div class="faq-theme"><h3>' + esc(t || 'Questions') + '</h3>' + questions.filter(function (e) { return e.theme === t; }).map(function (e) {
        return '<details' + (e.ouvert ? ' open' : '') + '><summary>' + esc(e.q) + '</summary><p>' + esc(e.r) + '</p></details>';
      }).join('') + '</div>';
    }).join('');
    /* Les données structurées FAQPage sont écrites dans index.html par outils/maj-seo.js */
  }

  var CLE = 'miabe-panier-v1';
  var panier = [];
  try { panier = JSON.parse(localStorage.getItem(CLE)) || []; } catch (e) { panier = []; }
  /* Panier gardé d'une visite précédente : reprendre le prix actuel du catalogue */
  panier.forEach(function (a) { var p = (window.PRODUITS || []).filter(function (x) { return x.nom === a.nom; })[0]; if (p) a.prix = p.prix; });
  var garder = function () { try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) {} };
  var montant = function (prix) { if (/partir de/i.test(prix)) return 0; var n = String(prix).replace(/[^\d]/g, ''); return n ? parseInt(n, 10) : 0; };
  var fcfa = function (n) { return n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' F CFA'; };
  var tiroir = $('#panier'), fond = $('#panier-fond'), liste = $('#panier-liste'), totalEl = $('#panier-total'), compteur = $('#panier-compte'), envoyer = $('#panier-envoyer');
  var dernierFocus = null;

  /* Remise des fêtes : seulement si l'offre court, le seuil est atteint et le taux est fixé */
  var remise = function (nb, total) {
    var ok = promoActive && nb >= promoMin;
    return { ok: ok, montant: ok && promoTaux ? Math.round(total * promoTaux / 100) : 0 };
  };

  /* Erreurs du panier, sous le bouton d'envoi et sur le champ concerné */
  var champTel = $('#panier-tel'), errEl = $('#panier-erreur');
  var erreur = function (t, champ) {
    if (errEl) { errEl.textContent = t; errEl.hidden = !t; }
    if (champTel) champTel.setAttribute('aria-invalid', champ ? 'true' : 'false');
    if (champ) champ.focus();
  };
  if (champTel) champTel.addEventListener('input', function () { erreur(''); });

  var afficher = function () {
    var nb = panier.reduce(function (t, a) { return t + a.qte; }, 0);
    if (compteur) { compteur.textContent = nb; compteur.hidden = nb === 0; }
    $$('.js-panier-ouvrir').forEach(function (b) { b.setAttribute('aria-label', 'Ouvrir le panier, ' + nb + ' article' + (nb > 1 ? 's' : '')); });
    if (!liste) return;
    if (tiroir) tiroir.classList.toggle('est-vide', !panier.length);
    if (!panier.length) {
      liste.innerHTML = '<li class="panier-vide">' + esc(TEXTES.panierVide) + '</li>';
    } else {
      liste.innerHTML = panier.map(function (a, k) {
        var detail = [ligneTaille(a), ligneCouleur(a)].filter(Boolean).map(esc).join(' · ');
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
    if (panier.length) erreur('');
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

  /* Message d'ajout, avec accès direct au panier */
  var toast = $('#toast'), minuteur;
  var annoncer = function (nom) {
    if (!toast) return;
    $('#toast-texte').textContent = TEXTES.ajouteLong.replace('{modele}', nom);
    toast.hidden = false; clearTimeout(minuteur);
    minuteur = setTimeout(function () { toast.hidden = true; }, 6000);
  };
  if (toast) $('#toast-voir').addEventListener('click', function () { toast.hidden = true; ouvrir(); });

  /* Guide des tailles */
  var guide = $('#guide');
  if (guide && guide.showModal) {
    document.addEventListener('click', function (e) {
      if (e.target.closest('.js-guide')) guide.showModal();
      else if (e.target === guide || e.target.closest('.js-guide-fermer')) guide.close();
    });
  }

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
    btn.classList.add('ajoute'); btn.textContent = '✓ ' + TEXTES.ajoute;
    annoncer(p.nom);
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
    if (!panier.length) { erreur(TEXTES.erreurVide); return; }
    var val = function (id) { return (($(id) || {}).value || '').trim(); };
    var numero = val('#panier-tel'), chiffres = numero.replace(/\D/g, '').length;
    if (!chiffres) { erreur(TEXTES.erreurNumero, champTel); return; }
    if (chiffres < 8) { erreur(TEXTES.erreurNumeroCourt, champTel); return; }
    var ligne = function (a) { return montant(a.prix) ? fcfa(montant(a.prix) * a.qte) : prixCfa(a.prix).replace(/^À/, 'à'); };
    var total = panier.reduce(function (t, a) { return t + montant(a.prix) * a.qte; }, 0);
    var nb = panier.reduce(function (t, a) { return t + a.qte; }, 0), r = remise(nb, total);
    var totalTexte = [total ? fcfa(total) : '', panier.some(function (a) { return !montant(a.prix); }) ? 'tissu à chiffrer' : ''].filter(Boolean).join(' + ');
    if (r.ok) totalTexte += promoTaux
      ? '\nOffre des fêtes (-' + promoTaux + ' %) : −' + fcfa(r.montant) + '\nTotal après remise : ' + fcfa(total - r.montant)
      : '\nOffre des fêtes : j’ai ' + nb + ' articles, merci de m’appliquer la réduction.';
    var a = panier[0];
    var msg = gabarit(nb === 1 ? TEXTES.waUn : TEXTES.waPlusieurs, {
      modele: a.nom, taille: ligneTaille(a), couleur: ligneCouleur(a), prix: ligne(a),
      articles: panier.map(function (x) { return '• ' + x.qte + ' × ' + x.nom + '\n  ' + [ligneTaille(x), ligneCouleur(x)].filter(Boolean).join(', ') + '\n  ' + ligne(x); }).join('\n'),
      total: totalTexte, prenom: val('#panier-nom'), lieu: val('#panier-lieu'), numero: numero
    });
    if (panier.some(function (x) { return /^sur mesure/i.test(x.taille); })) msg += '\n' + TEXTES.waSurMesure;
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
