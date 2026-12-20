# 6 de carreau : brief du site (source de vérité)

Lis ce fichier en entier au début de chaque session. Les textes sont dans `CONTENU.md`, les textes juridiques dans `LEGAL.md`, les prix dans `src/config/pricing.json`. En cas de doute, ne devine pas : pose la question à Jean-René dans un seul message groupé.

> **Priorité absolue : lis d'abord `MAQUETTE.md` et ouvre `reference/maquette/index.html`.** La maquette validée prime sur `CONTENU.md` et sur les sections 6 et 7 de ce fichier (architecture en une seule page avec configurateur intégré, textes, ordre des sections, pied de page). Les règles de rédaction, la stack, la charte, la sécurité, le SEO et les jalons restent valables, en les adaptant (voir plus bas la ligne sur les jalons).

## 1. Le projet
- Marque : **6 de carreau** (SASU 6 DE CARREAU en cours d'immatriculation). Diamants commémoratifs de laboratoire (HPHT) cultivés à partir de cheveux ou poils, positionnement premium, ton positif (naissance, mariage, animaux de compagnie vivants). Le deuil n'est pas le canal.
- Site de **vente en ligne uniquement**, mono produit : on choisit une pierre (carat, couleur, taille de coupe, options), on paie 50 % à la commande, 50 % à la fin. Un kit de collecte de cheveux est envoyé à la commande.
- Le diamant est produit par un laboratoire partenaire en marque blanche. **Ne jamais nommer le laboratoire ni aucun concurrent** sur le site, dans le code visible, les métadonnées ou les alt.
- Lancement : début 2027. Domaine principal : `6decarreau.com` (OVH). `sixdecarreau.com`, `.fr` et `6decarreau.fr` redirigent en 301 vers le principal.
- **Fabrication : laboratoire suisse.** Le site l'affirme ("cultivé en Suisse", "laboratoire suisse") sans nommer le laboratoire. Hypothèse de travail retenue par Jean-René : croissance, taille et polissage sont tous réalisés en Suisse. Écrire "cultivé et taillé en Suisse". Ne pas écrire "Swiss made" (label réglementé). Confirmation écrite à obtenir du laboratoire, voir `docs/points-ouverts.md`.
- Langue : français uniquement. Vouvoiement. Pas de slogan : la marque se présente seule, "6 de carreau".

## 2. Règles de rédaction (s'appliquent à tout texte)
- Jamais le tiret cadratin (le long tiret) ni la double barre. Utiliser deux-points, virgules, parenthèses.
- Ton : sobre, chaleureux, précis. Pas de superlatifs creux, pas d'exclamations, pas de jargon joaillier.
- Interdits : "incassable", "indestructible", "unique au monde", tout texte qui prétend que la pierre contient **exactement** le carbone de la personne, "100 % de vos cheveux". Écrire : "cultivé à partir du carbone de vos cheveux", et préciser qu'un complément de carbone peut être utilisé si l'échantillon est insuffisant.
- Autorisés : "vrai diamant", "mêmes composition et dureté qu'un diamant extrait", "inaltérable", "durable", "éternel" (sens poétique).
- Le "6" renvoie au numéro atomique du carbone : c'est le récit de marque, il peut être raconté sobrement.
- Tout texte entre ⟦ ⟧ est un point ouvert. Ne pas bloquer le développement : utiliser la valeur par défaut indiquée dans `CONTENU.md` (ou masquer le passage) et garder la liste à jour dans `docs/points-ouverts.md`. Un script `npm run check:content` liste les ⟦ restants et ne fait échouer que le déploiement en production (jalon M6).

## 3. Stack
- Next.js (App Router, TypeScript strict), Tailwind CSS, déployé sur **Vercel** (Jean-René le maîtrise déjà). Node LTS, npm.
- Polices via `next/font/google` : **Fraunces** (titres, variable, graisses 300 et 400, italique) et **Quattrocento Sans** (texte courant).
- Paiement : **Stripe Checkout** (mode `payment`, carte), créé côté serveur (route API). Les fonds arrivent sur le compte Qonto. Virement bancaire proposé en alternative (IBAN affiché après commande, référence de commande obligatoire). Mode test Stripe tant que Jean-René n'a pas dit "go live".
- Emails transactionnels : **Resend** depuis `commande@6decarreau.com`. Les emails reçus restent sur Zoho.
- Mesure d'audience : **Vercel Web Analytics + Speed Insights** (sans cookie). Aucun bandeau cookies en v1 : n'ajouter aucun traceur publicitaire (Meta, TikTok, Google) sans en parler, cela imposerait un bandeau de consentement.
- Pas de base de données en v1 : la commande vit dans Stripe (Customer + Checkout Session + metadata) et dans l'email de notification. Ne pas en ajouter sans demander.
- Secrets : `.env.local` et variables Vercel uniquement, jamais dans le dépôt. Fournir `.env.example`.

## 4. Charte visuelle (issue du gabarit "6 DE CARREAU Charte graphique")
Couleurs (définir comme variables CSS et tokens Tailwind) :
| Token | Valeur | Usage |
|---|---|---|
| rouge | `#D20000` | accent, logo, filets, boutons principaux. Texte rouge seulement en grande taille |
| noir | `#101116` | texte, fonds sombres |
| bordeaux | `#631F1F` | fonds de profondeur, survol |
| creme | `#F9EABF` | aplats d'accent, pastilles |
| creme-clair | `#FDF8EC` | fond de page principal (dérivé du crème, à valider visuellement) |
| gris | `#828282` | textes secondaires uniquement |
| blanc | `#FFFFFF` | texte sur fond sombre |
Vigilance : trop de noir et de bordeaux lit "deuil". Dominante claire (crème clair, blanc) avec des sections photo sombres comme respirations.

Langage visuel (repris du gabarit) :
- Grands titres Fraunces Light 300, italique pour l'accroche d'une section, souvent en blanc sur photo plein cadre.
- Sous chaque titre de section : un **filet fin dégradé** rouge vers crème (environ 140 px, 2 px).
- Bandeau vertical rouge dégradé vers bordeaux sur le bord gauche des sections photo (optionnel, desktop).
- Monogramme "6 + losange rouge" en haut à droite ou à gauche des pages (lien vers l'accueil).
- **Carte à jouer** comme motif signature : cadre fin rouge, angles très arrondis, ratio 5:7 portrait, fond blanc, "6" et losange en indice dans les coins (l'indice du bas est retourné de 180 degrés et peut se lire "9" : ne pas utiliser l'indice du bas, ou seulement le losange). À utiliser pour le logo de la page d'accueil et les cartes de choix du tunnel.
- Motif de six losanges (deux colonnes de trois) en filigrane très discret, optionnel.
- Photos plein cadre sombres et chaudes, flou d'arrière-plan (bokeh), jamais de photo de stock froide.
- **Univers : haute joaillerie**, dans l'esprit des grandes maisons parisiennes (sobriété, matières, lumière sur la pierre). Jamais d'imagerie de laboratoire : pas de photos ni d'illustrations de machines, d'éprouvettes, de blouses, d'atomes, de réseaux cristallins ou de graphiques techniques. Le process se raconte par le texte, de façon poétique mais détaillée, avec de petites illustrations au trait fin.
- **Compact, moderne, luxe** : une seule page d'accueil en défilement, peu de texte par écran, typographie généreuse, mobile d'abord, animations sobres (fondu). Pas de pop-up, de chat, de bannière promotionnelle ni de compte à rebours.
- Sobriété luxe : beaucoup d'espace, grille 12 colonnes, largeur de texte 65 caractères, boutons rectangulaires à angles légèrement arrondis.
- Accessibilité : contraste AA minimum, focus visibles, cibles tactiles 44 px, `prefers-reduced-motion` respecté. Animations discrètes (fondu, léger parallaxe interdit).

## 5. Assets
Les logos sont déjà fournis dans `public/brand/`, renommés ainsi (la colonne "Fichier source" rappelle le nom d'origine) :
| Fichier source | Nom dans le dépôt | Usage |
|---|---|---|
| 6_de_carreau_blanc.png | `logo-horizontal-fond-clair.png` | logotype sur fond clair (6 rouge, texte noir), transparent |
| 6_de_carreau_noir.png | `logo-horizontal-fond-noir-opaque.png` | version sur rectangle noir (non transparente) |
| 6_de_carreau_transparent.png | `logo-horizontal-blanc.png` | logotype blanc, transparent, pour fonds sombres et photos |
| 6C_vertical.png / _noir / _blanc | `monogramme-vertical-rouge/noir/blanc.png` | 6 au dessus du losange |
| 6C_rond_rouge / _noir / _blanc | `monogramme-rond-rouge/noir/blanc.png` | avatar, favicon, apple-touch-icon |
| 6C_carr__blanc.png | `monogramme-carre-fond-blanc.png` | partage social |
| C_rouge / C_noir / C_blanc | `losange-rouge/noir/blanc.png` | picto losange seul |
Les logos sont en PNG. Générer en parallèle un SVG du losange (forme à côtés incurvés, pointes haute et basse) et du monogramme pour la navigation, et proposer à Jean-René de vectoriser le logotype. Favicon : `monogramme-rond-rouge`, sans texte.

Photos (déjà extraites du gabarit PPT dans `public/img/` en JPEG, servies en AVIF/WebP par `next/image`) :
| Source dans le PPT | Nom | Usage |
|---|---|---|
| image3.jpg | `hero-diamant-dalle.jpg` | hero accueil |
| image5.jpg | `diamants-bokeh-rose.jpg` | section "Un vrai diamant" |
| image10.jpg | `diamant-sablier-bokeh.jpg` | bandeau "Cultivé en Suisse" |
| image11.jpg | `pierres-eparses.jpg` | section Tarifs |
| image4.jpg | `naissance.jpg` | carte Naissance (section Histoires) |
| image9.jpg | `mariage.jpg` | carte Mariage (section Histoires) |
| image6.jpg | `celebration-famille.jpg` | réserve (fond de la section finale ou page contact) |
| image2.jpg | `animal-patte.jpg` | carte Animaux (section Histoires) |
Ces images semblent générées par IA : demander à Jean-René leur origine et leur licence avant mise en ligne, et mentionner "illustration" dans le texte alternatif si ce sont des rendus. Ne **pas** réutiliser les visuels du site du laboratoire (pastilles de couleur, tableaux) : dessiner des pastilles CSS (voir `CONTENU.md`, couleurs) et un tableau de prix propre.

Illustrations à produire en SVG par toi : sept dessins au trait fin rouge pour les sept chapitres du voyage (liste dans `CONTENU.md`), dans l'esprit d'une gravure de joaillerie. **Aucun schéma scientifique** (pas d'atome, de réseau cristallin ni de chaîne technique).

## 6. Plan du site (compact)
Site court : **une page d'accueil en défilement qui raconte tout**, un tunnel d'achat dédié, une page contact, les pages légales.
Routes : `/` · `/creer` · `/contact` · `/commande/merci` · `/mentions-legales` · `/cgv` · `/confidentialite` · 404.
Sections de `/` (ancres, dans cet ordre) : hero · `#diamant` · `#histoires` (Naissance, Mariage, Animaux : trois cartes, pas de pages séparées en v1) · `#voyage` (sept chapitres) · `#suisse` · `#tarifs` · bandeau "Bientôt, les bijoux" (email) · `#faq` · bandeau final. Textes exacts dans `CONTENU.md`.
Navigation : Le diamant · Histoires · Le voyage · Tarifs · Questions · bouton "Créer mon diamant" (rouge). Pied de page : liens légaux, contact, "Professionnels" (vers `/contact?sujet=partenariat`), réseaux (Instagram, Facebook, YouTube : pas de LinkedIn ni de TikTok sur le site), mention "Diamant de laboratoire".
Plus tard (v2, hors périmètre) : pages dédiées Naissance, Mariage, Animaux pour le référencement, page Bijoux.

## 7. Tunnel d'achat `/creer` (simple : trois écrans)
Un seul parcours, trois écrans, récapitulatif fixe (prix en direct, acompte du jour, solde). État conservé dans l'URL (`?c=0.5&col=incolore&pour=naissance`) et en `sessionStorage` (avec `try/catch`).
1. **Votre diamant** : carat (cartes avec diamètre en mm et le prix de la taille `priceEur`), couleur (7 pastilles, **même prix pour toutes**, `priceImpact` vaut 0, mention "rendu indicatif"), case "Certificat IGI" (+300 €). Taille de coupe : brillant rond uniquement dans le tunnel. Lien discret "Une autre forme de taille, un délai plus court, plus de 3 carats ? Nous contacter" vers `/contact` prérempli.
2. **Vos informations** : prénom, nom, email, téléphone, adresse de livraison du kit ; facultatifs : pour qui (naissance, mariage, animal, autre) et nom à faire figurer sur le certificat (40 caractères) ; case d'acceptation des CGV avec rappel du produit sur mesure.
3. **Paiement** : acompte de 50 % du total. Carte (Stripe Checkout) ou virement. Rappel : solde de 50 % dû à la fin de fabrication, avant l'envoi de la pierre.
Règles : les montants sont recalculés **côté serveur** depuis `pricing.json` (ne jamais faire confiance au prix envoyé par le navigateur). Toutes les tailles de 0,25 à 3 ct sont commandables en ligne (`orderableOnline: true`). Au-delà de 3 ct : "Sur devis", formulaire de contact. Si l'acompte ou le solde dépasse 10 000 € (cas des pierres de 1,5 ct et plus pour l'acompte), ne pas proposer la carte : virement uniquement.
Après paiement (webhook Stripe `checkout.session.completed`, idempotent) : email de confirmation au client (récapitulatif, calendrier 50/50, étapes du kit) et email de notification à `jean-rene@6decarreau.com` avec toutes les données de la commande. Page `/commande/merci`.
L'expédition des kits et des diamants se gère à la main en v1 (voir `docs/logistique.md`) : aucune intégration transporteur à coder. Le solde se règle hors site en v1 (facture ou lien de paiement envoyé manuellement). Prévoir un modèle d'email pour cela dans `docs/`.
Calendrier présenté au client : délai indicatif **9 mois à compter de la réception de l'échantillon par le laboratoire** ; option plus rapide sur demande ("Nous contacter").

## 8. Configuration centrale (une seule source)
`src/config/pricing.json` : grille : **un seul prix par taille** (`priceEur`, TTC), identique pour toutes les couleurs, plus la liste des couleurs avec leur pastille. Règle de prix : prix public de la pierre incolore + 1 000 € jusqu'à 0,5 ct inclus, puis multiplié par 1,1818, arrondi à 100 €. Les prix sont **déjà calculés** dans le fichier : ne pas les recalculer dans le code, afficher ceux du fichier. Le bloc `markupRule` documente la règle pour une révision future. Les champs `_lonitePublicByColor` sont des données internes : **ne jamais les importer côté client ni les exposer** (les retirer au build du JSON servi au navigateur). Créer `src/config/site.ts` avec les variables utilisées dans `CONTENU.md` (`prixMin` et `prixMax` calculés depuis `pricing.json`, `delai`, `prixIGI`) et : acompte 50 %, délai "9 mois", prix du certificat IGI 300, email de contact, liens réseaux. Aucun prix, délai ou pourcentage ne doit être écrit en dur dans un composant.

## 9. SEO, performance, conformité
- Métadonnées par page (titre, description : voir `CONTENU.md`), Open Graph et image de partage, `sitemap.xml`, `robots.txt`, canonical, JSON-LD `Organization` et `Product` (sans note ni avis inventés). Les déploiements de prévisualisation Vercel sont en `noindex`.
- Objectifs : LCP < 2,5 s sur mobile, CLS < 0,1, score Lighthouse 90+ sur les 4 critères. Images en `next/image`, polices préchargées, aucune librairie lourde.
- Pas de faux avis, faux compteurs de stock, fausses urgences, ni de "dernières pièces". Pas d'avis clients tant qu'il n'y en a pas de réels.
- Pages légales : textes de `LEGAL.md` (brouillons à faire valider par un juriste avant ouverture des ventes). Pas de bandeau cookies en v1 (voir stack).
- Formulaires : validation côté serveur, anti-spam sans cookie (champ piège + limitation de débit), pas de reCAPTCHA.

## 10. Méthode de travail (jalons)
Travailler en **mode plan** d'abord, puis par jalons. Jalons adaptés à la maquette : **M0** socle ; **M1** reconstruction fidèle de la page et du configurateur à partir de `reference/maquette` (sans paiement) ; **M2** pages légales, contact, finitions ; **M3** paiement Stripe en mode test, webhook, emails, page de suivi simple ; **M4** SEO, analytics, accessibilité, performance ; **M5** mise en ligne. Les jalons M0 à M6 ci-dessous restent la référence pour le détail technique. Un commit par jalon, `npm run lint && npm run build` verts avant chaque commit. À chaque jalon, vérifier visuellement à 390, 768 et 1440 px (captures Playwright) et résumer en 5 lignes ce qui est fait et ce qui reste.
- **M0** Projet, tokens (couleurs, polices), layout, en-tête, pied de page, logos, favicon, `check:content`. Livrable : page vide stylée.
- **M1** Accueil complète en une page, toutes sections (la direction visuelle est validée ici par Jean-René avant la suite).
- **M2** Page contact (formulaire, partenariat), illustrations du voyage, finitions des sections (FAQ, bandeau bijoux avec collecte d'email).
- **M3** Tunnel `/creer` en trois écrans (sans paiement, avec récapitulatif et envoi de la demande par email).
- **M4** Paiement Stripe (mode test), webhook, emails Resend, page de remerciement.
- **M5** Pages légales, SEO, analytics, accessibilité, performance.
- **M6** Mise en ligne : domaine OVH vers Vercel (CNAME/A selon l'assistant Vercel), redirections des 3 autres domaines, enregistrement SPF **unique** fusionnant Zoho et Resend (ne pas créer deux enregistrements SPF), DKIM Resend, Stripe en mode réel après accord explicite de Jean-René, test d'une vraie commande de bout en bout.
Ne jamais déployer en production, passer Stripe en mode réel, ni envoyer d'email à de vrais clients sans accord explicite de Jean-René.

## 11. Ce que Jean-René doit fournir ou trancher (ne pas bloquer, utiliser les valeurs par défaut indiquées)
- Origine et licence des photos du gabarit.
- Photos ou vidéos de process du laboratoire (à demander, avec le droit de les utiliser).
- SIREN, RCS, TVA intracommunautaire, adresse du siège, médiateur de la consommation (pour `LEGAL.md`). Défaut : champs affichés "en cours d'immatriculation" à remplacer.
- IBAN Qonto pour l'option virement (variable d'environnement).
- Compte Stripe (clés test d'abord), compte Resend, compte Vercel (projet `6decarreau`).
