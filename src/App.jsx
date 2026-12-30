import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import InstagramShowcase from './components/InstagramShowcase';
import FAQ from './components/FAQ';
import Allergens from './components/Allergens';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingInstagram from './components/FloatingInstagram';
import './App.css';

function App() {
  useEffect(() => {
    // The browser may look for the fragment before React has mounted the sections.
    const hash = window.location.hash;
    const section = document.getElementById(hash.slice(1));
    if (!section || !section.matches('main > section')) return;

    section.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <InstagramShowcase />
        <FAQ />
        <Allergens />
        <Contact />
      </main>
      <Footer />
      <aside aria-label="Instagram">
        <FloatingInstagram />
      </aside>
    </div>
  );
}

export default App;
