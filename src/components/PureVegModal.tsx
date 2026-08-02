import React from 'react';
import { X, ShieldCheck, CheckCircle2, Heart, Sparkles } from 'lucide-react';

interface PureVegModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PureVegModal: React.FC<PureVegModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-emerald-500/30 p-6 space-y-6 relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-1.5 rounded-full hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto text-3xl font-black">
            🌱
          </div>
          <h3 className="text-2xl font-black text-slate-900 font-['Outfit']">
            Momoza 100% Pure Veg Promise
          </h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            North Lakhimpur's dedicated pure vegetarian momo & tea kitchen
          </p>
        </div>

        <div className="space-y-3 text-xs text-slate-700 bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 font-bold block">Zero Meat & Zero Eggs</strong>
              <p className="text-slate-600">Our entire kitchen facility, steamers, fryers, and woks strictly handle 100% vegetarian ingredients.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 font-bold block">Jain Friendly Options</strong>
              <p className="text-slate-600">Special Jain preparations available without onion, garlic, or root vegetables upon request.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 font-bold block">Fresh Dairy & Organic Tea Leaves</strong>
              <p className="text-slate-600">Pure fresh paneer, organic Assam CTC tea, and milk sourced locally in Lakhimpur daily.</p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-2xl shadow-md text-xs"
        >
          Got It! Back to Menu
        </button>

      </div>
    </div>
  );
};
