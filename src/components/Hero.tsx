import React from 'react';
import { MapPin, ShieldCheck, Flame, Sparkles, ArrowRight, Award, UtensilsCrossed } from 'lucide-react';
import { STORE_DETAILS } from '../data/momozaData';

interface HeroProps {
  onOrderNow: () => void;
  onLocateStore: () => void;
  onViewRewards: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow, onLocateStore, onViewRewards }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#1E1715] via-[#2A1E1B] to-[#1E1715] text-amber-50 rounded-3xl mx-4 sm:mx-6 lg:mx-8 my-4 shadow-xl border border-amber-900/30">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column Text Content */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          
          {/* Pure Veg Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-inner">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>100% Pure Vegetarian Kitchen Guarantee</span>
            <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-xs">🌱 VEG ONLY</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-['Outfit'] leading-tight">
            North Lakhimpur's Favorite <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-amber-400 via-rose-400 to-amber-200 bg-clip-text text-transparent">
              Momo & Tea Haven
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-normal">
            Handcrafted <strong>100% Pure Veg Momos</strong> steamed fresh, crispy fried, or wok-seared in spicy jhol broth — paired perfectly with piping hot <strong>Assam Kullad Chai</strong> & thick cold coffee on <strong>KB Road</strong>.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg mx-auto lg:mx-0">
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-amber-400 font-['Outfit']">100%</div>
              <div className="text-[11px] text-slate-300 font-medium">Pure Veg Kitchen</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-amber-400 font-['Outfit']">18-25m</div>
              <div className="text-[11px] text-slate-300 font-medium">Fresh Lakhimpur Delivery</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-amber-400 font-['Outfit']">4.9 ★</div>
              <div className="text-[11px] text-slate-300 font-medium">1000+ Happy Foodies</div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <button
              onClick={onOrderNow}
              className="bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-slate-950 font-extrabold px-6 py-3.5 rounded-2xl text-base shadow-lg shadow-amber-900/40 hover:shadow-xl transition-all flex items-center gap-2 transform active:scale-95"
            >
              <UtensilsCrossed className="w-5 h-5 text-slate-950" />
              <span>Order Online Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onLocateStore}
              className="bg-white/10 hover:bg-white/15 text-white font-bold px-5 py-3.5 rounded-2xl text-sm border border-white/15 transition-all flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Malpani Chariali Store</span>
            </button>

            <button
              onClick={onViewRewards}
              className="bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 font-bold px-4 py-3.5 rounded-2xl text-sm border border-amber-500/30 transition-all flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-rose-400" />
              <span>Earn Points</span>
            </button>
          </div>

          {/* Location Badge */}
          <div className="pt-2 text-xs text-slate-400 flex items-center justify-center lg:justify-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Available at <strong>{STORE_DETAILS.address}</strong>, North Lakhimpur (Delivery within {STORE_DETAILS.deliveryRadiusKm} km)</span>
          </div>

        </div>

        {/* Right Column Visual Media */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            
            {/* Main Featured Visual */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-500/20 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1000&q=80"
                alt="Momoza Fresh Pure Veg Steamed Momos"
                className="w-full h-80 sm:h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="bg-amber-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Chef's Signature
                    </span>
                    <h3 className="text-white text-xl font-bold font-['Outfit'] mt-1">
                      Classic Steamed Paneer Momo
                    </h3>
                    <p className="text-slate-300 text-xs">Served with spicy garlic sauce & fresh sesame dip</p>
                  </div>
                  <div className="text-right">
                    <span className="text-amber-400 font-black text-2xl font-['Outfit']">₹90</span>
                    <span className="block text-[10px] text-slate-400">Half Plate (6 pcs)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Tea Card Badge */}
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-slate-900/95 border border-amber-500/30 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-xs animate-bounce-slow">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 text-2xl shrink-0">
                ☕
              </div>
              <div>
                <div className="text-xs font-bold text-amber-300">Fresh Assam Kullad Chai</div>
                <div className="text-[11px] text-slate-300">Brewed with crushed ginger & cardamom</div>
                <div className="text-xs font-extrabold text-white mt-0.5">Only ₹30</div>
              </div>
            </div>

            {/* Floating Pure Veg Stamp */}
            <div className="absolute -top-4 -right-4 bg-emerald-950 border border-emerald-400 text-emerald-300 p-3 rounded-2xl shadow-xl flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              <div>
                <div className="text-xs font-black text-white">100% VEG</div>
                <div className="text-[10px] text-emerald-200">Pure Kitchen Guarantee</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
