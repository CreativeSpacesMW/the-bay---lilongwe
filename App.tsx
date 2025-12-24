
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSlideshow from './components/MenuSlideshow';
import ReservationSystem from './components/ReservationSystem';
import Footer from './components/Footer';
import { MENU_DATA } from './data/menuData';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'menu', 'reservation', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && 
            scrollPosition >= element.offsetTop && 
            scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen marble-bg">
      <Header activeSection={activeSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="menu" className="py-20 bg-neutral-900/95 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 gold-gradient">Interactive Menu</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
            </div>
            <MenuSlideshow menuSlides={MENU_DATA.menu_slides} />
          </div>
        </section>

        <section id="reservation" className="py-20 bg-black/80">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 gold-gradient">Book Your Table</h2>
              <p className="text-neutral-400 max-w-lg mx-auto">Experience the legendary Bay Tawas with friends and family. Reservations highly recommended.</p>
            </div>
            <ReservationSystem />
          </div>
        </section>
      </main>

      <Footer />
      
      {/* Sticky Social Footer */}
      <div className="fixed bottom-0 left-0 w-full z-40 md:hidden bg-neutral-900/90 border-t border-amber-400/30 backdrop-blur-md">
        <div className="flex justify-around items-center py-3 text-amber-400">
          <a href="#" className="hover:scale-110 transition-transform">FB</a>
          <a href="#" className="hover:scale-110 transition-transform">IG</a>
          <a href="#" className="hover:scale-110 transition-transform">SC</a>
          <a href="#" className="hover:scale-110 transition-transform">TT</a>
          <div className="h-4 w-px bg-neutral-700"></div>
          <a href="tel:0995000058" className="bg-amber-400 text-black px-4 py-1 rounded-full text-sm font-bold">Call</a>
        </div>
      </div>
    </div>
  );
};

export default App;
