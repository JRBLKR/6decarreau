const FAQ = [
  {
    q: 'Est-ce un vrai diamant ?',
    a: "Oui. Un diamant de laboratoire a la même composition chimique, la même structure et les mêmes propriétés qu'un diamant extrait. Il est certifié authentique.",
  },
  {
    q: 'Comment est cultivé mon diamant ?',
    a: "Par la méthode HPHT, pour haute pression et haute température. Elle reproduit les conditions qui, dans les profondeurs de la Terre, transforment le carbone en diamant.",
  },
  {
    q: "Le diamant contient-il exactement le carbone de mes cheveux ?",
    a: "Il est cultivé à partir du carbone extrait de votre échantillon. Si la quantité est insuffisante, un carbone complémentaire peut être ajouté. Dans ce cas, nous vous le précisons avant la fabrication. Aucun test ne permet aujourd'hui de rattacher une pierre à une personne : c'est pourquoi nous avons mis en place un parcours de suivi détaillé plutôt qu'une promesse impossible à vérifier.",
  },
  {
    q: "Quelle quantité de cheveux faut-il ?",
    a: "Environ 5 g de cheveux ou de poils. Le kit vous explique comment procéder. Pour une première mèche de bébé plus petite, contactez-nous : nous trouverons la meilleure solution.",
  },
  {
    q: "Combien de temps faut-il ?",
    a: "Entre 9 et 12 mois à compter de la réception de votre échantillon par le laboratoire. Un délai plus court est parfois possible : contactez-nous.",
  },
  {
    q: "Comment se déroule le paiement ?",
    a: "50 % à la commande (carte ou virement), 50 % à la fin de la fabrication, avant l'envoi de la pierre.",
  },
  {
    q: "Où est fabriqué mon diamant ?",
    a: "Il est cultivé, taillé et poli dans un laboratoire suisse spécialisé, sélectionné par 6 de carreau.",
  },
  {
    q: "Quels certificats recevrai-je ?",
    a: "Votre diamant est accompagné d'un certificat 6 de carreau. En option, il peut aussi être soumis à l'IGI, laboratoire gemmologique indépendant de référence, qui établit un rapport détaillé de ses caractéristiques (300 €).",
  },
  {
    q: "Puis-je annuler ma commande ?",
    a: "Votre diamant est fabriqué sur mesure à partir de votre échantillon. Le droit de rétractation ne s'applique pas à ce type de produit. Les conditions précises figurent dans les conditions générales de vente.",
  },
];

export default function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <h2 className="rv">Questions.</h2>
        <div className="rule rv" />
        {FAQ.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
