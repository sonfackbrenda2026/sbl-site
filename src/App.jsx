import Galerie from "./components/Galerie";
import Chatbot from './components/Chatbot';
import EnvoyerModele from './components/EnvoyerModele';
import PoserQuestion from './components/PoserQuestion';
import ContactEmail from './components/ContactEmail';
import Livraison from './components/Livraison';
import GuideMesures from './components/GuideMesures';
import WhatsAppFloat from './components/WhatsAppFloat';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Creations from './components/Creations';
import Services from './components/Services';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Galerie />
      <About />
      <Creations />
      <EnvoyerModele />
      <Livraison />
      <GuideMesures />
      <PoserQuestion />
      <ContactEmail />
      <Services />
      <Footer />
      <WhatsAppFloat />
      <Chatbot />
    </div>
  );
}
