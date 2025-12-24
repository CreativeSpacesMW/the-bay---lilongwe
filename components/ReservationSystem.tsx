
import React, { useState } from 'react';
import { ReservationType } from '../types';

const ReservationSystem: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: '2',
    type: ReservationType.STANDARD,
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log('Reservation Details:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-neutral-900 border-2 border-amber-400 p-10 rounded-2xl text-center max-w-2xl mx-auto shadow-2xl">
        <div className="w-20 h-20 bg-amber-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold mb-4 gold-gradient uppercase">Reservation Received!</h3>
        <p className="text-neutral-300 mb-8">
          Thank you, <span className="text-white font-bold">{formData.name}</span>. We've received your request for a <strong>{formData.type}</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
        </p>
        <p className="text-sm text-amber-400 mb-8">Our team will call you at {formData.phone} shortly to confirm availability.</p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="text-white underline tracking-widest uppercase text-sm hover:text-amber-400 transition-colors"
        >
          Make another booking
        </button>
      </div>
    );
  }

  return (
    <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden max-w-4xl mx-auto shadow-2xl flex flex-col md:flex-row">
      <div className="md:w-1/3 bg-black p-8 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
        <h3 className="text-2xl font-bold mb-4 gold-gradient tracking-tight">THE TAWA EXPERIENCE</h3>
        <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
          Our signature large-format platters require preparation time. For groups of 4 or more, the <span className="text-amber-400">Bay Tawa Special</span> is the ultimate shared dining experience.
        </p>
        <ul className="space-y-3 text-xs uppercase tracking-widest text-neutral-500 font-semibold">
          <li className="flex items-center space-x-2">
            <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
            <span>Perfect for groups</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
            <span>Signature spices</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
            <span>Live Tandoor</span>
          </li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="md:w-2/3 p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-1">
          <label className="block text-xs uppercase tracking-widest text-neutral-500 font-bold mb-2">Full Name</label>
          <input 
            required
            type="text" 
            className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-amber-400 outline-none transition-colors"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className="col-span-1">
          <label className="block text-xs uppercase tracking-widest text-neutral-500 font-bold mb-2">Phone Number</label>
          <input 
            required
            type="tel" 
            className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-amber-400 outline-none transition-colors"
            placeholder="0995 00 00 58"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>

        <div className="col-span-1">
          <label className="block text-xs uppercase tracking-widest text-neutral-500 font-bold mb-2">Date</label>
          <input 
            required
            type="date" 
            className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-amber-400 outline-none transition-colors"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />
        </div>

        <div className="col-span-1">
          <label className="block text-xs uppercase tracking-widest text-neutral-500 font-bold mb-2">Number of Guests</label>
          <select 
            className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-amber-400 outline-none transition-colors"
            value={formData.guests}
            onChange={(e) => setFormData({...formData, guests: e.target.value})}
          >
            {[1,2,3,4,5,6,7,8,10,12].map(n => <option key={n} value={n}>{n} Guests</option>)}
            <option value="12+">12+ Guests</option>
          </select>
        </div>

        <div className="col-span-2">
          <label className="block text-xs uppercase tracking-widest text-neutral-500 font-bold mb-2">Dining Type</label>
          <div className="flex space-x-4">
            <button 
              type="button"
              onClick={() => setFormData({...formData, type: ReservationType.STANDARD})}
              className={`flex-1 p-3 rounded border transition-all uppercase text-xs font-bold tracking-widest ${
                formData.type === ReservationType.STANDARD ? 'bg-amber-400 text-black border-amber-400' : 'bg-transparent text-white border-white/20'
              }`}
            >
              Standard Table
            </button>
            <button 
              type="button"
              onClick={() => setFormData({...formData, type: ReservationType.TAWA})}
              className={`flex-1 p-3 rounded border transition-all uppercase text-xs font-bold tracking-widest ${
                formData.type === ReservationType.TAWA ? 'bg-amber-400 text-black border-amber-400' : 'bg-transparent text-white border-white/20'
              }`}
            >
              Bay Tawa Special
            </button>
          </div>
        </div>

        <div className="col-span-2">
          <button 
            type="submit"
            className="w-full bg-white text-black py-4 rounded font-bold uppercase tracking-[0.2em] hover:bg-amber-400 hover:text-black transition-all shadow-lg active:scale-[0.98]"
          >
            Confirm Reservation Request
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReservationSystem;
