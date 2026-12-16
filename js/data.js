/* =============================================================
   Miabé Batik : tout le contenu modifiable du site est ici.
   Changer un prix, un modèle ou une réponse : modifier ce fichier seulement.
   « à confirmer » = information pas encore donnée par la cliente.
   ============================================================= */

var SITE = {
  nom: 'Miabé Batik',
  slogan: 'Le batik qui nous ressemble.',
  sousTitre: 'Mode & batik · Lomé',
  ville: 'Lomé, Togo',
  adresse: 'Amadahomé, Lomé',
  whatsapp: '22897299085',              // format international sans + ni espaces
  whatsappAffiche: '+228 97 29 90 85',
  horaires: 'Du lundi au samedi (heures à confirmer) · fermé le dimanche',
  email: '',                             // à confirmer ; vide = ligne cachée
  tiktok: 'https://www.tiktok.com/@miabebatik',
  instagram: 'https://www.instagram.com/miabebatik',
  messageDefaut: 'Bonjour Miabé Batik, j’ai vu votre site et je voudrais commander une tenue en batik.',
  avertissement: '',                     // phrase propre au secteur, vide = rien
  url: 'https://dekopigold.github.io/miabe-batik/'
};

/* Les modèles. image : chemin d'une photo (img/produits/…) ; vide = motif batik en attendant la photo.
   prix : texte affiché, par exemple '15 000 F'. */
var PRODUITS = [
  { nom: 'Robe LALI', type: 'Robe', texte: 'Une robe fluide en batik fait main, facile à porter du bureau à la sortie.', prix: '8 000 F', image: '', motif: 'm1' },
  { nom: 'CAROVI', type: 'Tenue', texte: 'Une tenue au caractère affirmé, pour les jours où vous voulez qu’on vous remarque.', prix: '12 000 F', image: '', motif: 'm2' },
  { nom: 'SENAM', type: 'Tenue', texte: 'Des motifs teints à la main, une coupe pensée pour les cérémonies et les beaux moments.', prix: '12 000 F', image: '', motif: 'm3' },
  { nom: 'Robe NONA', type: 'Robe', texte: 'Une robe simple et élégante, qui laisse parler le tissu.', prix: '8 000 F', image: '', motif: 'm4' },
  { nom: 'Tissu batik', type: 'Tissu', texte: 'Nos tissus batik créés à l’atelier, pour faire coudre la tenue de votre choix.', prix: 'Prix au mètre sur demande', image: 'img/produits/tissus-batik.webp', motif: '', tailles: ['1 mètre', '2 mètres', '3 mètres', 'Autre longueur (préciser)'] },
  { nom: 'Commande spéciale', type: 'Sur demande', texte: 'Une couleur, un motif ou une tenue de groupe (mariage, famille, équipe) : parlons-en.', prix: 'Devis sur WhatsApp', image: 'img/produits/chemise-batik.webp', motif: '', panier: false }
];

/* Annonce des fêtes (carrousel sous le bandeau) et remise du panier.
   actif : false pour tout retirer. fin : dernier jour de l'offre (AAAA-MM-JJ) ; après cette date, l'annonce et la remise disparaissent seules.
   minArticles : nombre d'articles à partir duquel la remise s'applique.
   taux : pourcentage de remise (ex. 10). Laisser 0 tant que la cliente ne l'a pas fixé : le site dit alors « réduction spéciale » et la remise est donnée sur WhatsApp.
   image : illustration facultative à droite de l'annonce (gyrophare dessiné pour le site, libre de droits).
   Dans les textes, {min} = minArticles, {fin} = date de fin, {remise} = « une remise de 10 % » ou « une réduction spéciale », {remise_court} = « -10 % » ou « Réduction spéciale ». */
var PROMO = {
  actif: true,
  fin: '2027-01-15',
  minArticles: 4,
  taux: 0,
  diapos: [
    { surtitre: 'Offre des fêtes', titre: '{remise_court} dès {min} articles commandés', texte: 'Pour Noël et le Nouvel An, commandez {min} articles ou plus et profitez de {remise}. Offre valable jusqu’au {fin}.', bouton: 'Profiter de l’offre', lien: 'wa', image: 'img/promo/gyrophare.svg', message: 'Bonjour Miabé Batik, je voudrais profiter de l’offre des fêtes pour une commande de {min} articles ou plus.' },
    { surtitre: 'Idée cadeau', titre: 'Offrez du batik fait main', texte: 'Une robe ou un tissu batik créé à Lomé : un cadeau qui a du sens pour celles et ceux que vous aimez.', bouton: 'Voir les créations', lien: '#creations' },
    { surtitre: 'Famille et amis', titre: 'Habillez toute la tribu pour les fêtes', texte: 'Tenues assorties pour la famille, le réveillon ou une sortie entre amis : plus vous êtes nombreux, plus l’offre devient intéressante.', bouton: 'Demander un devis', lien: 'wa', message: 'Bonjour Miabé Batik, je voudrais des tenues assorties pour les fêtes (famille ou groupe).' }
  ]
};

/* Bandeau défilant sous le haut de page. lien : 'wa' = ouvre WhatsApp ; vide = simple texte. */
var BANDEAU = [
  { texte: 'Livraison possible', lien: 'wa' },
  { texte: 'Commandez sur WhatsApp', lien: 'wa' },
  { texte: 'Tissus batik faits main', lien: '' },
  { texte: 'Commandes spéciales et tenues de groupe', lien: 'wa' },
  { texte: 'Basée à Lomé', lien: '' },
  { texte: 'Prix et délais donnés sur WhatsApp', lien: 'wa' }
];

/* Panier : tailles et couleurs proposées sur chaque carte (à confirmer avec la cliente).
   Pour un modèle précis, ajouter dans PRODUITS : tailles: [...] ou couleurs: [...] ; tailles: [] = pas de choix de taille. */
var TAILLES = ['S', 'M', 'L', 'XL', 'XXL', 'Sur mesure'];
var COULEURS = ['Bleu indigo', 'Marron', 'Ocre', 'Vert', 'Rouge', 'Autre (préciser)'];

/* Comment commander : 3 étapes */
var ETAPES = [
  { titre: 'Choisissez', texte: 'Un modèle du site, un tissu, ou une idée en photo.' },
  { titre: 'Écrivez-nous', texte: 'Un message WhatsApp avec le modèle, la couleur et votre taille.' },
  { titre: 'C’est parti', texte: 'On vous confirme le prix et le délai, puis on prépare votre tenue.' }
];

/* Savoir-faire : les étapes du batik */
var SAVOIR_FAIRE = [
  { titre: 'Le motif', texte: 'Tout commence par un dessin ou un tampon, choisi pour la pièce.' },
  { titre: 'La cire', texte: 'La cire chaude est posée sur le tissu : là où elle se trouve, la teinture ne passera pas.' },
  { titre: 'La teinture', texte: 'Le tissu passe au bain de couleur, parfois plusieurs fois. Chaque pièce sort un peu unique.' },
  { titre: 'La couture', texte: 'Une fois la cire retirée, le tissu devient une tenue prête à porter.' }
];

/* Occasions */
var OCCASIONS = [
  { titre: 'Au travail', texte: 'Une tenue soignée qui change du tailleur, sans perdre en sérieux.' },
  { titre: 'Les beaux moments', texte: 'Cérémonies, fêtes, dimanches en famille : le batik se remarque.' },
  { titre: 'En cadeau', texte: 'Un tissu ou une tenue faite main, un cadeau qu’on garde longtemps.' }
];

/* Questions fréquentes. « à confirmer » tant que la cliente n'a pas répondu. */
var FAQ = [
  { q: 'Comment passer commande ?', r: 'Appuyez sur un bouton « Commander » : WhatsApp s’ouvre avec un message déjà écrit. Ajoutez votre taille et la couleur souhaitée, et envoyez.' },
  { q: 'Quels sont les prix ?', r: 'Robes LALI et NONA : 8 000 F CFA. CAROVI et SENAM : 12 000 F CFA. Pour les autres modèles et les tissus, le prix vous est donné sur WhatsApp.' },
  { q: 'Faites-vous du sur-mesure ?', r: 'Envoyez vos mesures ou votre idée sur WhatsApp, nous vous dirons ce qui est possible (à confirmer).' },
  { q: 'Quel est le délai ?', r: 'Le délai dépend du modèle et du nombre de pièces ; il vous est annoncé au moment de la commande (délais habituels à confirmer).' },
  { q: 'Livrez-vous ?', r: 'Livraison à Lomé et envoi hors de Lomé : conditions et frais à confirmer.' },
  { q: 'Comment payer ?', r: 'Moyens de paiement acceptés (espèces, Flooz, T-Money…) : à confirmer.' }
];
