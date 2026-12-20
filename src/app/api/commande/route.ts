import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import {
  SIZES, COLORS, calcTotal, fmtEur, moyenPaiement, generateOrderId, PRIX_IGI,
} from '@/lib/order';
import { delai } from '@/config/site';

// In-memory rate limiting (per server instance): 5 requests per IP per 10 min
const rateMap = new Map<string, { count: number; reset: number }>();
function checkRate(ip: string): boolean {
  const now = Date.now();
  const e = rateMap.get(ip);
  if (!e || now > e.reset) { rateMap.set(ip, { count: 1, reset: now + 600_000 }); return true; }
  if (e.count >= 5) return false;
  e.count++;
  return true;
}

const VALID_OCCASIONS = new Set(['animal', 'mariage', 'naissance', 'anniversaire', 'autre']);
const OCCASION_LABEL: Record<string, string> = {
  animal: 'Animal', mariage: 'Mariage', naissance: 'Bébé',
  anniversaire: 'Anniversaire', autre: 'Autre',
};
const SHAPE_LABELS = new Set([
  'Brillant', 'Émeraude', 'Radiant', 'Asscher', 'Princess', 'Cœur', 'Ovale', 'Poire', 'Coussin',
]);

function bad(msg: string) {
  return NextResponse.json({ error: msg }, { status: 400 });
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown';

  if (!checkRate(ip)) {
    return NextResponse.json(
      { error: 'Trop de demandes. Réessayez dans quelques minutes.' },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); }
  catch { return bad('Requête invalide.'); }

  // Honeypot
  if (body.hp) return NextResponse.json({ orderId: 'TEST' });

  const {
    prenom, nom, email, telephone, adresse, cgv,
    forme, tailleIndex, couleur, gravure, occasion, nomCertificat, igi, histoire,
  } = body;

  if (typeof prenom !== 'string' || !prenom.trim()) return bad('Le prénom est obligatoire.');
  if (typeof nom !== 'string' || !nom.trim()) return bad('Le nom est obligatoire.');
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    return bad("L'adresse e-mail est invalide.");
  if (typeof telephone !== 'string' || !telephone.trim()) return bad('Le téléphone est obligatoire.');
  if (typeof adresse !== 'string' || !adresse.trim()) return bad("L'adresse de livraison est obligatoire.");
  if (cgv !== true) return bad('Vous devez accepter les conditions générales de vente.');

  if (typeof tailleIndex !== 'number' || !Number.isInteger(tailleIndex) ||
      tailleIndex < 0 || tailleIndex >= SIZES.length)
    return bad('Taille invalide.');
  const sz = SIZES[tailleIndex];
  if (!sz.orderableOnline) return bad("Cette taille n'est pas disponible en ligne.");

  if (typeof forme !== 'string' || !SHAPE_LABELS.has(forme)) return bad('Forme invalide.');
  if (typeof couleur !== 'string' || !COLORS.find((c) => c.label === couleur)) return bad('Couleur invalide.');

  const occ = typeof occasion === 'string' ? occasion.trim() : '';
  if (occ && !VALID_OCCASIONS.has(occ)) return bad('Occasion invalide.');

  const nomCert = typeof nomCertificat === 'string' ? nomCertificat.trim().slice(0, 40) : '';
  const gravureSafe = typeof gravure === 'string' ? gravure.trim().slice(0, 24) : '';
  const histoireSafe = typeof histoire === 'string' ? histoire.trim().slice(0, 500) : '';
  const igiOpt = igi === true;

  const total = calcTotal(tailleIndex, igiOpt);
  if (total === null) return bad('Tarif non disponible.');

  const acompteVal = total / 2;
  const soldeVal = total / 2;
  const orderId = generateOrderId();

  const prenomS = (prenom as string).trim();
  const nomS = (nom as string).trim();
  const emailS = (email as string).trim().toLowerCase();
  const telS = (telephone as string).trim();
  const adrS = (adresse as string).trim();
  const occLabel = occ ? (OCCASION_LABEL[occ] ?? '') : '';
  const mp = moyenPaiement(acompteVal);

  const dateHeure = new Date().toLocaleString('fr-FR', {
    timeZone: 'Europe/Paris',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  });

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.log('[commande] RESEND_API_KEY absent, e-mail simulé :', {
        orderId, prenomS, nomS, emailS, forme: forme as string,
        carat: sz.carat, couleur: couleur as string, total,
      });
      return NextResponse.json({ orderId });
    }
    return NextResponse.json(
      { error: 'Service non configuré. Contactez-nous à contact@6decarreau.com.' },
      { status: 500 }
    );
  }

  const resend = new Resend(resendKey);
  const notifEmail = process.env.NOTIFICATION_EMAIL ?? 'jean-rene@6decarreau.com';

  const fTotal = fmtEur(total);
  const fAcompte = fmtEur(acompteVal);
  const fSolde = fmtEur(soldeVal);
  const fCarat = String(sz.carat).replace('.', ',');
  const fMm = String(sz.diameterMm).replace('.', ',');

  const emailData = {
    orderId, prenomS, nomS, emailS, telS, adrS,
    forme: forme as string, fCarat, fMm, couleur: couleur as string,
    gravure: gravureSafe, histoire: histoireSafe,
    occLabel, nomCert, igiOpt,
    fTotal, fAcompte, fSolde, delai, mp, dateHeure,
  };

  try {
    const [r1, r2] = await Promise.all([
      resend.emails.send({
        from: '6 de carreau <commande@6decarreau.com>',
        replyTo: 'jean-rene@6decarreau.com',
        to: emailS,
        subject: `Votre commande 6 de carreau ${orderId}`,
        html: clientHtml(emailData),
        text: clientText(emailData),
        headers: { 'X-Entity-Ref-ID': orderId },
      }),
      resend.emails.send({
        from: '6 de carreau <commande@6decarreau.com>',
        to: notifEmail,
        subject: `Nouvelle commande ${orderId} : ${fCarat} ct ${forme} ${couleur}, acompte ${fAcompte}`,
        text: notifText(emailData),
        headers: { 'X-Entity-Ref-ID': `${orderId}-notif` },
      }),
    ]);

    if (r1.error || r2.error) {
      console.error('[commande] Resend error:', r1.error ?? r2.error);
      return NextResponse.json(
        { error: `L'e-mail n'a pas pu être envoyé. Contactez-nous à contact@6decarreau.com en indiquant le numéro ${orderId}.` },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error('[commande] Resend exception:', (err as Error).message);
    return NextResponse.json(
      { error: "L'e-mail n'a pas pu être envoyé. Contactez-nous à contact@6decarreau.com." },
      { status: 500 }
    );
  }

  return NextResponse.json({ orderId });
}

// ── Email builders ─────────────────────────────────────────────────────────

type EmailData = {
  orderId: string; prenomS: string; nomS: string; emailS: string; telS: string; adrS: string;
  forme: string; fCarat: string; fMm: string; couleur: string;
  gravure: string; histoire: string; occLabel: string; nomCert: string; igiOpt: boolean;
  fTotal: string; fAcompte: string; fSolde: string; delai: string; mp: string; dateHeure: string;
};

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function clientHtml(d: EmailData): string {
  const rows = [
    `<tr><td style="color:#6a6a6a;padding:3px 0;">Forme</td><td style="padding:3px 0;">${esc(d.forme)}</td></tr>`,
    `<tr><td style="color:#6a6a6a;padding:3px 0;">Taille</td><td style="padding:3px 0;">${esc(d.fCarat)} ct (${esc(d.fMm)} mm en brillant rond)</td></tr>`,
    `<tr><td style="color:#6a6a6a;padding:3px 0;">Couleur</td><td style="padding:3px 0;">${esc(d.couleur)}</td></tr>`,
    ...(d.gravure ? [`<tr><td style="color:#6a6a6a;padding:3px 0;">Gravure</td><td style="padding:3px 0;">${esc(d.gravure)}</td></tr>`] : []),
    ...(d.occLabel ? [`<tr><td style="color:#6a6a6a;padding:3px 0;">Occasion</td><td style="padding:3px 0;">${esc(d.occLabel)}</td></tr>`] : []),
    `<tr><td style="color:#6a6a6a;padding:3px 0;">Certificat IGI</td><td style="padding:3px 0;">${d.igiOpt ? `Oui (+${fmtEur(PRIX_IGI)})` : 'Non'}</td></tr>`,
    `<tr><td style="color:#6a6a6a;padding:3px 0;">Nom sur le certificat</td><td style="padding:3px 0;">${esc(d.nomCert || (d.prenomS + ' ' + d.nomS))}</td></tr>`,
  ].join('');

  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F7F2E9;">
<span style="display:none;max-height:0;overflow:hidden;mso-hide:all;">Nous avons bien reçu votre commande. Votre lien de paiement arrive sous 24&nbsp;h.&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;&#847;</span>
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F7F2E9;">
<tr><td align="center" style="padding:30px 20px;">
<table width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;font-family:Georgia,'Times New Roman',serif;color:#101116;font-size:15px;line-height:1.65;">
<tr><td style="padding-bottom:20px;">
  <img src="https://6decarreau.com/brand/losange-rouge.png" width="44" height="44" alt="6 de carreau" style="display:block;">
</td></tr>
<tr><td style="padding-bottom:28px;">
  <div style="height:2px;width:120px;background:linear-gradient(to right,#D20000,#F7F2E9);"></div>
</td></tr>
<tr><td>
<p>Bonjour ${esc(d.prenomS)},</p>
<p>Merci : nous avons bien reçu votre commande, et nous en sommes honorés. Voici ce que vous avez choisi.</p>
<p style="font-weight:bold;margin-bottom:6px;">Votre diamant</p>
<table cellpadding="0" cellspacing="0" border="0" style="font-size:15px;font-family:Georgia,'Times New Roman',serif;width:100%;margin-bottom:20px;">
${rows}
</table>
<p style="font-weight:bold;margin-bottom:6px;">Votre règlement</p>
<table cellpadding="0" cellspacing="0" border="0" style="font-size:15px;font-family:Georgia,'Times New Roman',serif;width:100%;margin-bottom:20px;">
<tr><td style="color:#6a6a6a;padding:3px 0;">Prix total TTC</td><td style="padding:3px 0;">${esc(d.fTotal)}</td></tr>
<tr><td style="color:#6a6a6a;padding:3px 0;">Acompte de 50 %</td><td style="padding:3px 0;">${esc(d.fAcompte)}</td></tr>
<tr><td style="color:#6a6a6a;padding:3px 0;">Solde à la fin de la fabrication</td><td style="padding:3px 0;">${esc(d.fSolde)}</td></tr>
</table>
<p style="font-weight:bold;margin-bottom:6px;">Et maintenant</p>
<ol style="margin:0 0 20px;padding-left:20px;">
<li style="margin-bottom:8px;">Sous 24 h, nous vous contacterons par e-mail avec votre lien de paiement sécurisé et nos coordonnées bancaires. Vous réglez l'acompte comme vous le souhaitez, par carte ou par virement.</li>
<li style="margin-bottom:8px;">Dès réception de votre acompte, nous vous envoyons votre kit de collecte, sous quelques jours, avec sa notice et sa fiche d'identification. Nous recommandons environ 5 g de cheveux ou de poils.</li>
<li style="margin-bottom:8px;">Vous nous renvoyez votre échantillon, protégé. Votre diamant est alors cultivé, taillé et poli en Suisse : comptez ${esc(d.delai)} à compter de la réception de votre échantillon.</li>
<li>Vous suivez chaque étape, puis votre diamant vous est remis contre signature, avec son écrin et son certificat 6 de carreau.</li>
</ol>
<p>Votre numéro de commande est <strong>${esc(d.orderId)}</strong> : indiquez-le dans chacun de vos échanges et dans la référence de votre virement.</p>
<p>Une question ? Répondez simplement à cet e-mail.</p>
<p>Jean-René Bollecker<br>Fondateur, 6 de carreau<br>contact@6decarreau.com</p>
</td></tr>
<tr><td style="border-top:1px solid rgba(16,17,22,.14);padding-top:20px;margin-top:32px;font-size:12px;color:#828282;line-height:1.5;">
6 DE CARREAU, 68 rue Clémenceau, 06480 La Colle-sur-Loup.<br>
<a href="https://6decarreau.com/cgv" style="color:#828282;">Conditions générales de vente</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

function clientText(d: EmailData): string {
  const lines: string[] = [
    `Bonjour ${d.prenomS},`,
    '',
    "Merci : nous avons bien reçu votre commande, et nous en sommes honorés. Voici ce que vous avez choisi.",
    '',
    'Votre diamant',
    `- Forme : ${d.forme}`,
    `- Taille : ${d.fCarat} ct (${d.fMm} mm en brillant rond)`,
    `- Couleur : ${d.couleur}`,
    ...(d.gravure ? [`- Gravure : ${d.gravure}`] : []),
    ...(d.occLabel ? [`- Occasion : ${d.occLabel}`] : []),
    `- Certificat IGI en option : ${d.igiOpt ? `Oui (+${fmtEur(PRIX_IGI)})` : 'Non'}`,
    `- Nom sur le certificat : ${d.nomCert || (d.prenomS + ' ' + d.nomS)}`,
    '',
    'Votre règlement',
    `- Prix total TTC : ${d.fTotal}`,
    `- Acompte de 50 % à la commande : ${d.fAcompte}`,
    `- Solde de 50 % à la fin de la fabrication, avant l'envoi de votre diamant : ${d.fSolde}`,
    '',
    'Et maintenant',
    "1. Sous 24 h, nous vous contacterons par e-mail avec votre lien de paiement sécurisé et nos coordonnées bancaires. Vous réglez l'acompte comme vous le souhaitez, par carte ou par virement.",
    "2. Dès réception de votre acompte, nous vous envoyons votre kit de collecte, sous quelques jours, avec sa notice et sa fiche d'identification. Nous recommandons environ 5 g de cheveux ou de poils.",
    `3. Vous nous renvoyez votre échantillon, protégé. Votre diamant est alors cultivé, taillé et poli en Suisse : comptez ${d.delai} à compter de la réception de votre échantillon.`,
    "4. Vous suivez chaque étape, puis votre diamant vous est remis contre signature, avec son écrin et son certificat 6 de carreau.",
    '',
    `Votre numéro de commande est ${d.orderId} : indiquez-le dans chacun de vos échanges et dans la référence de votre virement.`,
    '',
    'Une question ? Répondez simplement à cet e-mail.',
    '',
    'Jean-René Bollecker',
    'Fondateur, 6 de carreau',
    'contact@6decarreau.com',
    '',
    '---',
    '6 DE CARREAU, 68 rue Clémenceau, 06480 La Colle-sur-Loup.',
    'Conditions générales de vente : https://6decarreau.com/cgv',
  ];
  return lines.join('\n');
}

function notifText(d: EmailData): string {
  const lines: string[] = [
    'Nouvelle commande à traiter.',
    '',
    `Identifiant : ${d.orderId}`,
    `Date et heure : ${d.dateHeure}`,
    '',
    'Client',
    `- ${d.prenomS} ${d.nomS}`,
    `- E-mail : ${d.emailS}`,
    `- Téléphone : ${d.telS}`,
    `- Adresse de livraison : ${d.adrS}`,
    '',
    'Diamant',
    `- Forme : ${d.forme}`,
    `- Taille : ${d.fCarat} ct (${d.fMm} mm)`,
    `- Couleur : ${d.couleur}`,
    `- Gravure : ${d.gravure || 'Aucune'}`,
    `- Histoire du client : ${d.histoire || 'Non renseignée'}`,
    `- Occasion : ${d.occLabel || 'Non renseignée'}`,
    `- Certificat IGI : ${d.igiOpt ? 'Oui' : 'Non'}`,
    `- Nom sur le certificat : ${d.nomCert || ('Nom du client (champ vide) : ' + d.prenomS + ' ' + d.nomS)}`,
    '',
    'Montants',
    `- Total TTC : ${d.fTotal}`,
    `- Acompte à encaisser : ${d.fAcompte}`,
    `- Solde : ${d.fSolde}`,
    `- Moyen de paiement possible pour l'acompte : ${d.mp}`,
    '',
    'À faire',
    "1. Créer le lien de paiement Qonto pour l'acompte (si carte possible).",
    '2. Envoyer l\'e-mail de paiement au client, depuis Zoho, sous 24 h (modèle ci-dessous), avec le lien et l\'IBAN.',
    '3. À réception de l\'acompte : lancer l\'envoi du kit.',
    '',
    '---',
    'Modele e-mail 3 (paiement) — a copier dans Zoho',
    '',
    `Objet : Votre diamant 6 de carreau : reglement de votre acompte (${d.orderId})`,
    '',
    `Bonjour ${d.prenomS},`,
    '',
    `Merci pour votre commande ${d.orderId}. Voici de quoi regler votre acompte de ${d.fAcompte}, soit 50 % du prix de votre diamant. Vous choisissez ce qui vous convient.`,
    '',
    'Par carte bancaire (paiement securise)',
    'Lien de paiement : [lien Qonto de cette commande]',
    '',
    'Par virement',
    '- Beneficiaire : 6 DE CARREAU',
    '- IBAN : [IBAN Qonto]',
    '- BIC : [BIC Qonto]',
    `- Montant : ${d.fAcompte}`,
    `- Reference a indiquer : ${d.orderId}`,
    '',
    `Des reception de votre acompte, je vous envoie votre kit de collecte, sous quelques jours. Le solde de 50 %, soit ${d.fSolde}, vous sera demande a la fin de la fabrication, avant l'envoi de votre diamant.`,
    '',
    "Si quelque chose n'est pas clair, repondez simplement a ce message.",
    '',
    'Bien cordialement,',
    `Jean-Rene Bollecker — 6 de carreau — jean-rene@6decarreau.com`,
  ];
  return lines.join('\n');
}
