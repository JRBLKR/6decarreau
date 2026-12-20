import Image from 'next/image';

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a href="#top">
          <Image
            src="/brand/logo-horizontal-fond-clair.png"
            alt="6 de carreau"
            width={150}
            height={30}
            priority
            style={{ height: 30, width: 'auto' }}
          />
        </a>
        <ul>
          <li><a href="#histoires">Histoires</a></li>
          <li><a href="#creer">Votre diamant</a></li>
          <li><a href="#voyage">Le processus</a></li>
          <li><a href="#faq">Questions</a></li>
          <li><a className="btn" href="#creer">Créer mon diamant</a></li>
        </ul>
      </div>
    </nav>
  );
}
