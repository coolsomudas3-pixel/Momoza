import React, { useState } from 'react';
import { 
  MapPin, 
  PhoneCall, 
  Clock, 
  Navigation, 
  Compass, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  Bike,
  ExternalLink
} from 'lucide-react';
import { STORE_DETAILS } from '../data/momozaData';

export const StoreLocator: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState('Malpani Chariali');

  // Distance calculator lookup table for Lakhimpur areas
  const areaDistanceMap: Record<string, { dist: string; time: string; fee: string }> = {
    'Malpani Chariali': { dist: '0.1 km', time: '10-12 mins', fee: 'FREE' },
    'KB Road': { dist: '0.3 km', time: '12-15 mins', fee: 'FREE' },
    'CD Road': { dist: '1.2 km', time: '15-18 mins', fee: 'FREE above ₹299' },
    'Ward No. 8': { dist: '1.8 km', time: '18-20 mins', fee: 'FREE above ₹299' },
    'Circuit House Road': { dist: '2.4 km', time: '20-22 mins', fee: 'FREE above ₹299' },
    'North Lakhimpur College Road': { dist: '2.9 km', time: '22-25 mins', fee: 'FREE above ₹299' },
    'Bypass Chariali': { dist: '4.1 km', time: '25-28 mins', fee: '₹25' },
    'Saboti': { dist: '5.2 km', time: '28-32 mins', fee: '₹25' },
    'Nakari': { dist: '3.5 km', time: '22-25 mins', fee: 'FREE above ₹299' },
  };

  const currentDist = areaDistanceMap[selectedArea] || { dist: '2.0 km', time: '20 mins', fee: 'FREE above ₹299' };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 text-amber-900 px-3.5 py-1 rounded-full text-xs font-bold">
          <MapPin className="w-4 h-4 text-amber-600" />
          <span>NORTH LAKHIMPUR, ASSAM</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit']">
          Visit Momoza at KB Road
        </h2>
        <p className="text-slate-600 text-sm leading-relaxed">
          Located right at the heart of <strong>Malpani Chariali</strong>, North Lakhimpur. Step in for hot steamed momos, freshly brewed Kullad Chai, or order fast delivery to your home.
        </p>
      </div>

      {/* Main Grid: Info + Visual Map */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Store Details */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/10 shadow-xl flex flex-col justify-between space-y-6">
          
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2.5 py-1 rounded-full border border-emerald-300 inline-block mb-1">
                  ● OPEN NOW
                </span>
                <h3 className="text-2xl font-black text-slate-900 font-['Outfit']">
                  Momoza Flagship Outlet
                </h3>
              </div>
            </div>

            {/* Address Info */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-amber-100 rounded-xl text-amber-800 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-slate-900 font-bold">Address</strong>
                  <span>{STORE_DETAILS.address}, {STORE_DETAILS.landmark}</span>
                  <span className="block text-slate-500">{STORE_DETAILS.city}, {STORE_DETAILS.state} - {STORE_DETAILS.pincode}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-amber-100 rounded-xl text-amber-800 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-slate-900 font-bold">Working Hours</strong>
                  <span>{STORE_DETAILS.openingHours}</span>
                  <span className="block text-emerald-700 font-bold text-xs mt-0.5">Fresh Momos & Chai Served All Day</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-amber-100 rounded-xl text-amber-800 shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-slate-900 font-bold">Phone & WhatsApp</strong>
                  <a href={`tel:${STORE_DETAILS.phone}`} className="text-amber-800 hover:underline font-extrabold text-base">
                    {STORE_DETAILS.phone}
                  </a>
                </div>
              </div>

            </div>

            {/* Store Features */}
            <div className="border-t border-slate-100 pt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-900 p-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Pure Veg</span>
              </div>
              <div className="flex items-center gap-1.5 bg-amber-50 text-amber-900 p-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Air Conditioned</span>
              </div>
              <div className="flex items-center gap-1.5 bg-purple-50 text-purple-900 p-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Free High-Speed Wi-Fi</span>
              </div>
              <div className="flex items-center gap-1.5 bg-sky-50 text-sky-900 p-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Parking Available</span>
              </div>
            </div>
          </div>

          {/* Direct Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(`${STORE_DETAILS.name}, ${STORE_DETAILS.address}, ${STORE_DETAILS.city}`)}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white font-extrabold py-3 rounded-2xl shadow-md text-xs text-center flex items-center justify-center gap-2 transition-all"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Google Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={`tel:${STORE_DETAILS.phone}`}
              className="bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold p-3 rounded-2xl transition-colors"
              title="Call Store"
            >
              <PhoneCall className="w-5 h-5" />
            </a>
          </div>

        </div>

        {/* Right Column: Stylized Interactive Map Canvas & Distance Check */}
        <div className="lg:col-span-7 bg-[#1C1614] rounded-3xl p-6 text-white shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden border border-amber-900/40">
          
          {/* Map Graphic Header */}
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-amber-400" />
                <h3 className="font-extrabold text-lg font-['Outfit'] text-amber-300">
                  Lakhimpur Map & Delivery Radius
                </h3>
              </div>
              <span className="text-xs bg-amber-500/20 text-amber-300 font-bold px-3 py-1 rounded-full border border-amber-500/30">
                KB Road Hub
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Select your location in North Lakhimpur to calculate delivery time & distance:
            </p>
          </div>

          {/* Interactive Stylized Map View */}
          <div className="relative h-64 sm:h-72 w-full bg-[#14100F] rounded-2xl border border-amber-900/30 overflow-hidden flex flex-col items-center justify-center p-4">
            
            {/* Grid Map Background Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1a18_1px,transparent_1px),linear-gradient(to_bottom,#1f1a18_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-60" />

            {/* Stylized Road Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <path d="M 0 140 Q 200 120 400 160 T 800 130" stroke="#f59e0b" strokeWidth="4" fill="none" />
              <path d="M 220 0 Q 240 150 210 300" stroke="#38bdf8" strokeWidth="3" fill="none" />
            </svg>

            {/* Momoza KB Road Pin Marker */}
            <div className="relative z-10 text-center animate-bounce-slow">
              <div className="w-14 h-14 bg-gradient-to-tr from-amber-500 to-rose-600 rounded-2xl p-1 shadow-2xl mx-auto flex items-center justify-center border-2 border-white">
                <span className="text-2xl">🥟</span>
              </div>
              <div className="bg-slate-900/95 border border-amber-500/50 text-white text-xs font-black px-3 py-1 rounded-full shadow-lg mt-2 inline-block font-['Outfit']">
                Momoza @ Malpani Chariali
              </div>
            </div>

            {/* Distance Info Overlay Card */}
            <div className="absolute bottom-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-amber-500/30 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Bike className="w-4 h-4 text-emerald-400" />
                <div>
                  <span className="font-bold text-white block">{selectedArea}</span>
                  <span className="text-[10px] text-slate-300">Distance from KB Road store</span>
                </div>
              </div>
              <div className="text-right">
                <span className="font-extrabold text-amber-400 text-sm block">{currentDist.time}</span>
                <span className="text-[10px] text-slate-300">{currentDist.dist} • Fee: {currentDist.fee}</span>
              </div>
            </div>

          </div>

          {/* Area Selector Dropdown */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-amber-200 block">
              Check Delivery from KB Road Store to Your Area:
            </label>
            <div className="flex flex-wrap gap-1.5">
              {STORE_DETAILS.popularAreas.map((a) => (
                <button
                  key={a}
                  onClick={() => setSelectedArea(a)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedArea === a
                      ? 'bg-amber-500 text-slate-950 font-extrabold shadow-sm'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Cafe Ambiance Gallery */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/10 shadow-lg space-y-4">
        <h3 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-600" />
          <span>The Momoza KB Road Experience</span>
        </h3>
        
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-16/10 group">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
              alt="Cozy Cafe Seating"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-2 text-xs font-bold text-slate-800 bg-slate-50 text-center">
              Cozy Cafe Seating & Ambiance
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-16/10 group">
            <img
              src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80"
              alt="Authentic Kullad Tea Preparation"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-2 text-xs font-bold text-slate-800 bg-slate-50 text-center">
              Authentic Assam Kullad Tea Brew
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-16/10 group">
            <img
              src="https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80"
              alt="Live Steaming Momos"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-2 text-xs font-bold text-slate-800 bg-slate-50 text-center">
              Live Steaming Pure Veg Momos
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
