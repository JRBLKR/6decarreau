import Promo from '@/components/Promo';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Histoires from '@/components/Histoires';
import Configurateur from '@/components/Configurateur';
import Suisse from '@/components/Suisse';
import VraiDiamant from '@/components/VraiDiamant';
import Voyage from '@/components/Voyage';
import EspacePersonnel from '@/components/EspacePersonnel';
import Faq from '@/components/Faq';
import Final from '@/components/Final';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Promo />
      <Nav />
      <Hero />
      <Histoires />
      <Configurateur />
      <Suisse />
      <VraiDiamant />
      <Voyage />
      <EspacePersonnel />
      <Faq />
      <Final />
      <Footer />
    </>
  );
}
