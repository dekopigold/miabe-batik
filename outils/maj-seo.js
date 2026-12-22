/* =============================================================
   Miabé Batik : met à jour le référencement à partir de js/data.js.
   Lancer : node outils/maj-seo.js   (le workflow GitHub Pages le lance aussi à chaque publication)

   Ce que le script écrit :
   - index.html, entre <!-- seo:jsonld --> et <!-- /seo:jsonld --> : données structurées schema.org
     (boutique, site, catalogue des modèles avec prix en XOF, questions fréquentes) ;
   - index.html, entre <!-- seo:produits --> et <!-- /seo:produits -->, puis seo:faq et seo:etapes :
     une version texte du catalogue, de la FAQ et des étapes, lisible sans JavaScript
     (moteurs de recherche, assistants IA). Le site la remplace par les cartes interactives au chargement ;
   - llms.txt : le résumé du site pour les assistants IA ;
   - sitemap.xml : les pages et les photos des modèles.
   Ne rien modifier à la main entre ces repères : c'est réécrit à chaque lancement.
   ============================================================= */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RACINE = path.join(__dirname, '..');
const lire = (f) => fs.readFileSync(path.join(RACINE, f), 'utf8');
const ecrire = (f, t) => fs.writeFileSync(path.join(RACINE, f), t);
const existe = (f) => fs.existsSync(path.join(RACINE, f));

/* Charger les données du site comme le navigateur */
const ctx = {};
vm.createContext(ctx);
vm.runInContext(lire('js/data.js') + '\n;this.D={SITE,PRODUITS,FAQ,ETAPES,PROMO};', ctx);
const { SITE, PRODUITS, FAQ, ETAPES } = ctx.D;

const URL = SITE.url.replace(/\/?$/, '/');
const JOUR = new Date().toISOString().slice(0, 10);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const montant = (prix) => { if (/partir de/i.test(prix)) return 0; const n = String(prix).replace(/[^\d]/g, ''); return n ? parseInt(n, 10) : 0; };
const photoDe = (p) => (p.id && existe('img/produits/' + p.id + '-face.webp') ? 'img/produits/' + p.id + '-face.webp' : (p.image || ''));
const photosDe = (p) => {
  const vues = p.vues || ['face', 'dos', 'detail'];
  const l = p.id ? vues.map((v) => 'img/produits/' + p.id + '-' + v + '.webp').filter(existe) : [];
  if (!l.length && p.image) l.push(p.image);
  return l;
};
const faqFixe = FAQ.filter((e) => !e.promo); // les questions liées à l'offre des fêtes changent avec la date
const prixListe = PRODUITS.map((p) => montant(p.prix)).filter(Boolean);

/* ---------- Données structurées ---------- */
const boutique = {
  '@type': ['ClothingStore', 'LocalBusiness'],
  '@id': URL + '#boutique',
  name: SITE.nom,
  slogan: SITE.slogan,
  description: 'Création et réalisation de tissus batik et de tenues faites main à Lomé (Togo) : robes, ensembles, tissu batik au mètre, tenues de groupe et sur mesure. Commande sur WhatsApp, livraison rapide à Lomé et dans tout le Togo.',
  url: URL,
  telephone: '+' + SITE.whatsapp,
  image: URL + 'img/partage-miabe-batik.jpg',
  logo: URL + 'img/logo-miabe-complet.png',
  priceRange: Math.min(...prixListe).toLocaleString('fr-FR').replace(/\s/g, ' ') + ' – ' + Math.max(...prixListe).toLocaleString('fr-FR').replace(/\s/g, ' ') + ' F CFA',
  currenciesAccepted: 'XOF',
  paymentAccepted: 'Flooz, Mixx by Yas, paiement à la livraison',
  address: { '@type': 'PostalAddress', streetAddress: 'Quartier Amadahomé', addressLocality: 'Lomé', addressCountry: 'TG' },
  areaServed: [{ '@type': 'City', name: 'Lomé' }, { '@type': 'Country', name: 'Togo' }],
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
  founder: { '@type': 'Person', name: 'Reine' },
  contactPoint: { '@type': 'ContactPoint', telephone: '+' + SITE.whatsapp, contactType: 'customer service', availableLanguage: 'fr', url: 'https://wa.me/' + SITE.whatsapp },
  sameAs: [SITE.tiktok, SITE.instagram].filter(Boolean),
  knowsAbout: ['Batik', 'Teinture à la cire', 'Mode africaine', 'Couture sur mesure']
};
const produits = PRODUITS.filter((p) => montant(p.prix)).map((p) => {
  const o = {
    '@type': 'Product',
    '@id': URL + '#' + p.id,
    name: p.nom + (p.type && !p.nom.toLowerCase().startsWith(p.type.toLowerCase()) ? ' (' + p.type.toLowerCase() + ' en batik)' : ' en batik'),
    description: p.texte,
    category: p.type,
    brand: { '@type': 'Brand', name: SITE.nom },
    material: 'Tissu batik teint à la main',
    offers: { '@type': 'Offer', price: String(montant(p.prix)), priceCurrency: 'XOF', url: URL + '#creations', seller: { '@id': URL + '#boutique' } }
  };
  const photos = photosDe(p).map((f) => URL + f);
  if (photos.length) o.image = photos;
  if (p.couleurs) { const c = p.couleurs.filter((x) => !/^autre/i.test(x)); if (c.length) o.color = c.join(', '); }
  return o;
});
const graphe = {
  '@context': 'https://schema.org',
  '@graph': [
    boutique,
    { '@type': 'WebSite', '@id': URL + '#site', name: SITE.nom, url: URL, inLanguage: 'fr', publisher: { '@id': URL + '#boutique' } },
    { '@type': 'ItemList', name: 'Créations Miabé Batik', itemListElement: produits.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: p })) },
    { '@type': 'FAQPage', mainEntity: faqFixe.map((e) => ({ '@type': 'Question', name: e.q, acceptedAnswer: { '@type': 'Answer', text: e.r } })) }
  ]
};
const jsonld = '<script type="application/ld+json">\n' + JSON.stringify(graphe) + '\n</script>';

/* ---------- Version texte (sans JavaScript) ---------- */
const htmlProduits = PRODUITS.map((p) => {
  const img = photoDe(p);
  return '<article class="produit"><div class="produit-visuel">' +
    (img ? '<img src="' + esc(img) + '"' + (existe(img.replace(/\.webp$/, '-720.webp')) ? ' srcset="' + esc(img.replace(/\.webp$/, '-720.webp')) + ' 720w, ' + esc(img) + ' 1000w" sizes="(min-width: 700px) 360px, calc(100vw - 40px)"' : '') + ' alt="' + esc(p.nom + (p.type ? ', ' + p.type.toLowerCase() : '') + ' en batik Miabé') + '" loading="lazy" width="1080" height="1350">' : '') +
    '</div><div class="produit-corps"><h3>' + esc(p.nom) + '</h3><p>' + esc(p.texte) + '</p><p class="produit-prix">' + esc(/\d/.test(p.prix) && !/CFA/.test(p.prix) ? p.prix + ' CFA' : p.prix) + '</p></div></article>';
}).join('\n');
const themes = [...new Set(faqFixe.map((e) => e.theme))];
const htmlFaq = themes.map((t) => '<div class="faq-theme"><h3>' + esc(t) + '</h3>' + faqFixe.filter((e) => e.theme === t).map((e) => '<details' + (e.ouvert ? ' open' : '') + '><summary>' + esc(e.q) + '</summary><p>' + esc(e.r) + '</p></details>').join('') + '</div>').join('\n');
const htmlEtapes = ETAPES.map((e) => '<li><strong>' + esc(e.titre) + '</strong> ' + esc(e.texte) + '</li>').join('');

const remplacer = (texte, cle, contenu) => {
  const re = new RegExp('(<!-- seo:' + cle + ' -->)[\\s\\S]*?(<!-- /seo:' + cle + ' -->)');
  if (!re.test(texte)) throw new Error('Repère seo:' + cle + ' introuvable dans index.html');
  return texte.replace(re, '$1\n' + contenu + '\n$2');
};
let index = lire('index.html');
index = remplacer(index, 'jsonld', jsonld);
index = remplacer(index, 'produits', htmlProduits);
index = remplacer(index, 'faq', htmlFaq);
index = remplacer(index, 'etapes', htmlEtapes);
ecrire('index.html', index);

/* ---------- llms.txt ---------- */
const llms = [
  '# ' + SITE.nom,
  '',
  '> ' + SITE.nom + ' crée et réalise à Lomé (Togo) des tissus batik teints à la main et des tenues faites main : robes, ensembles, tissu au mètre, tenues de groupe et sur mesure. Slogan : « ' + SITE.slogan + ' » Les commandes se font sur WhatsApp.',
  '',
  '## Infos pratiques',
  '',
  '- Adresse : quartier Amadahomé, Lomé, Togo',
  '- Ouvert du lundi au samedi (fermé le dimanche)',
  '- WhatsApp (commandes) : ' + SITE.whatsappAffiche + ' (https://wa.me/' + SITE.whatsapp + ')',
  '- Livraison rapide partout à Lomé et dans tout le Togo ; frais précisés sur WhatsApp selon le quartier ou la ville',
  '- Paiement : Flooz, Mixx by Yas ou à la livraison, après confirmation de la commande. Rien n’est payé sur le site.',
  '- Fondatrice : Reine',
  '- Réseaux : TikTok ' + SITE.tiktok + ' ; Instagram ' + SITE.instagram,
  '',
  '## Modèles et prix (F CFA, XOF)',
  '',
  ...PRODUITS.map((p) => '- ' + p.nom + ' (' + p.type.toLowerCase() + ') : ' + (/\d/.test(p.prix) && !/CFA/.test(p.prix) ? p.prix + ' CFA' : p.prix) + '. ' + p.texte),
  '',
  '## Questions fréquentes',
  '',
  ...faqFixe.map((e) => '- ' + e.q + ' ' + e.r),
  '',
  '## Pages',
  '',
  '- [Accueil et catalogue](' + URL + ')',
  '- [Mentions légales, confidentialité et conditions de vente](' + URL + 'mentions-legales.html)',
  ''
].join('\n');
ecrire('llms.txt', llms);

/* ---------- sitemap.xml ---------- */
const images = PRODUITS.flatMap((p) => photosDe(p).map((f) => ({ f, titre: p.nom })));
images.unshift({ f: 'img/photos/visage-miabe-batik.webp', titre: 'Reine, fondatrice de Miabé Batik' });
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  '  <url>\n    <loc>' + URL + '</loc>\n    <lastmod>' + JOUR + '</lastmod>\n' +
  images.filter((i) => existe(i.f)).map((i) => '    <image:image><image:loc>' + URL + esc(i.f) + '</image:loc></image:image>').join('\n') + '\n  </url>\n' +
  '  <url>\n    <loc>' + URL + 'mentions-legales.html</loc>\n    <lastmod>' + JOUR + '</lastmod>\n  </url>\n' +
  '</urlset>\n';
ecrire('sitemap.xml', sitemap);

console.log('SEO à jour : ' + produits.length + ' produits avec prix, ' + faqFixe.length + ' questions, ' + images.length + ' photos dans le sitemap.');
