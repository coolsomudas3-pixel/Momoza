import React from 'react';
import { Plus, Star, Flame, Check, Sparkles } from 'lucide-react';
import { MenuItem } from '../data/momozaData';

interface MenuItemCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onSelect, onQuickAdd }) => {
  return (
    <div className="bg-white rounded-3xl border border-amber-900/10 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group hover:-translate-y-1">
      {/* Image Banner */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          loading="lazy"
        />

        {/* Overlay Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
          {/* Pure Veg Badge */}
          <span className="bg-white/90 backdrop-blur-md text-emerald-800 text-[11px] font-black px-2 py-0.5 rounded-full border border-emerald-300 shadow-xs flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block"></span>
            <span>VEG</span>
          </span>

          {item.isBestseller && (
            <span className="bg-amber-500 text-slate-950 text-[11px] font-black px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Bestseller</span>
            </span>
          )}
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>{item.rating}</span>
          <span className="text-slate-300 text-[10px]">({item.reviewCount})</span>
        </div>

        {/* Portion Price Pill */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-slate-900 text-xs font-extrabold px-2.5 py-1 rounded-full shadow-md">
          <span>Half: </span>
          <span className="text-amber-700 font-black">₹{item.priceHalf}</span>
          <span className="text-slate-400 font-normal text-[10px] ml-1">/ Full: ₹{item.priceFull}</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title & Spice Indicator */}
          <div className="flex items-start justify-between gap-2">
            <h3 
              onClick={() => onSelect(item)}
              className="text-lg font-extrabold text-slate-900 font-['Outfit'] hover:text-amber-700 transition-colors cursor-pointer line-clamp-1"
            >
              {item.name}
            </h3>
            {item.spiceLevel > 0 && (
              <div className="flex items-center text-rose-500 shrink-0" title={`Spice level: ${item.spiceLevel}`}>
                {Array.from({ length: item.spiceLevel }).map((_, i) => (
                  <Flame key={i} className="w-3.5 h-3.5 fill-rose-500" />
                ))}
              </div>
            )}
          </div>

          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
            {item.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-3">
            {item.tags.map((tag) => (
              <span 
                key={tag} 
                className="bg-amber-50 text-amber-900/80 border border-amber-200 text-[10px] font-semibold px-2 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}
            {item.isJainAvailable && (
              <span className="bg-purple-50 text-purple-800 border border-purple-200 text-[10px] font-bold px-2 py-0.5 rounded-md">
                Jain Option
              </span>
            )}
          </div>
        </div>

        {/* Pricing & Add Button */}
        <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Starting from</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900 font-['Outfit']">₹{item.priceHalf}</span>
              <span className="text-xs text-slate-500 font-normal">
                {item.category === 'momos' ? '(6 pcs)' : item.category === 'teas' ? '(Kulhad)' : ''}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onSelect(item)}
              className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-3 py-2 rounded-xl text-xs transition-colors"
            >
              Customise
            </button>
            <button
              onClick={() => onQuickAdd(item)}
              className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white p-2 rounded-xl shadow-md transition-all active:scale-95"
              title="Quick Add 1 Half Portion"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
