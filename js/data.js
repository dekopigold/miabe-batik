/* =============================================================
   Miabé Batik : tout le contenu modifiable du site est ici.
   Changer un prix, un modèle ou une réponse : modifier ce fichier seulement.
   Ne rien afficher qui n'a pas été confirmé par la cliente (délais, paiement, avis).
   ============================================================= */

var SITE = {
  nom: 'Miabé Batik',
  slogan: 'Le batik qui nous ressemble.',
  sousTitre: 'Mode & batik · Lomé',
  ville: 'Lomé, Togo',
  adresse: 'Amadahomé, Lomé',
  whatsapp: '22897299085',              // format international sans + ni espaces
  whatsappAffiche: '+228 97 29 90 85',
  horaires: 'Du lundi au samedi · fermé le dimanche',
  email: '',                             // à confirmer ; vide = ligne cachée
  tiktok: 'https://www.tiktok.com/@miabebatik',
  instagram: 'https://www.instagram.com/miabebatik',
  messageDefaut: 'Bonjour Miabé Batik ! J’ai vu votre site et je voudrais commander une tenue en batik.',
  avertissement: '',                     // phrase propre au secteur, vide = rien
  url: 'https://dekopigold.github.io/miabe-batik/'
};

/* Les modèles.
   id : sert aux noms des photos. Pour ajouter les vraies photos, il suffit de déposer dans img/produits/ :
     <id>-face.webp (photo principale, portée, de face, format portrait 4:5, ~1080 × 1350 px, < 200 Ko)
     <id>-dos.webp et <id>-detail.webp (dos ou profil, gros plan du motif) : vignettes cliquables sous la photo.
     Pour chaque photo, une miniature <id>-<vue>-mini.webp (180 px de large) accélère les vignettes (facultatif).
   hd : true si les photos existent aussi en <id>-<vue>-720.webp (version légère pour les petits écrans ; la grande fait 1000 px).
   vues : liste des photos à chercher (par défaut face, dos, detail). vueCouleur : photo affichée quand on choisit une couleur.
   Le site les affiche tout seul dès qu'elles existent ; sans photo, la carte garde son motif batik.
   image : photo de secours si <id>-face.webp n'existe pas (vide = motif).
   categorie : robes, tenues, tissus ou sur-mesure (filtres en haut du catalogue).
   Tailles provisoires (TAILLES plus bas) sauf pour la LALI : XS à 3XL, d'après les stories de Miabé.
   etiquette : ex. 'Best-seller' ou 'Nouveau', seulement si c'est vrai ; vide = type affiché.
   couleurs / tailles : listes propres au modèle (sinon COULEURS et TAILLES plus bas). panier: false = bouton devis.
   instagram : lien du post Instagram du modèle (sinon le profil). */
var PRODUITS = [
  { id: 'kalea', hd: true, nom: 'KALEA', type: 'Ensemble', categorie: 'tenues', etiquette: 'Coup de cœur', texte: 'L’ensemble complet : un haut boutonné et son pantalon large, teints à la main dans le même batik. La tenue qui fait son effet du brunch à la cérémonie.', prix: '15 000 F', image: '', motif: 'm2',
    couleurs: ['Rose et vert', 'Jaune et blanc', 'Moutarde', 'Autre (préciser)'], vues: ['face', 'detail', 'coloris'], vueCouleur: { 'Rose et vert': 'face', 'Jaune et blanc': 'coloris', 'Moutarde': 'coloris' } },
  { id: 'nadi', nom: 'NADI', type: 'Ensemble', categorie: 'tenues', texte: 'Un ensemble en batik bleu et blanc, aux manches amples et à l’encolure dégagée : une tenue complète pour briller, en soirée comme en défilé.', prix: '17 000 F', image: '', motif: 'm3',
    couleurs: ['Bleu et blanc', 'Autre (préciser)'], vues: ['face'] },
  { id: 'mara', hd: true, nom: 'MARA', type: 'Ensemble', categorie: 'tenues', texte: 'L’ensemble complet : un haut à fines bretelles et une longue jupe froncée en batik. Une tenue qui danse avec vous, du dîner entre amies aux soirées de fête.', prix: '12 000 F', image: '', motif: 'm1',
    couleurs: ['Ocre', 'Violet', 'Bleu indigo', 'Marron', 'Autre (préciser)'], vues: ['face', 'ocre', 'duo', 'nuit'], vueCouleur: { 'Ocre': 'ocre', 'Violet': 'duo', 'Bleu indigo': 'face', 'Marron': 'face' } },
  { id: 'sika', hd: true, nom: 'SIKA', type: 'Ensemble', categorie: 'tenues', texte: 'Une tenue complète en batik aux motifs en spirales, teinte à la main : l’ensemble SIKA a l’élégance tranquille des femmes qui savent ce qu’elles veulent, au bureau comme en sortie.', prix: '12 000 F', image: '', motif: 'm4',
    couleurs: ['Noir et lilas', 'Vert et bordeaux', 'Rouge brique', 'Autre (préciser)'], vues: ['face', 'sac', 'vert-bordeaux', 'rouge-brique'], vueCouleur: { 'Noir et lilas': 'face', 'Vert et bordeaux': 'vert-bordeaux', 'Rouge brique': 'rouge-brique' } },
  { id: 'robe-lali', hd: true, nom: 'Robe LALI', type: 'Robe', categorie: 'robes', texte: 'Fluide et légère, la LALI vous suit du bureau à la sortie du soir. Son batik teint à la main la rend unique : aucune autre ne sera tout à fait pareille.', prix: '8 000 F', image: '', motif: 'm1', etiquette: '',
    tailles: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'], couleurs: ['Blanc rayé vert', 'Jaune', 'Blanc rayé rouge', 'Autre (préciser)'],
    vues: ['face', 'profil', 'dos'], vueCouleur: { 'Blanc rayé vert': 'face', 'Jaune': 'profil', 'Blanc rayé rouge': 'dos' } },
  { id: 'robe-nona', nom: 'Robe NONA', type: 'Robe', categorie: 'robes', texte: 'Une coupe simple qui laisse toute la place au motif. La robe qu’on enfile le matin et qu’on vous complimente toute la journée.', prix: '8 000 F', image: '', motif: 'm4', etiquette: '' },
  { id: 'carovi', hd: true, nom: 'CAROVI', type: 'Tenue', categorie: 'tenues', texte: 'Pour les jours où vous voulez qu’on vous remarque. Une tenue affirmée, taillée dans notre batik, pour les fêtes, les sorties et les grandes occasions.', prix: '12 000 F', image: '', motif: 'm2', etiquette: '', vues: ['face'] },
  { id: 'senam', hd: true, nom: 'SENAM', type: 'Tenue', categorie: 'tenues', texte: 'Motifs teints à la main et coupe soignée : SENAM est pensée pour les cérémonies, les mariages et les dimanches en famille.', prix: '12 000 F', image: '', motif: 'm3', etiquette: '',
    couleurs: ['Rose et brun', 'Jaune et ocre', 'Autre (préciser)'], vues: ['face', 'jaune', 'jaune-detail'], vueCouleur: { 'Rose et brun': 'face', 'Jaune et ocre': 'jaune' } },
  { id: 'tissu-batik', nom: 'Tissu batik au mètre', type: 'Tissu', categorie: 'tissus', texte: 'Le batik de notre atelier, pour faire coudre la tenue de vos rêves chez votre couturière. Chaque mètre est teint à la main à Lomé.', prix: 'À partir de 4 500 F CFA le mètre', image: 'img/produits/tissus-batik.webp', motif: '', tailles: ['1 mètre', '2 mètres', '3 mètres', 'Autre longueur (préciser)'] },
  { id: 'tenues-groupe', nom: 'Tenues de groupe', type: 'Famille et groupes', categorie: 'sur-mesure', texte: 'Mariage, anniversaire, famille, association, équipe : on crée vos tenues assorties dans les couleurs de votre choix. Envoyez-nous le nombre de personnes et la date, on vous répond avec un devis.', prix: 'Sur devis', image: 'img/produits/tenues-groupe-chemise.webp', motif: '', panier: false, message: 'Bonjour Miabé Batik ! J’ai vu les tenues de groupe sur votre site. Nous serons [nombre] personnes, pour le [date]. Couleurs souhaitées : ' },
  { id: 'votre-idee', nom: 'Votre modèle, notre batik', type: 'Sur mesure', categorie: 'sur-mesure', texte: 'Un modèle vu ailleurs, une coupe dont vous rêvez ? Envoyez-nous la photo : on vous dit si on peut le réaliser dans notre batik, avec le prix et le délai.', prix: 'Sur devis', image: 'img/produits/votre-idee-batik.webp', motif: 'm2', panier: false, bouton: 'Envoyer ma photo', message: 'Bonjour Miabé Batik ! J’ai vu votre site. Voici la photo du modèle que je voudrais faire réaliser dans votre batik : ' }
];

/* Filtres du catalogue (l'ordre compte). */
var CATEGORIES = [
  { id: 'tout', nom: 'Tout' }, { id: 'robes', nom: 'Robes' }, { id: 'tenues', nom: 'Tenues' }, { id: 'tissus', nom: 'Tissus' }, { id: 'sur-mesure', nom: 'Sur mesure' }
];

/* Avis clientes : la bande « Elles portent Miabé » reste cachée tant que la liste est vide.
   N'ajouter que de vrais avis, avec l'accord écrit de la cliente. photo : img/avis/<fichier>.webp (facultatif).
   Exemple : { texte: 'Je l’ai portée au bureau, on m’a demandé où je l’avais achetée.', prenom: 'Afi', lieu: 'Agoè', modele: 'Robe LALI', photo: '' } */
var AVIS = [];

/* Photos de l'atelier : déposez ces fichiers dans img/photos/ et le site les prend tout seul.
   savoirFaire remplace la photo de la section Savoir-faire ; haut remplace le fond du haut de page sur ordinateur. */
var PHOTOS_ATELIER = {
  savoirFaire: '',   // la section montre le portrait du visage de la marque ; mettre 'img/photos/atelier-cire.webp' pour une photo d'atelier à la place
  haut: 'img/photos/atelier-haut.webp'
};

/* Offre des fêtes (bande rouge sous le bandeau) et remise du panier.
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
  /* Bande rouge sous le haut de page, cachée toute seule après la date de fin. */
  bande: {
    texte: 'Offre des fêtes : réduction dès {min} articles, jusqu’au {fin_court}.',   // si un taux est fixé, écrire par exemple « -10 % dès {min} articles »
    bouton: 'J’en profite',
    message: 'Bonjour Miabé Batik ! J’ai vu l’offre des fêtes sur votre site ({remise_court} dès {min} articles). Je voudrais commander : '
  }
};

/* Bandeau défilant sous le haut de page. lien : 'wa' = ouvre WhatsApp ; vide = simple texte. promo: true = caché après la fin de l'offre des fêtes.
   icone : camion, wa, pinceau, groupe, repere, etiquette, cadeau (dessins dans js/main.js, ICONES). */
var BANDEAU = [
  { texte: 'Livraison rapide partout à Lomé et au Togo', lien: 'wa', icone: 'camion' },
  { texte: 'Paiement Flooz, Mixx by Yas ou à la livraison', lien: '', icone: 'etiquette' },
  { texte: 'Commandez sur WhatsApp', lien: 'wa', icone: 'wa' },
  { texte: 'Tissus batik faits main', lien: '', icone: 'pinceau' },
  { texte: 'Commandes spéciales et tenues de groupe', lien: 'wa', icone: 'groupe' },
  { texte: 'Basée à Lomé', lien: '', icone: 'repere' },
  { texte: 'Prix et délais confirmés sur WhatsApp', lien: 'wa', icone: 'etiquette' },
  { texte: 'Offre des fêtes jusqu’au 15 janvier', lien: 'wa', promo: true, icone: 'cadeau' }
];

/* Panier : tailles et couleurs proposées sur chaque carte (à confirmer avec la cliente).
   Pour un modèle précis, ajouter dans PRODUITS : tailles: [...] ou couleurs: [...] ; tailles: [] = pas de choix de taille. */
var TAILLES = ['S', 'M', 'L', 'XL', 'XXL', 'Sur mesure'];
var COULEURS = ['Bleu indigo', 'Marron', 'Ocre', 'Vert', 'Rouge', 'Autre (préciser)'];

/* Textes du panier, des messages WhatsApp et du guide des tailles.
   Garder les mots entre accolades : le site les remplace ({modele}, {taille}, {couleur}, {prix}, {prenom}, {lieu}, {numero}, {articles}, {total}). */
var TEXTES = {
  panierVide: 'Votre panier est encore vide. Choisissez une tenue ou un tissu qui vous plaît, puis touchez « Ajouter au panier ».',
  erreurVide: 'Votre panier est vide. Ajoutez d’abord une tenue ou un tissu.',
  erreurNumero: 'Il manque votre numéro WhatsApp. Nous en avons besoin pour vous répondre.',
  erreurNumeroCourt: 'Ce numéro semble incomplet. Vérifiez-le, avec l’indicatif si vous êtes hors du Togo.',
  surMesure: 'Pour le sur mesure, nous vous demandons vos mesures sur WhatsApp. Le prix et le délai vous sont confirmés avant de commencer.',
  ajoute: 'Ajouté au panier',
  ajouteLong: '{modele} : ajouté à votre panier.',
  waUn: 'Bonjour Miabé Batik ! Je voudrais commander :\n\n{modele}\n{taille}\n{couleur}\nPrix : {prix}\n\nPrénom : {prenom}\nLivraison à : {lieu}\nNuméro WhatsApp : {numero}\n\nMerci de me confirmer la disponibilité, le délai et les frais de livraison.',
  waPlusieurs: 'Bonjour Miabé Batik ! Je voudrais commander :\n\n{articles}\n\nTotal : {total}\n\nPrénom : {prenom}\nLivraison à : {lieu}\nNuméro WhatsApp : {numero}\n\nMerci de me confirmer la disponibilité, le délai et les frais de livraison.',
  waSurMesure: 'Je vous envoie mes mesures à la suite. Merci de me confirmer aussi le prix du sur mesure.'
};

/* Guide des tailles : mesures du corps en cm. Repères courants, À FAIRE VALIDER PAR REINE avant la mise en ligne. */
var GUIDE_TAILLES = [
  { taille: 'XS', poitrine: '80 à 83', hanches: '86 à 89' },
  { taille: 'S', poitrine: '84 à 88', hanches: '90 à 94' },
  { taille: 'M', poitrine: '89 à 93', hanches: '95 à 99' },
  { taille: 'L', poitrine: '94 à 99', hanches: '100 à 105' },
  { taille: 'XL', poitrine: '100 à 106', hanches: '106 à 112' },
  { taille: 'XXL', poitrine: '107 à 114', hanches: '113 à 120' }
];

/* Livraison : trois cas */
var LIVRAISON = [
  { titre: 'À Lomé', texte: 'Nous livrons rapidement dans tous les quartiers. Les frais dépendent de votre quartier.' },
  { titre: 'À l’intérieur du Togo', texte: 'Nous livrons aussi dans tout le pays. Donnez-nous votre ville : nous vous indiquons les frais et le délai.' },
  { titre: 'À l’étranger', texte: 'Écrivez-nous votre ville et votre pays. Nous regardons ensemble la solution, les frais et le délai avant tout paiement.' }
];

/* Comment commander : 3 étapes */
var ETAPES = [
  { titre: 'Choisissez', texte: 'Un modèle du site, un tissu, ou une idée en photo.' },
  { titre: 'Écrivez-nous', texte: 'Un message WhatsApp avec le modèle, la couleur et votre taille.' },
  { titre: 'C’est parti', texte: 'On vous confirme le prix et la date par écrit, puis on prépare votre tenue à la main.' }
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
  { titre: 'En cadeau', texte: 'Un tissu ou une tenue faite main, un cadeau qu’on garde longtemps.' },
  { titre: 'Pour la diaspora', texte: 'Loin du pays, portez un batik de Lomé. Écrivez-nous : on regarde ensemble comment vous le faire parvenir.' }
];

/* Questions fréquentes, par thème. ouvert: true = réponse dépliée au chargement. promo: true = cachée après l'offre des fêtes.
   Ne rien promettre ici (délai, paiement, livraison hors Lomé) sans l'accord de la cliente. */
var FAQ = [
  { theme: 'Commander', q: 'Comment je commande ?', r: 'Choisissez votre modèle, sa couleur et votre taille, puis « Ajouter au panier » ou « Commander sur WhatsApp » : WhatsApp s’ouvre avec votre message déjà écrit. Envoyez-le, et nous vous répondons du lundi au samedi.', ouvert: true },
  { theme: 'Commander', q: 'Je peux commander un modèle que je ne vois pas sur le site ?', r: 'Oui. Envoyez-nous sur WhatsApp une photo du modèle qui vous plaît. Nous vous disons si nous pouvons le réaliser dans notre batik, avec le prix et le délai.' },
  { theme: 'Commander', q: 'Est-ce que chaque pièce est unique ?', r: 'Le batik est teint à la main : d’une pièce à l’autre, le motif et la nuance varient légèrement. C’est la marque du fait main, pas un défaut. Pour voir la pièce exacte avant de commander, demandez-nous une photo sur WhatsApp.' },
  { theme: 'Tailles et sur mesure', q: 'Comment choisir ma taille ?', r: 'Les tailles proposées sont indiquées sur chaque modèle (la Robe LALI va du XS au 3XL). Touchez « Guide des tailles » pour comparer avec vos mesures. Le sur mesure est aussi possible. Si vous hésitez entre deux tailles, envoyez-nous vos mesures sur WhatsApp : nous vous conseillons.', ouvert: true },
  { theme: 'Tailles et sur mesure', q: 'Faites-vous du sur mesure ?', r: 'Oui. Envoyez-nous votre tour de poitrine, de taille, de hanches et la longueur souhaitée. Pas de mètre ruban ? Envoyez la photo d’une robe qui vous va bien, posée à plat avec une règle à côté. Le prix et le délai vous sont précisés sur WhatsApp.' },
  { theme: 'Tailles et sur mesure', q: 'Et si la tenue ne me va pas ?', r: 'Écrivez-nous simplement sur WhatsApp avec une photo : nous regardons ensemble la meilleure solution.' },
  { theme: 'Prix et paiement', q: 'Quels sont vos prix ?', r: 'Ensemble KALEA : 15 000 F CFA. Ensemble NADI : 17 000 F CFA. Robes LALI et NONA : 8 000 F CFA. Ensembles MARA et SIKA, CAROVI et SENAM : 12 000 F CFA. Tissu batik : à partir de 4 500 F CFA le mètre. Tenues de groupe et modèles sur mesure : sur devis.', ouvert: true },
  { theme: 'Prix et paiement', q: 'Comment je paie ?', r: 'Par Flooz, par Mixx by Yas ou à la livraison, une fois votre commande confirmée sur WhatsApp. Rien n’est payé sur le site.', ouvert: true },
  { theme: 'Prix et paiement', q: 'Y a-t-il une offre pour plusieurs articles ?', r: 'Jusqu’au {fin}, profitez de {remise} dès {min} articles commandés. Pratique pour habiller toute la famille pour les fêtes.', promo: true },
  { theme: 'Délais et livraison', q: 'En combien de temps ma tenue est prête ?', r: 'Le délai dépend du modèle et de la quantité. La date exacte vous est confirmée par écrit sur WhatsApp au moment de la commande.' },
  { theme: 'Délais et livraison', q: 'Livrez-vous à Lomé ?', r: 'Oui, nous livrons rapidement partout à Lomé. Les frais selon votre quartier vous sont précisés sur WhatsApp.' },
  { theme: 'Délais et livraison', q: 'Livrez-vous à l’intérieur du Togo ?', r: 'Oui, nous livrons aussi dans tout le pays. Indiquez-nous votre ville sur WhatsApp : nous vous donnons les frais et le délai avant l’envoi.' },
  { theme: 'Délais et livraison', q: 'J’habite à l’étranger. Comment faire ?', r: 'Écrivez-nous sur WhatsApp en indiquant votre pays : nous vous disons comment vous faire parvenir votre tenue, avec les frais et le délai, avant tout paiement.' },
  { theme: 'Le batik', q: 'C’est quoi exactement le batik ?', r: 'Une technique de teinture à la main : de la cire chaude protège certaines parties du tissu pendant le bain de couleur, et c’est ce qui dessine le motif. Chez Miabé Batik, nous créons nos tissus nous-mêmes, à Lomé.' },
  { theme: 'Le batik', q: 'Quelle est la différence avec le wax ?', r: 'Le wax est le plus souvent imprimé à la machine, en grande série. Notre batik est teint pièce par pièce, à la main : il n’existe pas deux tissus identiques.' },
  { theme: 'Le batik', q: 'Où êtes-vous ?', r: 'À Lomé, dans le quartier Amadahomé. Nous sommes disponibles du lundi au samedi : écrivez-nous sur WhatsApp avant de passer.' }
];
