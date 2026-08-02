import React from 'react';
import { MapPin, PhoneCall, Mail, Clock, Heart, ShieldCheck, Instagram, Facebook } from 'lucide-react';
import { STORE_DETAILS } from '../data/momozaData';

interface FooterProps {
  setActiveTab: (tab: 'menu' | 'locator' | 'loyalty' | 'tracker' | 'about') => void;
  openPureVegModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, openPureVegModal }) => {
  return (
    <footer className="bg-[#14100F] text-slate-300 border-t border-amber-900/20 pt-12 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-rose-600 flex items-center justify-center text-amber-400 font-black text-lg">
                🥟
              </div>
              <span className="text-2xl font-black text-white font-['Outfit']">momoza</span>
              <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded">
                VEG
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              North Lakhimpur's premier <strong>100% Pure Veg Momo & Tea Hub</strong>. Handcrafted steamed momos, crispy fried delights, and fresh Assam Kullad Chai served at KB Road.
            </p>

            <button
              onClick={openPureVegModal}
              className="inline-flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-emerald-900 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Pure Veg Guarantee</span>
            </button>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white font-['Outfit'] uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('menu')} className="hover:text-amber-400 transition-colors">
                  Online Menu & Ordering
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('locator')} className="hover:text-amber-400 transition-colors">
                  Store Locator (KB Road)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('loyalty')} className="hover:text-amber-400 transition-colors">
                  Momoza Loyalty Rewards
                </button>
              </li>
              <li>
                <button onClick={openPureVegModal} className="hover:text-amber-400 transition-colors">
                  Pure Veg Kitchen Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Store Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white font-['Outfit'] uppercase tracking-wider">
              Lakhimpur Store
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{STORE_DETAILS.address}, {STORE_DETAILS.landmark}, North Lakhimpur, Assam - 787001</span>
              </li>
              <li className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${STORE_DETAILS.phone}`} className="hover:text-amber-400 font-bold">
                  {STORE_DETAILS.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Open Daily: 10:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Popular Menu Highlights */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white font-['Outfit'] uppercase tracking-wider">
              Customer Favorites
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">Steamed Paneer Momo</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">Assam Jhol Momo</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">Kullad Masala Chai</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">Malpani Cold Coffee</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">Chilli Cheese Momo</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">Kurkure Momo</span>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Momoza India. All rights reserved. 100% Pure Veg Cafe.</p>
          <div className="flex items-center gap-1">
            <span>Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for North Lakhimpur, Assam</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
