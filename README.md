# Miabé Batik : site vitrine

Site vitrine de **Miabé Batik**, création et réalisation de tissus et tenues batik faits main à Lomé (Togo).
Réseaux : [TikTok @miabebatik](https://www.tiktok.com/@miabebatik) · [Instagram @miabebatik](https://www.instagram.com/miabebatik)

**En ligne : [dekopigold.github.io/miabe-batik](https://dekopigold.github.io/miabe-batik/)**

## Ce que fait le site

- Présente la marque (« Le batik qui nous ressemble. »), ses modèles (Robe LALI, CAROVI, SENAM, Robe NONA), ses tissus et les commandes spéciales.
- Panier dans la barre de menu : sur chaque carte, on choisit la taille (ou la longueur pour le tissu) et la couleur, puis « Ajouter au panier ». Le panier (quantités, total en F CFA, nom et quartier facultatifs) envoie le récapitulatif de la commande sur WhatsApp (+228 97 29 90 85). Rien n'est payé en ligne. Le panier est gardé dans le navigateur du client.
- Formulaire de contact (nom, téléphone, sujet, message) qui ouvre WhatsApp avec le message rédigé.
- Bande rouge de l’offre des fêtes sous le bandeau (textes dans `PROMO.bande`), jusqu'au 15 janvier 2027 : réglages dans `PROMO` de `js/data.js` (`actif`, `fin`, `minArticles`, `taux`). Dès que `taux` est rempli, le panier calcule la remise ; l'annonce et la remise disparaissent seules après la date de fin.
- Chaque carte garde aussi un lien « commander directement sur WhatsApp » avec un message déjà écrit qui cite le modèle et son prix.
- « Votre tenue en 3 étapes », savoir-faire du batik, occasions, réseaux, questions fréquentes, appel final et coordonnées.
- Couleurs de la marque : beige, café, marron, avec une touche de bleu indigo (couleur traditionnelle du batik) pour les accents : petits titres, numéros d'étapes, pictos, menu actif. Logo : monogramme repris de la photo de profil TikTok.

## Pour… / Modifier

| Pour… | Modifier |
|---|---|
| Un prix, un modèle, une photo de modèle | `js/data.js`, tableau `PRODUITS` (champ `prix`, `image`) |
| Le numéro WhatsApp, l'adresse, les horaires, l'e-mail | `js/data.js`, objet `SITE` |
| Les tailles et couleurs proposées au panier | `js/data.js`, `TAILLES` et `COULEURS` (ou `tailles` / `couleurs` sur un modèle) |
| Les messages du bandeau défilant (sous le haut de page) | `js/data.js`, tableau `BANDEAU` |
| Les questions fréquentes | `js/data.js`, tableau `FAQ` |
| Les étapes, le savoir-faire, les occasions | `js/data.js`, `ETAPES`, `SAVOIR_FAIRE`, `OCCASIONS` |
| Les couleurs | `css/style.css`, bloc `:root` |
| Mentions légales, confidentialité, conditions de vente | `mentions-legales.html` |

## Référencement (Google, Bing, assistants IA)

- `outils/maj-seo.js` recopie le contenu de `js/data.js` (modèles, prix, FAQ, étapes) dans `index.html` (données structurées schema.org et version texte lisible sans JavaScript), `llms.txt` et `sitemap.xml`. Le workflow de publication le lance tout seul : il suffit de modifier `js/data.js`. Pour vérifier en local : `node outils/maj-seo.js`.
- Ne rien écrire à la main entre les repères `<!-- seo:… -->` de `index.html`.
- Titre, description et image de partage : en haut de `index.html`. `robots.txt` autorise tous les robots, y compris ceux des assistants IA.
- `e260482edcf6624add7ad3a0f83b90ff.txt` : clé IndexNow (Bing, Yandex…) pour signaler les pages modifiées. Ne pas la supprimer.
- Google Search Console et Bing Webmaster Tools : propriété `https://dekopigold.github.io/miabe-batik/`, compte de Pierre.

Photos des modèles : les mettre dans `img/produits/` (WebP, environ 900 px de large, moins de 150 Ko), puis écrire le chemin dans `image`, par exemple `image: 'img/produits/robe-lali.webp'`. Tant que `image` est vide, la carte affiche un motif batik dessiné en CSS et « Photo sur demande ».

## À demander à la cliente

- [ ] Photos des modèles (Robe LALI, CAROVI, SENAM, Robe NONA) et des tissus, en bonne qualité
- [ ] Une photo de l'atelier ou d'une tenue portée pour remplacer l'image du haut de page
- [ ] Prix du tissu au mètre (LALI et NONA 8 000 F, CAROVI et SENAM 12 000 F donnés par Pierre le 16/12)
- [ ] Tailles et couleurs réellement disponibles par modèle (le panier propose S à XXL, sur mesure, et 6 couleurs par défaut)
- [ ] Sur-mesure : oui ou non, et comment prendre les mesures
- [ ] Délais habituels de fabrication
- [x] Livraison : rapide partout à Lomé et dans tout le Togo (Pierre, 16/12) ; frais selon le quartier ou la ville, donnés sur WhatsApp
- [x] Paiement : Flooz, Mixx by Yas ou à la livraison (Pierre, 16/12)
- [ ] Moyens de paiement (espèces, Flooz, T-Money…) et acompte éventuel
- [x] Quartier : Amadahomé, Lomé ; ouvert du lundi au samedi (Pierre, 16/12)
- [ ] Repère précis et heures d'ouverture
- [ ] Offre des fêtes : taux de remise (`PROMO.taux`) et seuil exact (« plus de 3 » lu comme 4 articles et plus)
- [ ] Nom de la responsable, statut et RCCM / NIF pour les mentions légales
- [ ] Logo en haute définition (fichier d'origine) : le logo actuel est repris de la photo de profil TikTok, dont le cercle coupe le haut du monogramme
- [ ] E-mail de contact (facultatif)
- [ ] Validation des conditions de vente proposées

## Technique

- HTML, CSS et JavaScript sans bibliothèque ni compilation. Pensé d'abord pour le téléphone.
- Contenu dans `js/data.js`, affiché par `js/main.js`.
- Animations : module commun `css/animations-pme.css` et `js/animations-pme.js` (bouton magnétique, halo, cartes inclinées et curseur sur ordinateur seulement ; apparition au défilement sans jamais masquer ; menu collant ; retour en haut ; défilement doux). Coupées si le téléphone demande moins d'animations.
- Polices : titres en Fraunces très gras avec les axes « SOFT » et « WONK » (formes rondes et généreuses, proches du modèle envoyé par Pierre) ; texte courant en Jost. Google Fonts, licence SIL OFL.
- Référencement : title et description, canonical, Open Graph, données structurées `ClothingStore` + `WebSite` + `FAQPage` (générée par `main.js`), `sitemap.xml`, `robots.txt`, page `404.html` (chemins absolus `/miabe-batik/…`, `noindex`).
- Publication : GitHub Pages par le workflow `.github/workflows/static.yml` à chaque envoi sur `main`.

## Étapes Google

1. Google Search Console : ajouter la propriété `https://dekopigold.github.io/miabe-batik/` avec la balise HTML dans `<head>` de `index.html`.
2. Envoyer `sitemap.xml`, puis demander l'indexation de la page d'accueil.
3. Google Business Profile : à créer par la cliente (catégorie « Magasin de tissus » ou « Boutique de vêtements », Lomé), avec le lien du site et le numéro WhatsApp.

## Crédits photo

- Haut de page (photo de l'artisane au tampon), carte « Tissu batik » (piles de tissus) et carte « Commande spéciale » (chemise rouge) : images envoyées par Pierre le 16/12/2026 depuis Pinterest, qu'il présente comme des photos de Miabé Batik ou utilisées avec accord. Les épingles les attribuaient à Oya Abeo (Lagos Fashion Week), RavFabric et une publication Instagram : **à confirmer avec la cliente**, et à remplacer par ses propres photos dès que possible. Fichiers dans `img/photos/` et `img/produits/` (captures en 736 px environ, qualité limitée).
- Une quatrième épingle (artisane indonésienne, photo « Premium » de la banque d'images Magnific) n'a pas été utilisée : c'est une photo payante.
- Fond du haut de page sur ordinateur : tissu batik à motifs diagonaux, [Europeana sur Unsplash](https://unsplash.com/photos/diagonal-pattern-of-batik-fabric-with-brown-and-beige-colors-wMlWLb2SI9g) (licence Unsplash et domaine public). Choisie parce qu'elle montre du batik aux couleurs de la marque ; à remplacer par une photo de Miabé Batik dès que possible.
- Savoir-faire : [Europeana sur Unsplash](https://unsplash.com/photos/intricate-brown-and-white-traditional-batik-fabric-pattern-Hng4wiY8kiY) (licence Unsplash et domaine public).
- Les images Unsplash sont servies depuis `images.unsplash.com` (format WebP), comme Unsplash le permet.

## Réalisation

[DEKOPI GOLD](https://produits.pierredegboevi.com/) · Pierre Kossi DEGBOEVI

## Qualité des photos
- KALEA, MARA, SIKA et le portrait de Reine sont tirés des originaux HD sur Google Drive (liens envoyés par Pierre le 16/12), en deux tailles : `<id>-<vue>.webp` (1000 px) et `<id>-<vue>-720.webp`, avec `hd: true` dans `PRODUITS`. Le navigateur choisit la taille selon l'écran.
- LALI : `face` (blanc rayé vert), `profil` (jaune) et `dos` (blanc rayé rouge) viennent des photos 1284 × 2282 px envoyées par Pierre le 22/12 (la cliente appelle ce modèle « Délali »).
- SENAM : `face` (rose et brun), `jaune` et `jaune-detail` (jaune et ocre) viennent des photos 1284 × 2282 px envoyées par Pierre le 22/12, recadrées en 2:3 avec une légère correction de lumière.
- CAROVI : `face` vient de la photo 1284 × 2282 px envoyée par Pierre le 22/12 (haut recadré, lumière et teinte bleutée corrigées légèrement ; le logo MiabéBatik est incrusté sur la tenue dans le fichier reçu). Demander la version sans logo, plus un dos et un détail.
- NADI vient d'une story (720 px) : demander l'original à la cliente (envoyé en « Document » sur WhatsApp pour éviter la compression), puis le traiter de la même façon.
- Ne jamais repartir d'une capture d'écran ou d'un aperçu Drive : télécharger le fichier d'origine.

## Photos à déposer (le site les prend tout seul)
- Modèles : `img/produits/<id>-face.webp` (photo principale, portée, de face, portrait 4:5), plus `<id>-dos.webp`, `<id>-detail.webp` (et `<id>-<vue>-mini.webp` en 180 px pour les vignettes, facultatif). Les `id` sont dans `PRODUITS` (`robe-lali`, `robe-nona`, `carovi`, `senam`, `tissu-batik`, `tenues-groupe`, `votre-idee`). Robe LALI : 3 vues (face, profil, dos), une par coloris.
- Atelier : `img/photos/atelier-cire.webp` (section Savoir-faire) et `img/photos/atelier-haut.webp` (fond du haut de page sur ordinateur).
- Avis : ajouter les vrais avis dans `AVIS` (`js/data.js`), photos dans `img/avis/`. La bande « Elles portent Miabé » reste cachée tant que la liste est vide.
- Logo : repris du sac Miabé Batik (photo envoyée par Pierre le 16/12/2026), redressé et détouré : `img/logo-miabe*.png` (monogramme), `img/logo-miabe-complet*.png` (avec le nom). Demander le fichier vectoriel original.
- Photo du sac (`img/photos/sac-miabe-lome*.webp`) : recadrée pour retirer un document personnel visible en bas de la photo d'origine.

### Source de l'image « Votre modèle, notre batik »
`img/produits/votre-idee-batik.webp` : épingle Pinterest envoyée par Pierre (16/12/2026), qui renvoie à une publication Instagram (instagram.com/p/DQRVrJACOLD). Auteur non vérifié : à remplacer par une photo des tissus de Miabé dès que possible.

### Source de l'image « Tenues de groupe »
`img/produits/tenues-groupe-chemise.webp` : chemise rouge teinte, épingle Pinterest envoyée par Pierre (16/12/2026), « Uploaded by user », sans source. Photo de catalogue d'une autre marque, avec un petit logo Gemini (retouche IA) coupé au recadrage. À remplacer par une photo de Miabé.
