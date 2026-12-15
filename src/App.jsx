import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Highlights from './components/Highlights.jsx';
import Menu from './components/Menu.jsx';
import Reservation from './components/Reservation.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import MobileCartBar from './components/MobileCartBar.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#carte">Aller à la carte</a>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Menu />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <CartDrawer />
      <MobileCartBar />
    </>
  );
}
