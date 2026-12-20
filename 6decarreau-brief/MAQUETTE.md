# Maquette validée : source de vérité visuelle et éditoriale (18/12/2026)

`reference/maquette/index.html` est la maquette HTML validée par Jean-René, construite section par section avec lui. **Elle prime sur `CONTENU.md` et sur les sections 6 et 7 de `CLAUDE.md`** chaque fois qu'ils se contredisent. Les textes, l'ordre des sections, les libellés et le comportement du configurateur sont ceux de la maquette. Ouvre-la dans un navigateur avant de planifier, lis son code (HTML, CSS, JS dans un seul fichier), puis reconstruis-la en Next.js sans changer un mot de texte sans l'accord de Jean-René.

Les pages `mentions-legales.html`, `cgv.html` et `confidentialite.html` du même dossier sont générées depuis `LEGAL.md` (brouillons à valider par un juriste). Les images sont dans `img/` et `brand/`. Les polices sont celles de la charte (Fraunces, Quattrocento Sans), à charger avec `next/font`.

## Ce qui change par rapport à `CLAUDE.md` et `CONTENU.md`

**Architecture**
- Une seule page en défilement. **Il n'y a pas de tunnel `/creer` en trois écrans** : le configurateur est dans la page (`#creer`). Le bouton "Commander mon diamant" ouvre aujourd'hui un récapitulatif simulé ; à remplacer par le vrai paiement (voir plus bas).
- Ordre des sections : bandeau promo, navigation, hero, "À chaque histoire son diamant." (`#histoires`), configurateur "Composez votre diamant." (`#creer`), "La précision suisse." (`#suisse`), "Un vrai diamant.", "Voyage de la mèche au diamant." (`#voyage`, sept chapitres en carrousel), "Votre espace personnel.", FAQ "Questions." (`#faq`), bandeau final, pied de page, barre d'achat fixe en bas d'écran.
- Pas de section "Tarifs" ni "Bientôt, les bijoux" pour l'instant. Les prix sont dans le configurateur (grille de tailles avec prix).
- Menu : Histoires, Votre diamant, Le processus, Questions, bouton "Créer mon diamant".
- Tous les titres de section sont alignés à gauche.

**Configurateur** (état `S = {f, s, c, igi, g, h, p}`)
1. Forme : neuf formes en grille 3x3 (Brillant, Émeraude, Radiant, Asscher, Princess, Cœur, Ovale, Poire, Coussin). **Même prix quelle que soit la forme**, aucun supplément, aucun devis. Pas de forme "Uncut".
2. Taille : neuf tailles de 0,25 à 3 ct avec **diamètre en mm affiché en permanence** (valeurs d'un brillant rond) et prix. Le texte d'aide dit que les diamètres sont ceux d'un brillant rond. 2,50 ct n'est pas proposé.
3. Couleur : sept teintes, même prix. Chaque teinte a une courte description.
4. Gravure : champ texte (24 caractères max, à confirmer avec le laboratoire). **Le texte gravé n'est pas affiché sur l'aperçu** (c'est microscopique). Il apparaît seulement dans le récapitulatif.
5. Votre histoire : champ libre de 500 caractères max, sert à préparer l'écrin. Apparaît dans le récapitulatif. Contenu personnel : à couvrir dans la politique de confidentialité (c'est fait dans `LEGAL.md`).
6. Certificat IGI : option à 300 euros.
- Plus d'étape "Pour qui ?". Les trois cartes "histoires" mémorisent quand même l'occasion (`S.p`), non affichée dans le configurateur, ajoutée au récapitulatif.
- L'aperçu de la pierre est un **rendu SVG généré par le code** (facettes, teinte, balayage de lumière). Porte tel quel le JavaScript des fonctions `outline`, `resample`, `buildRadial`, `buildStep`, `buildPrincess` dans un composant client. Ne le remplace pas par des images.
- Le total affiche le prix (animé), l'acompte de 50 %, le solde, la liste des inclus et la note de délai. Au-delà de 10 000 euros par paiement : virement uniquement.

**Paiement réel à construire (jalon suivant)**
- Les montants sont recalculés **côté serveur** depuis `src/config/pricing.json` (jamais le prix venu du navigateur).
- **Règle de paiement décidée par Jean-René (19/12)** : acompte de 50 % par **Stripe Checkout** (carte, fonds sur Qonto) **jusqu'à un plafond X €**, et **virement bancaire pour tous les montants**, proposé à tous les clients. Au-dessus de X €, le virement est le seul moyen affiché (la carte est masquée ou désactivée). X est à définir en vérifiant les conditions de Stripe (plafond par transaction pour son compte, limites des cartes, Stripe Radar, risque de contestation) ; valeur provisoire : **10 000 €**, à mettre dans `src/config/pricing.json` (`cardMaxEur`) pour pouvoir la changer sans toucher au code. Modèle des maisons de luxe : carte pour les montants courants, virement ou lien de paiement envoyé par un conseiller pour les gros montants. Prévoir un lien de paiement envoyé à la main en cas de besoin.
- Après paiement : webhook Stripe idempotent, email de confirmation au client (Resend), notification à `jean-rene@6decarreau.com` avec toutes les données de commande (forme, taille, couleur, gravure, histoire, option IGI, occasion).
- Mode test uniquement tant que Jean-René n'a pas dit explicitement de passer en réel.
- **Compte Qonto et Stripe pas encore ouverts** (en attente du Kbis de la SASU). Ne bloque pas sur ces accès : développe le paiement en **mode test** avec des clés de test Stripe, et utilise un **IBAN factice** dans une variable d'environnement (`BANK_IBAN`, `BANK_BIC`, `BANK_ACCOUNT_NAME`) à remplacer quand Qonto sera finalisé. Le webhook, les emails et la page de remerciement doivent fonctionner de bout en bout en test. Le passage en réel (compte Stripe activé avec le Kbis et l'IBAN Qonto) vient en dernier, sur accord explicite de Jean-René.

**Textes et allégations modifiés depuis `CONTENU.md`**
- Délai : **entre 9 et 12 mois** à compter de la réception de l'échantillon (au lieu de 9 mois).
- Livraison : "Livraison prise en charge, remise contre signature." (jamais "gratuite").
- Quantité de matière : "environ 5 g de cheveux ou de poils" (FAQ et chapitre III). Source : Lonité annonce "dès 5 g de cheveux". À confirmer pour les poils et les petites mèches.
- FAQ : nouvelle question "Comment est cultivé mon diamant ?" (méthode HPHT expliquée en une phrase), réponse "Il est certifié authentique." sur le vrai diamant, formulation du carbone complémentaire et du parcours de suivi détaillé.
- Bandeau "La précision suisse." : quatre repères (25 contrôles sur 7 points d'inspection, 0,001 g, 99,99 % de carbone purifié, suivi détaillé). Ces chiffres viennent du site du laboratoire : **à faire confirmer par écrit avant toute mise en ligne publique** (voir `docs/points-ouverts.md`).
- Section "Votre espace personnel." : trois points (étape en cours, photos des étapes clés, échange direct) et une carte "Exemple de suivi". **Phase 1** : page de suivi simple par identifiant de commande, mise à jour manuelle des étapes, email Resend à chaque grande étape. Photos et échanges en phase 2.
- Promo : "Fabriqué en Suisse · Certificat inclus · Traçabilité complète".
- Titre du hero : "Un diamant unique, né de vos cheveux."

**Pied de page**
- Monogramme rond noir (`brand/monogramme-rond-noir.png`, 6 et losange blancs dans un rond noir, 96 px, sans liseré : le rond se fond dans le fond noir) sur fond noir.
- Colonne Contact : `contact@6decarreau.com` (public), WhatsApp `https://wa.me/33630726096` (06 30 72 60 96), Instagram `6decarreau`, Facebook `6decarreau` (URL exactes à vérifier). **Aucune adresse dans le pied de page** (retirée à la demande de Jean-René le 19/12). L adresse 68 rue Clémenceau, 06480 La Colle-sur-Loup figure uniquement dans les mentions légales. Les notifications de commande internes restent adressées à `jean-rene@6decarreau.com`. Une version "business" du numéro est prévue : remplacer alors le numéro WhatsApp. Pas de LinkedIn, TikTok ni YouTube sur le site.
- Colonne Informations : "Partenaires" (lien inactif pour l'instant, à activer plus tard), Mentions légales, CGV, Confidentialité.
- "Paiement sécurisé : Carte bancaire, Virement".
- **Pas de "version de présentation"** et pas de mention "diamants de laboratoire" dans le pied de page (choix de Jean-René). Attention : voir le point juridique ci-dessous.

**Couleurs**
- Fonds clairs de la maquette : ivoire `#F7F2E9` et `#EFE8DA`. Ne pas passer au `creme-clair` `#FDF8EC` de `CLAUDE.md` (essayé, refusé par Jean-René).
- Barre de navigation : ivoire translucide avec flou.
- Rythme : clair (configurateur), sombre photo (suisse), bordeaux ("Un vrai diamant"), clair (voyage), noir (espace personnel), blanc (FAQ), noir (final).

## Point juridique à traiter avec le juriste avant l'ouverture des ventes
Le mot "diamant" employé seul peut être contesté pour un diamant de laboratoire. Le site dit "diamant de laboratoire" dans la FAQ, les mentions légales et les CGV, mais plus dans le pied de page. **Valeur par défaut à appliquer : afficher "Diamant de laboratoire" dans le récapitulatif de commande et dans la liste des inclus du configurateur.** Validation du libellé par le juriste (droit de la consommation, pratiques commerciales trompeuses).

## Autres points
- Adresse du siège : Jean-René est domicilié à La Colle-sur-Loup. Les mentions légales exigent une adresse de siège : étudier une domiciliation si Jean-René ne veut pas publier son adresse personnelle.
- Les photos de la maquette ont un aspect généré : vérifier l'origine et la licence avant mise en ligne.
- La maquette est testée à 390 px de large (pas de défilement horizontal) et à 1280 px. Les polices Fraunces et Quattrocento Sans n'ont pas pu être chargées dans l'environnement de test : vérifier le rendu final avec les vraies polices.
