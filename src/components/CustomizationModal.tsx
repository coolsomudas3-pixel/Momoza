import React, { useState } from 'react';
import { X, Flame, Plus, Minus, Check, Sparkles } from 'lucide-react';
import { MenuItem, CustomizationOptions } from '../data/momozaData';

interface CustomizationModalProps {
  item: MenuItem;
  onClose: () => void;
  onAddToCart: (item: MenuItem, customization: CustomizationOptions, quantity: number, unitPrice: number) => void;
}

export const CustomizationModal: React.FC<CustomizationModalProps> = ({
  item,
  onClose,
  onAddToCart
}) => {
  const [portion, setPortion] = useState<'half' | 'full'>('half');
  const [cookingStyle, setCookingStyle] = useState<CustomizationOptions['cookingStyle']>('steamed');
  const [spiceLevel, setSpiceLevel] = useState<'mild' | 'medium' | 'spicy'>('medium');
  const [extraDips, setExtraDips] = useState<string[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Calculate Unit Price
  const basePrice = portion === 'half' ? item.priceHalf : item.priceFull;
  
  let dipPrice = 0;
  if (extraDips.includes('red_garlic')) dipPrice += 20;
  if (extraDips.includes('creamy_mayo')) dipPrice += 20;
  if (extraDips.includes('sesame_jhol')) dipPrice += 25;

  let styleAddon = 0;
  if (cookingStyle === 'tandoori_malai') styleAddon = 20;
  if (cookingStyle === 'pan_fried_chilli') styleAddon = 20;
  if (cookingStyle === 'kurkure_crispy') styleAddon = 25;

  const unitPrice = basePrice + dipPrice + styleAddon;
  const totalPrice = unitPrice * quantity;

  const handleToggleDip = (dipKey: string) => {
    if (extraDips.includes(dipKey)) {
      setExtraDips(extraDips.filter(d => d !== dipKey));
    } else {
      setExtraDips([...extraDips, dipKey]);
    }
  };

  const handleAdd = () => {
    onAddToCart(
      item,
      {
        portion,
        cookingStyle,
        spiceLevel,
        extraDips,
        specialInstructions
      },
      quantity,
      unitPrice
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-amber-900/20 my-8">
        
        {/* Header Visual */}
        <div className="relative h-48 w-full bg-slate-900">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-5">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-slate-950/60 hover:bg-slate-950 text-white p-2 rounded-full backdrop-blur-md transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded">
                🌱 100% PURE VEG
              </span>
              <span className="text-amber-400 text-xs font-bold">★ {item.rating} ({item.reviewCount} reviews)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-['Outfit'] mt-1">
              {item.name}
            </h2>
          </div>
        </div>

        {/* Customization Controls */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          
          {/* Portion Selection */}
          <div>
            <label className="text-xs font-black text-slate-800 uppercase tracking-wider block mb-2">
              1. Choose Portion Size
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPortion('half')}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                  portion === 'half'
                    ? 'border-amber-600 bg-amber-50 text-amber-950 ring-2 ring-amber-500/30'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div>
                  <div className="font-bold text-sm">Half Portion</div>
                  <div className="text-xs text-slate-500">
                    {item.category === 'momos' ? '6 Pieces' : item.category === 'teas' ? 'Standard Kullad' : 'Regular Size'}
                  </div>
                </div>
                <span className="font-extrabold text-amber-700 text-sm">₹{item.priceHalf}</span>
              </button>

              <button
                onClick={() => setPortion('full')}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                  portion === 'full'
                    ? 'border-amber-600 bg-amber-50 text-amber-950 ring-2 ring-amber-500/30'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div>
                  <div className="font-bold text-sm">Full Portion</div>
                  <div className="text-xs text-slate-500">
                    {item.category === 'momos' ? '10 Pieces (Value)' : item.category === 'teas' ? 'Large Kullad' : 'Large Size'}
                  </div>
                </div>
                <span className="font-extrabold text-amber-700 text-sm">₹{item.priceFull}</span>
              </button>
            </div>
          </div>

          {/* Cooking Style (Only for Momos) */}
          {item.category === 'momos' && (
            <div>
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block mb-2">
                2. Preparation & Cooking Style
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'steamed', label: 'Classic Steamed', desc: 'Soft & Authentic', addon: 0 },
                  { id: 'fried', label: 'Crispy Fried', desc: 'Golden Crunch', addon: 0 },
                  { id: 'pan_fried_chilli', label: 'Pan-Fried Chilli Wok', desc: 'Seared in Garlic Glaze', addon: 20 },
                  { id: 'tandoori_malai', label: 'Tandoori Malai Clay', desc: 'Smoky & Creamy', addon: 20 },
                  { id: 'kurkure_crispy', label: 'Kurkure Crunch', desc: 'Extra Cornflake Crust', addon: 25 },
                ].map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setCookingStyle(style.id as CustomizationOptions['cookingStyle'])}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      cookingStyle === style.id
                        ? 'border-amber-600 bg-amber-50 text-amber-900 font-bold'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-semibold">{style.label}</div>
                    <div className="text-[10px] text-slate-500">{style.desc}</div>
                    {style.addon > 0 && (
                      <span className="text-[10px] text-amber-700 font-bold">+₹{style.addon}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Spice Level */}
          <div>
            <label className="text-xs font-black text-slate-800 uppercase tracking-wider block mb-2">
              3. Spice Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'mild', label: 'Mild / Gentle 🌿', color: 'bg-emerald-50 text-emerald-800' },
                { id: 'medium', label: 'Medium Desi 🌶️', color: 'bg-amber-50 text-amber-800' },
                { id: 'spicy', label: 'Spicy Assam 🌶️🌶️', color: 'bg-rose-50 text-rose-800' },
              ].map((sp) => (
                <button
                  key={sp.id}
                  onClick={() => setSpiceLevel(sp.id as any)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                    spiceLevel === sp.id
                      ? 'border-amber-600 bg-amber-100 text-amber-950 ring-1 ring-amber-500'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Extra Gourmet Dips */}
          <div>
            <label className="text-xs font-black text-slate-800 uppercase tracking-wider block mb-2">
              4. Add Extra Dips (Optional)
            </label>
            <div className="space-y-2 text-xs">
              {[
                { id: 'red_garlic', label: 'Fiery Red Chili Garlic Dip', price: 20 },
                { id: 'creamy_mayo', label: 'Creamy Eggless Garlic Mayo Dip', price: 20 },
                { id: 'sesame_jhol', label: 'Lakhimpur Roasted Sesame & Peanut Broth', price: 25 },
              ].map((dip) => (
                <label
                  key={dip.id}
                  onClick={() => handleToggleDip(dip.id)}
                  className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    extraDips.includes(dip.id)
                      ? 'border-amber-500 bg-amber-50/80 text-amber-950 font-bold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={extraDips.includes(dip.id)}
                      onChange={() => {}}
                      className="rounded text-amber-600 focus:ring-amber-500"
                    />
                    <span>{dip.label}</span>
                  </div>
                  <span className="font-bold text-amber-700">+₹{dip.price}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Special Instructions */}
          <div>
            <label className="text-xs font-black text-slate-800 uppercase tracking-wider block mb-1">
              Special Request / Instructions
            </label>
            <input
              type="text"
              placeholder="e.g. Jain preparation without onion/garlic, serve extra napkins..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/30"
            />
          </div>

        </div>

        {/* Bottom Bar Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-extrabold text-slate-900 text-base w-6 text-center font-['Outfit']">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={handleAdd}
            className="flex-1 bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white font-black py-3.5 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-between active:scale-95"
          >
            <span>Add to Order</span>
            <span className="text-lg font-['Outfit'] font-black">₹{totalPrice}</span>
          </button>

        </div>

      </div>
    </div>
  );
};
