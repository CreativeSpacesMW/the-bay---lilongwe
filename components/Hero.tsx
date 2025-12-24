
import React from 'react';

const Hero: React.FC = () => {
  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToRes = () => {
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 hover:scale-110"
        style={{ backgroundImage: `url('https://picsum.photos/seed/baytawa/1920/1080')` }}
      >
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black via-transparent to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-amber-400 font-bold tracking-[0.3em] uppercase mb-4 animate-pulse">LILONGWE'S FINEST</p>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter drop-shadow-lg">
          THE <span className="gold-gradient italic">BAY</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/80 mb-10 font-light max-w-2xl mx-auto">
          Modern Multi-Cuisine Excellence. Discover the legendary <span className="text-amber-400 font-semibold">Bay Tawas</span> and exotic flavors from around the globe.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button 
            onClick={scrollToRes}
            className="w-full md:w-auto px-10 py-4 bg-amber-400 text-black font-bold uppercase tracking-widest hover:bg-amber-500 transition-colors rounded-sm shadow-xl"
          >
            Book a Table
          </button>
          <button 
            onClick={scrollToMenu}
            className="w-full md:w-auto px-10 py-4 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all rounded-sm"
          >
            Explore Menu
          </button>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
