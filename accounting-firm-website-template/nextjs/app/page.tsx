import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Services from '@/components/sections/Services';
import Month from '@/components/sections/Month';
import Clients from '@/components/sections/Clients';
import Prices from '@/components/sections/Prices';
import Switch from '@/components/sections/Switch';
import Team from '@/components/sections/Team';
import Principle from '@/components/sections/Principle';
import Faq from '@/components/sections/Faq';
import Reviews from '@/components/sections/Reviews';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Services />
        <Month />
        <Clients />
        <Prices />
        <Switch />
        <Team />
        <Principle />
        <Faq />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
