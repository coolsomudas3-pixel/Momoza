import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, MapPin, ArrowRight, CheckCircle, AlertCircle, ShoppingBag, Sparkles } from 'lucide-react';
import { CartItem, Coupon, AVAILABLE_COUPONS, STORE_DETAILS } from '../data/momozaData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: (orderSummary: {
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    total: number;
    appliedCoupon: Coupon | null;
    deliveryAddress: {
      area: string;
      street: string;
      landmark: string;
      phone: string;
      name: string;
    };
    orderType: 'delivery' | 'pickup' | 'dine_in';
  }) => void;
  orderType: 'delivery' | 'pickup' | 'dine_in';
  setOrderType: (type: 'delivery' | 'pickup' | 'dine_in') => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  orderType,
  setOrderType
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');

  // Delivery Address Form
  const [name, setName] = useState('Rahul Das');
  const [phone, setPhone] = useState('9854012345');
  const [area, setArea] = useState('Malpani Chariali');
  const [street, setStreet] = useState('House #42, KB Road');
  const [landmark, setLandmark] = useState('Near Malpani Complex');

  if (!isOpen) return null;

  // Subtotal calculation
  const subtotal = cartItems.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);

  // Discount calculation
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'fixed') {
      discount = appliedCoupon.discountValue;
    } else if (appliedCoupon.discountType === 'percentage') {
      const calculated = (subtotal * appliedCoupon.discountValue) / 100;
      discount = appliedCoupon.maxDiscount ? Math.min(calculated, appliedCoupon.maxDiscount) : calculated;
    }
  }

  // Delivery Fee calculation (Free above ₹299 or if pickup)
  const deliveryFee = orderType === 'delivery' ? (subtotal >= 299 ? 0 : 25) : 0;
  
  // Tax & Packaging (5%)
  const tax = Math.round((subtotal - discount) * 0.05);

  const total = Math.max(0, subtotal - discount + deliveryFee + tax);

  const pointsEarned = Math.floor(total / 10);

  const handleApplyCoupon = (c?: Coupon) => {
    const targetCoupon = c || AVAILABLE_COUPONS.find(item => item.code.toUpperCase() === couponCode.trim().toUpperCase());
    
    if (!targetCoupon) {
      setCouponError('Invalid coupon code.');
      return;
    }

    if (subtotal < targetCoupon.minOrderValue) {
      setCouponError(`Minimum order value of ₹${targetCoupon.minOrderValue} required for this coupon.`);
      return;
    }

    setAppliedCoupon(targetCoupon);
    setCouponCode(targetCoupon.code);
    setCouponError('');
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  const handleCheckoutClick = () => {
    if (cartItems.length === 0) return;
    onProceedToCheckout({
      subtotal,
      discount,
      deliveryFee,
      tax,
      total,
      appliedCoupon,
      deliveryAddress: {
        name,
        phone,
        area,
        street,
        landmark
      },
      orderType
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl relative">
        
        {/* Cart Header */}
        <div className="p-4 bg-[#1C1614] text-white flex items-center justify-between border-b border-amber-900/30">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-extrabold text-lg font-['Outfit']">Your Momoza Bag</h2>
            <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} Items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pure Veg Guarantee Ribbon */}
        <div className="bg-emerald-950 text-emerald-200 px-4 py-1.5 text-[11px] font-semibold flex items-center justify-between">
          <span>🌱 100% Pure Veg & Fresh Prepared</span>
          <span className="text-emerald-400 font-bold">Lakhimpur Fresh</span>
        </div>

        {/* Order Mode Selector */}
        <div className="p-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs">
          <span className="font-bold text-slate-700">Order Method:</span>
          <div className="flex bg-white p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setOrderType('delivery')}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                orderType === 'delivery' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              Delivery
            </button>
            <button
              onClick={() => setOrderType('pickup')}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                orderType === 'pickup' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              Takeaway
            </button>
          </div>
        </div>

        {/* Scrollable Cart Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="text-6xl">🥟</div>
              <h3 className="text-lg font-bold text-slate-800 font-['Outfit']">Your bag is empty!</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Explore our menu of steamed momos, crispy fried delights, and piping hot Assam Kullad Chai.
              </p>
              <button
                onClick={onClose}
                className="bg-amber-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {cartItems.map((cartItem) => (
                  <div
                    key={cartItem.id}
                    className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 flex gap-3 relative"
                  >
                    <img
                      src={cartItem.menuItem.image}
                      alt={cartItem.menuItem.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-slate-900 font-['Outfit'] line-clamp-1">
                          {cartItem.menuItem.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(cartItem.id)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Customization Details */}
                      <div className="text-[10px] text-slate-500 mt-0.5 space-y-0.5">
                        <p>
                          <strong className="capitalize">{cartItem.customization.portion}</strong> Portion
                          {cartItem.menuItem.category === 'momos' && ` • ${cartItem.customization.cookingStyle.replace(/_/g, ' ')}`}
                        </p>
                        {cartItem.customization.spiceLevel && (
                          <p>Spice: <span className="capitalize">{cartItem.customization.spiceLevel}</span></p>
                        )}
                        {cartItem.customization.extraDips.length > 0 && (
                          <p className="text-amber-800 font-medium">
                            Dips: {cartItem.customization.extraDips.length} extra
                          </p>
                        )}
                      </div>

                      {/* Pricing & Quantity Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-extrabold text-xs text-amber-900 font-['Outfit']">
                          ₹{cartItem.unitPrice * cartItem.quantity}
                        </span>

                        <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-lg border border-slate-200">
                          <button
                            onClick={() => onUpdateQuantity(cartItem.id, cartItem.quantity - 1)}
                            className="text-slate-600 hover:text-slate-900"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-extrabold text-slate-900 w-4 text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(cartItem.id, cartItem.quantity + 1)}
                            className="text-slate-600 hover:text-slate-900"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Address Form (If Delivery) */}
              {orderType === 'delivery' && (
                <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                    <MapPin className="w-4 h-4 text-amber-600" />
                    <span>Lakhimpur Delivery Address</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] font-semibold text-slate-500">Area / Colony</label>
                      <select
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold"
                      >
                        {STORE_DETAILS.popularAreas.map(a => (
                          <option key={a} value={a}>{a}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-semibold text-slate-500">Phone</label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  <div className="text-xs">
                    <label className="text-[10px] font-semibold text-slate-500">Street & House No.</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="e.g. KB Road, Opposite SBI Bank"
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              )}

              {/* Coupons & Promo Codes */}
              <div className="border-t border-slate-200 pt-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-2">
                  <Tag className="w-4 h-4 text-rose-500" />
                  <span>Offers & Promo Codes</span>
                </div>

                {appliedCoupon ? (
                  <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <div>
                        <span className="font-bold text-emerald-900">{appliedCoupon.code}</span>
                        <p className="text-[10px] text-emerald-700">{appliedCoupon.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-slate-500 hover:text-rose-600 font-bold text-xs"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 uppercase text-xs font-mono p-2 border border-slate-200 rounded-xl"
                      />
                      <button
                        onClick={() => handleApplyCoupon()}
                        className="bg-slate-900 text-white font-bold text-xs px-3 rounded-xl hover:bg-slate-800"
                      >
                        Apply
                      </button>
                    </div>

                    {couponError && (
                      <p className="text-[11px] text-rose-600 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{couponError}</span>
                      </p>
                    )}

                    {/* Quick Available Coupons list */}
                    <div className="flex gap-2 overflow-x-auto pb-1 text-[11px]">
                      {AVAILABLE_COUPONS.map((c) => (
                        <button
                          key={c.code}
                          onClick={() => handleApplyCoupon(c)}
                          className="bg-rose-50 border border-rose-200 text-rose-900 px-2.5 py-1 rounded-lg shrink-0 hover:bg-rose-100 font-semibold transition-colors"
                        >
                          Use <strong>{c.code}</strong>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="bg-slate-50 rounded-2xl p-3 space-y-1.5 text-xs text-slate-600 border border-slate-200/80">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-800">₹{subtotal}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700 font-bold">FREE</span>
                  ) : (
                    <span>₹{deliveryFee}</span>
                  )}
                </div>

                <div className="flex justify-between">
                  <span>Taxes & Kitchen Packaging (5%)</span>
                  <span>₹{tax}</span>
                </div>

                <div className="border-t border-slate-200 pt-1.5 mt-1.5 flex justify-between text-sm font-extrabold text-slate-900 font-['Outfit']">
                  <span>Total Amount</span>
                  <span className="text-amber-800 text-lg">₹{total}</span>
                </div>

                <div className="bg-amber-100/70 border border-amber-300 text-amber-900 text-[11px] p-2 rounded-xl flex items-center justify-between font-bold">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Points to earn on this order</span>
                  </span>
                  <span className="bg-amber-600 text-white text-[10px] px-2 py-0.5 rounded-full">
                    +{pointsEarned} Momo Pts
                  </span>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Footer Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-white border-t border-slate-200 shadow-lg">
            <button
              onClick={handleCheckoutClick}
              className="w-full bg-gradient-to-r from-amber-600 via-rose-600 to-amber-700 hover:from-amber-700 hover:to-rose-700 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-xl flex items-center justify-between transition-all active:scale-98"
            >
              <div className="text-left">
                <span className="block text-[10px] font-normal uppercase tracking-wider text-amber-100">
                  Ready to Pay
                </span>
                <span className="text-lg font-['Outfit'] font-black">₹{total}</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold">
                <span>Select Payment</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
