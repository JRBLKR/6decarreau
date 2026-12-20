export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="bg" />
      <i className="spark" style={{ left: '58%', top: '28%', animationDelay: '.4s' }} />
      <i className="spark" style={{ left: '72%', top: '46%', animationDelay: '1.9s' }} />
      <i className="spark" style={{ left: '66%', top: '62%', animationDelay: '3.1s' }} />
      <i className="spark" style={{ left: '84%', top: '34%', animationDelay: '2.4s' }} />
      <div className="wrap">
        <h1 className="rv">Un diamant unique, né de vos cheveux.</h1>
        <div className="rule rv d1" />
        <p className="lead rv d1">
          Le carbone d&apos;une mèche de cheveux, ou des poils de votre compagnon,
          devient un vrai diamant certifié, cultivé et taillé en Suisse.
        </p>
        <div className="btns rv d2">
          <a className="btn" href="#creer">Créer mon diamant</a>
          <a className="btn ghost" href="#voyage">Découvrir le processus</a>
        </div>
      </div>
    </header>
  );
}
