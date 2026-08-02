import React from 'react';
import { 
  ShoppingBag, 
  MapPin, 
  Award, 
  Sparkles, 
  Clock, 
  PhoneCall, 
  Menu, 
  X,
  Search,
  CheckCircle2
} from 'lucide-react';
import { STORE_DETAILS } from '../data/momozaData';

interface HeaderProps {
  activeTab: 'menu' | 'locator' | 'loyalty' | 'tracker' | 'about';
  setActiveTab: (tab: 'menu' | 'locator' | 'loyalty' | 'tracker' | 'about') => void;
  cartCount: number;
  openCart: () => void;
  loyaltyPoints: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  orderType: 'delivery' | 'pickup' | 'dine_in';
  setOrderType: (type: 'delivery' | 'pickup' | 'dine_in') => void;
  activeOrderCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  loyaltyPoints,
  searchQuery,
  setSearchQuery,
  orderType,
  setOrderType,
  activeOrderCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-amber-900/10 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-amber-50 px-4 py-1.5 text-xs font-medium flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center bg-emerald-500 text-white rounded-full p-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
            <span className="font-semibold tracking-wide">100% Pure Veg Kitchen</span>
            <span className="hidden md:inline text-emerald-200">| No Meat • No Eggs • Zero Cross-Contamination</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="hidden sm:inline-flex items-center gap-1 text-emerald-100">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              <span>KB Road, Lakhimpur: <strong className="text-white">OPEN NOW</strong> (10AM - 10PM)</span>
            </span>
            <a 
              href={`tel:${STORE_DETAILS.phone}`} 
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-semibold"
            >
              <PhoneCall className="w-3 h-3 text-amber-300" />
              <span>{STORE_DETAILS.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('menu')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-600 to-rose-600 p-0.5 shadow-md transform group-hover:scale-105 transition-all">
              <div className="w-full h-full bg-[#1C1614] rounded-[14px] flex items-center justify-center text-amber-400 font-extrabold text-xl font-['Outfit']">
                🥟
              </div>
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-slate-900 font-['Outfit'] group-hover:text-amber-700 transition-colors">
                  momoza
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-300">
                  VEG
                </span>
              </div>
              <p className="text-[11px] text-amber-900/70 font-medium tracking-tight">
                Pure Veg Momos & Artisan Tea
              </p>
            </div>
          </div>

          {/* Desktop Search & Order Mode Switch */}
          <div className="hidden lg:flex items-center gap-3 flex-1 max-w-md mx-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search momos, chai, coffee, combos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-amber-900/15 rounded-full focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all placeholder:text-slate-400"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Order Mode Pill */}
            <div className="bg-slate-200/70 p-1 rounded-full flex text-xs font-semibold text-slate-700">
              <button
                onClick={() => setOrderType('delivery')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  orderType === 'delivery' 
                    ? 'bg-amber-600 text-white shadow-xs' 
                    : 'hover:text-slate-900'
                }`}
              >
                Delivery
              </button>
              <button
                onClick={() => setOrderType('pickup')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  orderType === 'pickup' 
                    ? 'bg-amber-600 text-white shadow-xs' 
                    : 'hover:text-slate-900'
                }`}
              >
                Takeaway
              </button>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'menu'
                  ? 'bg-amber-100/80 text-amber-900 border border-amber-300/60 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span>Menu & Order</span>
            </button>

            <button
              onClick={() => setActiveTab('locator')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'locator'
                  ? 'bg-amber-100/80 text-amber-900 border border-amber-300/60 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>KB Road Store</span>
            </button>

            <button
              onClick={() => setActiveTab('loyalty')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'loyalty'
                  ? 'bg-amber-100/80 text-amber-900 border border-amber-300/60 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Award className="w-4 h-4 text-rose-500" />
              <span>Momoza Rewards</span>
              <span className="bg-amber-500 text-white text-[10px] font-extrabold px-1.5 py-0.2 rounded-full">
                {loyaltyPoints} pts
              </span>
            </button>

            {activeOrderCount > 0 && (
              <button
                onClick={() => setActiveTab('tracker')}
                className="relative px-3 py-2 rounded-xl text-sm font-semibold bg-emerald-50 text-emerald-800 border border-emerald-300 flex items-center gap-1.5 animate-pulse"
              >
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Live Order</span>
                <span className="bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  {activeOrderCount}
                </span>
              </button>
            )}
          </nav>

          {/* Cart Button & Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              onClick={openCart}
              className="relative bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="bg-white text-rose-600 text-xs font-black px-2 py-0.5 rounded-full shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:bg-slate-200/60 rounded-xl"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="mt-3 lg:hidden">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search momos, chai, coffee..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-amber-900/15 rounded-full focus:ring-2 focus:ring-amber-500/30"
            />
          </div>
        </div>

        {/* Mobile Nav Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-slate-200 flex flex-col gap-2">
            <div className="flex items-center justify-between bg-slate-100 p-2 rounded-xl text-xs font-semibold text-slate-700">
              <span>Order Type:</span>
              <div className="flex gap-1">
                <button
                  onClick={() => setOrderType('delivery')}
                  className={`px-3 py-1 rounded-lg ${orderType === 'delivery' ? 'bg-amber-600 text-white' : 'bg-white'}`}
                >
                  Delivery
                </button>
                <button
                  onClick={() => setOrderType('pickup')}
                  className={`px-3 py-1 rounded-lg ${orderType === 'pickup' ? 'bg-amber-600 text-white' : 'bg-white'}`}
                >
                  Takeaway
                </button>
              </div>
            </div>

            <button
              onClick={() => { setActiveTab('menu'); setMobileMenuOpen(false); }}
              className={`p-3 rounded-xl text-left font-medium text-sm flex items-center justify-between ${
                activeTab === 'menu' ? 'bg-amber-100 text-amber-900 font-bold' : 'text-slate-700'
              }`}
            >
              <span>🥟 Menu & Online Ordering</span>
            </button>

            <button
              onClick={() => { setActiveTab('locator'); setMobileMenuOpen(false); }}
              className={`p-3 rounded-xl text-left font-medium text-sm flex items-center justify-between ${
                activeTab === 'locator' ? 'bg-amber-100 text-amber-900 font-bold' : 'text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Store Locator (KB Road)</span>
              </div>
            </button>

            <button
              onClick={() => { setActiveTab('loyalty'); setMobileMenuOpen(false); }}
              className={`p-3 rounded-xl text-left font-medium text-sm flex items-center justify-between ${
                activeTab === 'loyalty' ? 'bg-amber-100 text-amber-900 font-bold' : 'text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-rose-500" />
                <span>Momoza Rewards</span>
              </div>
              <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {loyaltyPoints} pts
              </span>
            </button>

            {activeOrderCount > 0 && (
              <button
                onClick={() => { setActiveTab('tracker'); setMobileMenuOpen(false); }}
                className="p-3 rounded-xl text-left font-bold text-sm bg-emerald-50 text-emerald-800 border border-emerald-300 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Live Order Tracker</span>
                </div>
                <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded-full">
                  Active
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
