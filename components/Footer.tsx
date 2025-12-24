
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black pt-20 pb-24 md:pb-12 text-white relative">
      {/* Decorative Marble Overlay */}
      <div className="absolute inset-0 marble-bg opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 border-2 border-amber-400 flex items-center justify-center font-bold text-xl text-amber-400 rotate-45">
                <span className="-rotate-45">B</span>
              </div>
              <span className="text-2xl font-bold tracking-widest gold-gradient uppercase">The Bay</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs italic">
              Experience the pinnacle of culinary artistry in Lilongwe. From traditional Tandoor to modern Chinese, we bring the world to your plate.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'snapchat', 'tiktok'].map(platform => (
                <a 
                  key={platform} 
                  href="#" 
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-amber-400 hover:border-amber-400 hover:text-black transition-all"
                  aria-label={platform}
                >
                  <span className="capitalize text-[10px] font-bold">{platform[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-amber-400 font-bold uppercase tracking-widest mb-8 border-l-2 border-amber-400 pl-4">Visit Us</h4>
            <ul className="space-y-4 text-neutral-400 text-sm">
              <li className="flex items-start space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Paul Kagame Road, Kirk,<br />Lilongwe, Malawi</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:0995000058" className="hover:text-amber-400 transition-colors tracking-widest font-bold">0995 00 00 58</a>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Opens Daily: 11:00 AM - Late</span>
              </li>
            </ul>
          </div>

          {/* Map / Quick Links */}
          <div>
            <h4 className="text-amber-400 font-bold uppercase tracking-widest mb-8 border-l-2 border-amber-400 pl-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-4">
              <a href="#menu" className="text-neutral-400 hover:text-white transition-colors uppercase text-xs tracking-widest">Menu</a>
              <a href="#reservation" className="text-neutral-400 hover:text-white transition-colors uppercase text-xs tracking-widest">Bookings</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors uppercase text-xs tracking-widest">Specials</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors uppercase text-xs tracking-widest">Events</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors uppercase text-xs tracking-widest">Privacy</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors uppercase text-xs tracking-widest">Careers</a>
            </div>
            <div className="mt-8 border border-white/10 rounded overflow-hidden grayscale contrast-125 opacity-50 hover:opacity-100 transition-opacity">
               <img src="https://picsum.photos/seed/lilongwemap/300/150" alt="Location Map" className="w-full object-cover" />
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-600 uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} THE BAY MW. ALL RIGHTS RESERVED.</p>
          <p className="mt-4 md:mt-0">MADE WITH ELEGANCE IN LILONGWE</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
