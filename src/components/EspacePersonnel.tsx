export default function EspacePersonnel() {
  return (
    <section className="esp">
      <div className="wrap">
        <div className="espace">
          <div className="rv">
            <h3>Votre espace personnel.</h3>
            <div className="rule" />
            <p className="lead">
              À la commande, vous recevez un identifiant unique. Il ouvre votre espace, où vous
              suivez la naissance de votre diamant, étape après étape.
            </p>
            <ul className="esp-list">
              <li>
                <b>L&apos;étape en cours</b>
                <span>
                  Vous savez à tout moment où en est votre diamant, de la réception de la mèche
                  jusqu&apos;à la remise.
                </span>
              </li>
              <li>
                <b>Les photos des étapes clés</b>
                <span>
                  Des images des grands moments de sa fabrication sont partagées dans votre espace.
                </span>
              </li>
              <li>
                <b>Un échange direct</b>
                <span>
                  Une question, une pensée à partager : vous échangez avec nous à chaque étape.
                </span>
              </li>
            </ul>
          </div>
          <div className="suivi rv d1" aria-label="Exemple d&apos;espace de suivi">
            <div className="hd">
              <span>Votre diamant</span>
              <b>Exemple de suivi</b>
            </div>
            <ol>
              <li className="ok">Le choix<i>Terminé</i></li>
              <li className="ok">Le kit<i>Terminé</i></li>
              <li className="ok">La mèche<i>Terminé</i></li>
              <li className="ok">La braise<i>Terminé</i></li>
              <li className="now">La pression<i>En cours</i></li>
              <li>La taille<i>À venir</i></li>
              <li>La remise<i>À venir</i></li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
