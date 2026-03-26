import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import About from '@/components/About';
import Reservations from '@/components/Reservations';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Menu />
      <About />
      <Reservations />
      <Footer />
    </main>
  );
}
