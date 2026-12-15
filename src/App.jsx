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
      <About />
      <Creations />
      <Services />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
