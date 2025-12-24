
import React, { useState, useEffect } from 'react';
import { MenuSlide, MenuItem } from '../types';

interface MenuSlideshowProps {
  menuSlides: MenuSlide[];
}

const MenuSlideshow: React.FC<MenuSlideshowProps> = ({ menuSlides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredSlides, setFilteredSlides] = useState(menuSlides);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredSlides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredSlides.length) % filteredSlides.length);
  };

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredSlides(menuSlides);
      return;
    }

    const filtered = menuSlides
      .map(slide => ({
        ...slide,
        items: slide.items.filter(item => 
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }))
      .filter(slide => slide.items.length > 0);

    setFilteredSlides(filtered);
    setCurrentIndex(0);
  }, [searchTerm, menuSlides]);

  const currentSlide = filteredSlides[currentIndex];

  if (filteredSlides.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-neutral-500 mb-4">No menu items match your search.</p>
        <button 
          onClick={() => setSearchTerm('')}
          className="text-amber-400 border border-amber-400 px-6 py-2 rounded hover:bg-amber-400 hover:text-black transition-colors"
        >
          Clear Search
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Search & Category Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="relative flex-1 md:max-w-md">
          <input 
            type="text" 
            placeholder="Search our menu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-neutral-800 border-2 border-white/10 rounded-full px-6 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex items-center space-x-4 bg-neutral-800 p-2 rounded-full border border-white/5">
          <button 
            onClick={prevSlide}
            className="p-2 hover:bg-amber-400 hover:text-black rounded-full transition-colors"
            aria-label="Previous Category"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          <span className="text-sm font-bold text-amber-400 whitespace-nowrap px-2">
            PAGE {currentIndex + 1} OF {filteredSlides.length}
          </span>
          <button 
            onClick={nextSlide}
            className="p-2 hover:bg-amber-400 hover:text-black rounded-full transition-colors"
            aria-label="Next Category"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* The Slide Content */}
      <div className="bg-black/40 border border-white/10 rounded-2xl p-6 md:p-10 min-h-[500px] animate-fade-in relative overflow-hidden">
        {/* Subtle Decorative Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/5 blur-[100px] -z-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-400/5 blur-[100px] -z-10 rounded-full"></div>

        <h3 className="text-2xl md:text-3xl font-bold mb-8 uppercase tracking-widest text-center border-b border-white/10 pb-4">
          {currentSlide.category}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {currentSlide.items.map((item, idx) => (
            <div key={idx} className="group cursor-default">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg group-hover:text-amber-400 transition-colors">{item.name}</h4>
                <div className="flex items-center space-x-2">
                   <div className="flex-1 border-b border-dotted border-white/20 min-w-[20px] mx-2"></div>
                   <span className="font-mono text-amber-400 font-bold whitespace-nowrap">
                    MK {item.price.toLocaleString()}
                   </span>
                </div>
              </div>
              {item.description && (
                <p className="text-sm text-neutral-400 italic font-light line-clamp-2">
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Swipe Tip for Mobile */}
      <p className="text-center text-neutral-600 text-xs mt-6 uppercase tracking-widest md:hidden">
        Tap arrows or use controls to browse
      </p>
    </div>
  );
};

export default MenuSlideshow;
