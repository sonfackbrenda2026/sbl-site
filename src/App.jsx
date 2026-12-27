import Creations from "./components/Creations";
import Chatbot from './components/Chatbot';
import PoserQuestion from './components/PoserQuestion';
import ContactEmail from './components/ContactEmail';
import Livraison from './components/Livraison';
import GuideMesures from './components/GuideMesures';
import WhatsAppFloat from './components/WhatsAppFloat';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Creations />
      <About />
      <Livraison />
      <GuideMesures />
      <PoserQuestion />
      <ContactEmail />
      <Services />
      <Footer />
      <Chatbot />
      <WhatsAppFloat />
    </div>
  );
}
