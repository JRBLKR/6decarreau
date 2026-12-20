# 6 de carreau : textes du site (version compacte)

Règles : voir `CLAUDE.md` section 2 (pas de tiret cadratin, vouvoiement, pas de slogan, pas de promesse non vérifiable). Variables entre doubles accolades : `{{prixMin}}`, `{{prixMax}}`, `{{delai}}`, `{{prixIGI}}`, `{{acompte}}`, `{{solde}}` viennent de `src/config/site.ts` et `pricing.json`. Tout `⟦...⟧` est un point ouvert : pendant le développement, afficher la valeur par défaut du tableau final (ou masquer le passage) sans bloquer ; ils doivent tous être résolus avant la mise en production (liste en fin de fichier et dans `docs/points-ouverts.md`).

Principe : site **compact, moderne, luxe**. Une seule page d'accueil qui raconte tout, un tunnel d'achat en 3 écrans, une page contact, les pages légales.

---

## Éléments communs

**Navigation** : Le diamant · Histoires · Le voyage · Tarifs · Questions · [Créer mon diamant] (liens d'ancre vers la page d'accueil)
**Bouton principal partout** : "Créer mon diamant"
**Pied de page** : logo, "Diamants nés de vos cheveux, cultivés et taillés en Suisse." · Contact · Professionnels (lien vers `/contact?sujet=partenariat`) · Mentions légales · CGV · Confidentialité · Instagram, Facebook, YouTube · "Les diamants 6 de carreau sont des diamants de laboratoire." · © 2027 6 de carreau

---

## Accueil `/`

**Titre de page** : 6 de carreau | Un diamant né de vos cheveux, cultivé et taillé en Suisse
**Description** : Un vrai diamant, cultivé et taillé dans un laboratoire suisse à partir du carbone de vos cheveux ou des poils de votre compagnon. Naissance, mariage, animaux : un souvenir à transmettre.

### 1. Hero (photo `hero-diamant-dalle.jpg`, carte à jouer avec le logo)
- H1 : *Un diamant né de vos cheveux.*
- Texte : Le carbone d'une première mèche, de vos cheveux ou des poils de votre compagnon devient un vrai diamant, cultivé et taillé en Suisse, et certifié.
- Trois mentions discrètes en petites capitales : Cultivé et taillé en Suisse · Certificat inclus · Livraison assurée
- Boutons : [Créer mon diamant] [Découvrir le voyage]

### 2. Le diamant (`#diamant`)
- Titre : *Un vrai diamant.*
- Texte 1 : Un diamant est du carbone cristallisé. Un diamant de laboratoire a la même composition chimique, la même structure et le même éclat qu'un diamant extrait : seule son origine diffère.
- Texte 2 : Près de la moitié de la masse d'un cheveu est du carbone. Le laboratoire en extrait le carbone, le purifie, puis le fait cristalliser. Si l'échantillon est modeste, un carbone complémentaire peut être utilisé : nous vous le précisons toujours avant le lancement.
- Texte 3 : Chaque diamant est livré avec un certificat 6 de carreau ⟦contenu exact à confirmer⟧. En option, un certificat IGI, laboratoire gemmologique indépendant ({{prixIGI}}).
- Encadré (fond bordeaux, grand "6" et losange rouge en filigrane) : *Six, comme le carbone.* Le carbone est l'élément numéro 6. Il est dans chaque être vivant, et c'est lui qui, cristallisé, forme le diamant. Le carreau est le diamant des cartes à jouer. Notre nom tient dans cette rencontre.
- Couleurs : sept teintes au choix (incolore, rose, bleu, ambre, vert, rouge, noir), toutes au même prix.

### 3. Histoires (`#histoires`) : trois grandes cartes à jouer, photos naissance / mariage / animal
- Titre : *Pour chaque histoire.*
- **Naissance** (`naissance.jpg`) : *La première mèche, pour toujours.* Une première coupe, quelques mèches gardées dans une boîte : ce petit trésor peut devenir un diamant, à offrir, à transmettre, un jour à porter. Une première mèche est souvent fine : si besoin, un carbone complémentaire est ajouté, et nous vous le disons avant. [Créer mon diamant] (lien `/creer?pour=naissance`)
- **Mariage** (`mariage.jpg`) : *Deux histoires, un seul diamant.* Une mèche de chacun, réunies dans la même pierre : pour un mariage, des fiançailles ou un anniversaire de mariage. [Créer mon diamant] (`/creer?pour=mariage`)
- **Animaux** (`animal-patte.jpg`) : *Le lien avec votre compagnon, devenu pierre.* Quelques poils recueillis au brossage suffisent pour commencer : un geste de tendresse, sans prélèvement douloureux. ⟦types d'animaux et poils acceptés : à confirmer⟧ [Créer mon diamant] (`/creer?pour=animal`)

### 4. Le voyage (`#voyage`) : sept chapitres
- Titre : *De votre mèche à votre diamant.*
- Chapeau : Il faut du temps pour faire un diamant. Délai indicatif : {{delai}} à compter de la réception de votre échantillon par le laboratoire. Un délai plus court est parfois possible : [nous contacter].
- Mise en page : chapitres numérotés en chiffres romains (Fraunces Light), une illustration au trait fin rouge par chapitre, trois à quatre lignes, puis une ligne "En pratique" en petit gris. Défilement horizontal sur mobile, colonne sur ordinateur. Aucun schéma scientifique, aucune photo de laboratoire ou de machine.

**I. Le choix.** Vous choisissez la taille, la couleur. Le reste est une affaire de patience. *En pratique : acompte de 50 %, confirmation par email.*
**II. Le kit.** Quelques jours plus tard, un coffret arrive chez vous. Il contient de quoi confier une mèche en toute sécurité. *En pratique : ⟦contenu du kit à confirmer : pochette sécurisée, notice, fiche d'identification, enveloppe retour assurée⟧.*
**III. La mèche.** Un geste simple, presque intime : vous coupez une mèche, ou vous brossez votre compagnon. C'est la seule matière qui compte. Vous nous la renvoyez, protégée, avec sa fiche d'identification. *En pratique : la notice vous guide, l'envoi retour est assuré.*
**IV. La braise.** Au laboratoire, votre mèche passe par le feu. Il n'en reste que l'essentiel : du carbone, que l'on affine jusqu'à ne garder que lui. *En pratique : si l'échantillon est modeste, un carbone complémentaire peut être ajouté, nous vous prévenons avant.*
**V. La pression.** Sous une chaleur et une pression proches de celles des profondeurs de la Terre, le carbone se réorganise, atome après atome, en cristal. C'est le chapitre le plus long. Il ne se presse pas. *En pratique : plusieurs mois, vous êtes informé des grandes étapes par email. ⟦photos ou vidéos de process : à confirmer⟧*
**VI. La taille.** Le cristal brut est encore muet. Le tailleur le révèle, facette après facette, jusqu'à ce que la lumière y entre et s'y attarde. *En pratique : taille brillant ronde incluse, autres formes sur devis. Contrôle et polissage inclus.*
**VII. La remise.** Votre diamant vous est remis dans son écrin 6 de carreau, avec son certificat. Il est prêt à être porté, offert, transmis. *En pratique : le solde de 50 % est à régler avant l'envoi. Livraison assurée, suivie, remise contre signature.*

### 5. Cultivé et taillé en Suisse (`#suisse`) : bandeau sombre, photo `diamant-sablier-bokeh.jpg`
- Titre : *Cultivé et taillé en Suisse.*
- Texte : Votre mèche voyage jusqu'à un laboratoire suisse, spécialiste de la croissance de diamants. Votre diamant y est cultivé, taillé et poli, chaque étape étant validée par le spécialiste qui en est responsable. 6 de carreau conçoit l'expérience, sélectionne ce laboratoire et reste votre interlocuteur, de la commande à la remise.
- Hypothèse de travail retenue par Jean-René : tout est réalisé en Suisse par le laboratoire, y compris la taille et le polissage. Ne pas nommer le laboratoire. Confirmation écrite à obtenir (voir `docs/points-ouverts.md`), sans bloquer le développement.

### 6. Tarifs (`#tarifs`)
- Titre : *Vos tarifs, en toute transparence.*
- Chapeau : Un seul prix par taille : la couleur est une question de regard, elle ne change pas le tarif. Prix TTC, pierre unique taillée en brillant rond, certificat 6 de carreau, écrin, kit de collecte et livraison assurée inclus.
- Tableau (généré depuis `pricing.json` : une ligne par taille avec carat, diamètre en mm et prix `priceEur`). Sous le tableau, sept pastilles de couleur avec la légende "Sept couleurs, au même prix".
- Notes : Autres formes de taille (princesse, radiant, asscher, émeraude, cœur), pierres de plus de 3 carats, délai accéléré : sur devis, [nous consulter]. Certificat IGI en option : {{prixIGI}}. Paiement : 50 % à la commande, 50 % à la fin de la fabrication, par carte ou par virement. Au-delà de 10 000 € par paiement, le règlement se fait par virement.
- Bouton : [Créer mon diamant]

### 7. Bientôt, les bijoux (bandeau fin, fond crème)
- Texte : *Bientôt, votre diamant serti.* Nous préparons une sélection de montures en or, réalisées par un atelier de joaillerie français. ⟦à ajuster tant que le prestataire n'est pas signé⟧
- Champ email + [Me prévenir]. Consentement : "J'accepte d'être prévenu de l'ouverture des bijoux par email. Je peux me désinscrire à tout moment."

### 8. Questions (`#faq`) : accordéon
1. **Est-ce un vrai diamant ?** Oui. Un diamant de laboratoire a la même composition chimique, la même structure et les mêmes propriétés qu'un diamant extrait. Il est certifié.
2. **Le diamant contient-il exactement le carbone de mes cheveux ?** Il est cultivé à partir du carbone extrait de votre échantillon. Si la quantité est insuffisante, un carbone complémentaire peut être ajouté, et nous vous le précisons avant la fabrication. Aucun test ne permet aujourd'hui de rattacher une pierre à une personne : c'est pourquoi nous vous offrons un parcours suivi plutôt qu'une promesse impossible à vérifier.
3. **Quelle quantité de cheveux faut-il ?** Environ 5 g de cheveux ou de poils. Le kit vous explique comment procéder. Pour une première mèche de bébé plus petite, contactez-nous : nous trouverons la meilleure solution. ⟦5 g : minimum annoncé par Lonité pour les cheveux (lonite.fr, 18/12). À confirmer : poils, mèche de bébé plus petite, complément de carbone⟧
4. **Combien de temps faut-il ?** Environ {{delai}} à compter de la réception de votre échantillon par le laboratoire. Un délai plus court est parfois possible : contactez-nous.
5. **Comment se déroule le paiement ?** 50 % à la commande (carte ou virement), 50 % à la fin de la fabrication, avant l'envoi de la pierre.
6. **Puis-je annuler ma commande ?** Votre diamant est fabriqué sur mesure à partir de votre échantillon. Le droit de rétractation ne s'applique pas à ce type de produit. Les conditions précises figurent dans les CGV. ⟦à valider par un juriste⟧
7. **Que se passe-t-il si la croissance du diamant échoue ?** ⟦politique à confirmer avec le laboratoire : nouvelle tentative ou remboursement⟧
8. **Où est fabriqué mon diamant ?** Il est cultivé, taillé et poli dans un laboratoire suisse spécialisé, sélectionné par 6 de carreau.
9. **Quels certificats recevrai-je ?** Un certificat 6 de carreau, et, en option, un certificat IGI ({{prixIGI}}).
10. **Où livrez-vous ?** ⟦zones de livraison : France métropolitaine par défaut⟧ L'envoi est assuré et suivi.

### 9. Bandeau final
*Un souvenir qui dure autant que votre histoire.* [Créer mon diamant]

---

## Tunnel `/creer` : trois écrans, un récapitulatif fixe

**Titre de page** : Créer mon diamant | 6 de carreau
**Récapitulatif fixe** (à droite sur ordinateur, en bas sur mobile) : taille, couleur, options, total TTC, "Acompte du jour : {{acompte}}", "Solde à la fin : {{solde}}".

**Écran 1 : Votre diamant**
- Titre : *Créez votre diamant.*
- Taille : cartes par carat : "{{carat}} ct, {{diametre}} mm, {{prix}}". Aide : "Diamètres indiqués pour un brillant rond."
- Couleur : sept pastilles. Aide : "Toutes les couleurs sont au même prix. Rendu indicatif : la teinte réelle peut varier légèrement."
- Option : case "Certificat IGI (+{{prixIGI}}) : un certificat indépendant, en plus du certificat 6 de carreau."
- Lien discret : "Une autre forme de taille, un délai plus court, une pierre de plus de 3 carats ? [Nous contacter]"
- Bouton : [Continuer]

**Écran 2 : Vos informations**
- Champs : prénom, nom, email, téléphone, adresse de livraison du kit. Facultatifs : "Pour qui est ce diamant ?" (naissance, mariage, animal, autre ; prérempli par le paramètre `pour` de l'URL), "Nom à faire figurer sur le certificat" (40 caractères).
- Case : "J'ai lu et j'accepte les conditions générales de vente. Je comprends que mon diamant est fabriqué sur mesure à partir de mon échantillon."
- Bouton : [Continuer vers le paiement]

**Écran 3 : Paiement**
- Texte : "Acompte de 50 % : {{acompte}}. Solde de 50 % : {{solde}}, à régler à la fin de la fabrication, avant l'envoi de votre diamant."
- Boutons : [Payer par carte] [Payer par virement]. Si l'acompte dépasse 10 000 €, seul le virement est proposé, avec la mention "Au-delà de 10 000 €, le règlement se fait par virement."
- Sous les boutons : "Paiement sécurisé. Vos données ne sont jamais conservées par 6 de carreau."

Erreurs : sobres et explicites ("Veuillez saisir une adresse email valide."). Taille de plus de 3 carats : "Cette taille est proposée sur devis. Écrivez-nous : nous vous répondons rapidement."

## Page `/commande/merci`
- H1 : *Merci. Votre commande est enregistrée.*
- Texte : Vous allez recevoir un email de confirmation. Votre kit de collecte vous sera envoyé ⟦délai d'envoi du kit⟧. Le solde sera à régler à la fin de la fabrication.
- Option virement : "Pour valider votre commande, effectuez le virement de {{acompte}} avec la référence {{reference}}. Votre commande est lancée dès réception." (IBAN depuis les variables d'environnement.)

## Contact `/contact`
**Titre de page** : Contact | 6 de carreau
- H1 : *Parlons de votre diamant.*
- Texte : Une question, une autre forme de taille, un délai plus court, une pierre de plus de 3 carats, un partenariat : écrivez-nous, nous répondons sous ⟦48 heures ouvrées⟧.
- Formulaire : prénom, nom, email, téléphone (facultatif), sujet (menu : question, autre forme de taille, délai accéléré, pierre de plus de 3 carats, partenariat professionnel, autre), message. Si le sujet est "partenariat professionnel" (ou `?sujet=partenariat`), afficher : "Wedding planners, bijoutiers indépendants, salons de toilettage : proposez un souvenir d'exception à vos clients. Précisez votre activité et votre ville." Aucune rémunération mentionnée ⟦à définir⟧.
- Consentement : "En envoyant ce formulaire, vous acceptez que vos données soient utilisées pour répondre à votre demande (voir la politique de confidentialité)."

## Emails
**Confirmation client** (objet : "Votre commande 6 de carreau {{reference}}") : Bonjour {{prenom}}, merci pour votre confiance. Voici votre commande : {{recap}}. Acompte réglé : {{acompte}}. Solde de {{solde}} à régler à la fin de la fabrication, avant l'envoi de votre diamant. Votre kit de collecte vous sera envoyé ⟦délai⟧. Le délai indicatif est de {{delai}} à compter de la réception de votre échantillon. Une question : répondez à cet email. Cordialement, 6 de carreau.
**Notification interne** (objet : "Nouvelle commande {{reference}}") : toutes les données de la commande, l'adresse de livraison du kit, le mode de paiement, le lien du paiement Stripe.
**Solde (modèle manuel dans `docs/`)** : Bonjour {{prenom}}, la fabrication de votre diamant est terminée. Pour le recevoir, il reste à régler le solde de {{solde}} : {{lien}}. Dès réception, nous l'expédions, assuré et suivi.

---

## Illustrations (SVG à dessiner)
Sept illustrations au trait fin rouge (épaisseur constante, fond transparent), une par chapitre du voyage, dans l'esprit d'une gravure de joaillerie : I un losange à facettes, II un coffret, III une mèche de cheveux, IV une braise, V un cristal en formation, VI une pierre taillée vue de dessus, VII un écrin ouvert. Interdits : schémas techniques, atomes, réseaux cristallins, éprouvettes, machines, blouses.

## Pastilles de couleur (rendu indicatif, à remplacer par de vraies photos)
ambre `#C98A12`, vert `#9DB832`, rouge `#B5403A`, noir `#16161A`, rose `#F0B6CB`, bleu `#7FA4D6`, incolore `#EEF2F5` (avec liseré gris `#D8DDE2`).

---

## Points ouverts (⟦ ⟧) et valeur par défaut tant qu'ils ne sont pas tranchés
| Point | À obtenir de | Défaut |
|---|---|---|
| Croissance, purification, taille et polissage réalisés en Suisse (hypothèse retenue) | laboratoire | écrire "cultivé et taillé en Suisse" |
| Validation de chaque étape par un spécialiste responsable | laboratoire | phrase conservée (reprise du site du laboratoire) |
| Mode d'expédition des diamants (transporteur sécurisé, expédition directe par le laboratoire ou via la France) | laboratoire, transporteurs | "livraison assurée, remise contre signature" (voir `docs/logistique.md`) |
| Contenu exact du certificat 6 de carreau | laboratoire | décrire seulement : numéro unique et caractéristiques |
| Photos ou vidéos de process, traitement individuel de chaque échantillon | laboratoire | ne pas promettre, parler de "parcours suivi" |
| Contenu du kit, quantité de cheveux | laboratoire | renvoyer à la notice du kit |
| Politique en cas d'échec de croissance | laboratoire | à fixer avant ouverture des ventes (bloquant) |
| Analyse ou conservation de l'échantillon | laboratoire | aucune promesse (bloquant pour la confidentialité) |
| Formalités douanières France et Suisse, TVA à l'import | transitaire | coût inclus dans le prix, à valider par devis |
| Zones de livraison | Jean-René | France métropolitaine |
| Délai d'envoi du kit, délai de réponse contact | Jean-René | "sous quelques jours", "48 heures ouvrées" |
| Rémunération des partenaires professionnels | Jean-René | non mentionnée |
| Sertissage, prestataire signé | Jean-René | bandeau "Bientôt" |
| Texte juridique (rétractation, CGV) | juriste | `LEGAL.md` |
