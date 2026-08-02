import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Clock, 
  ChefHat, 
  Bike, 
  MapPin, 
  PhoneCall, 
  ShoppingBag, 
  ChevronRight,
  Sparkles,
  RotateCw
} from 'lucide-react';
import { Order, STORE_DETAILS } from '../data/momozaData';

interface LiveOrderTrackerProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: Order['orderStatus']) => void;
}

export const LiveOrderTracker: React.FC<LiveOrderTrackerProps> = ({ orders, onUpdateOrderStatus }) => {
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.orderId || '');

  const activeOrder = orders.find(o => o.orderId === selectedOrderId) || orders[0];

  // Simulated live countdown timer
  const [minutesLeft, setMinutesLeft] = useState(20);

  useEffect(() => {
    const timer = setInterval(() => {
      setMinutesLeft(prev => (prev > 1 ? prev - 1 : 1));
    }, 15000); // decrement every 15s for dynamic feel
    return () => clearInterval(timer);
  }, []);

  if (!orders || orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="text-6xl">🛵</div>
        <h2 className="text-2xl font-black text-slate-900 font-['Outfit']">No Active Orders Yet</h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          When you place an order for momos, chai, or cold coffee, you can track real-time kitchen preparation and rider location right here.
        </p>
      </div>
    );
  }

  const steps = [
    { id: 'received', label: 'Order Confirmed', desc: 'Received at Momoza KB Road', icon: ShoppingBag },
    { id: 'preparing', label: 'Steaming Fresh', desc: 'Handcrafted in 100% Veg Kitchen', icon: ChefHat },
    { id: 'ready_out', label: activeOrder?.orderType === 'delivery' ? 'Out for Delivery' : 'Ready for Pickup', desc: 'Rider assigned Bikash S.', icon: Bike },
    { id: 'delivered', label: activeOrder?.orderType === 'delivery' ? 'Delivered' : 'Picked Up', desc: 'Enjoy your hot momos!', icon: CheckCircle },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === activeOrder.orderStatus);

  const handleNextStatus = () => {
    if (currentStepIndex === 0) onUpdateOrderStatus(activeOrder.orderId, 'preparing');
    else if (currentStepIndex === 1) onUpdateOrderStatus(activeOrder.orderId, 'ready_out');
    else if (currentStepIndex === 2) onUpdateOrderStatus(activeOrder.orderId, 'delivered');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Order Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-amber-900/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
            <h2 className="text-2xl font-black text-slate-900 font-['Outfit']">
              Live Order Tracker
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time tracking for Momoza, KB Road, North Lakhimpur
          </p>
        </div>

        {/* Order Selector Tabs if multiple orders */}
        {orders.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {orders.map((ord) => (
              <button
                key={ord.orderId}
                onClick={() => setSelectedOrderId(ord.orderId)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeOrder.orderId === ord.orderId
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                #{ord.orderId}
              </button>
            ))}
          </div>
        )}
      </div>

      {activeOrder && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Tracker Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/10 shadow-lg space-y-8">
            
            {/* Header Badge */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Order ID</span>
                <span className="text-2xl font-black text-amber-900 font-['Outfit']">#{activeOrder.orderId}</span>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Estimated Delivery</span>
                <div className="flex items-center gap-1 text-emerald-700 font-black text-xl font-['Outfit']">
                  <Clock className="w-5 h-5 text-emerald-600 animate-pulse" />
                  <span>{activeOrder.orderStatus === 'delivered' ? 'Completed' : `${minutesLeft} mins`}</span>
                </div>
              </div>
            </div>

            {/* Timeline Progress Bar */}
            <div className="relative space-y-6">
              {steps.map((step, idx) => {
                const IconComp = step.icon;
                const isDone = idx <= currentStepIndex;
                const isCurrent = idx === currentStepIndex;

                return (
                  <div key={step.id} className="relative flex items-start gap-4 z-10">
                    
                    {/* Connecting Line */}
                    {idx < steps.length - 1 && (
                      <div
                        className={`absolute left-5 top-10 w-0.5 h-12 -ml-px transition-colors duration-500 ${
                          idx < currentStepIndex ? 'bg-emerald-500' : 'bg-slate-200'
                        }`}
                      />
                    )}

                    {/* Step Icon Circle */}
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isCurrent
                          ? 'bg-amber-600 text-white ring-4 ring-amber-100 shadow-md scale-110'
                          : isDone
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>

                    {/* Step Details */}
                    <div className="flex-1 pt-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-sm font-bold font-['Outfit'] ${isCurrent ? 'text-amber-900 text-base' : isDone ? 'text-slate-900' : 'text-slate-400'}`}>
                          {step.label}
                        </h4>
                        {isCurrent && (
                          <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-amber-300">
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{step.desc}</p>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Simulated Status Advance Helper */}
            {activeOrder.orderStatus !== 'delivered' && (
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between">
                <div className="text-xs text-slate-600">
                  <span className="font-bold block text-slate-800">Demo Live Update Test:</span>
                  Advance kitchen status to next stage
                </div>
                <button
                  onClick={handleNextStatus}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Advance Status</span>
                </button>
              </div>
            )}

            {/* Rider Details (If Delivery & Ready/Delivered) */}
            {activeOrder.orderType === 'delivery' && (
              <div className="bg-amber-50/80 border border-amber-200/80 p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center font-bold text-lg font-['Outfit']">
                    BS
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Bikash Saikia</div>
                    <div className="text-[11px] text-slate-500">Momoza Delivery Rider (North Lakhimpur)</div>
                  </div>
                </div>

                <a
                  href="tel:+919101234567"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span className="hidden sm:inline">Call Rider</span>
                </a>
              </div>
            )}

          </div>

          {/* Right Column Order Details Summary */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-amber-900/10 shadow-lg space-y-6">
            
            <h3 className="text-lg font-extrabold text-slate-900 font-['Outfit'] border-b border-slate-100 pb-3">
              Order Summary
            </h3>

            {/* Delivery Address */}
            {activeOrder.deliveryAddress && (
              <div className="text-xs space-y-1 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-800 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>Delivery to {activeOrder.deliveryAddress.area}</span>
                </div>
                <p className="text-slate-600 pl-4">{activeOrder.deliveryAddress.street}</p>
                <p className="text-slate-500 pl-4">Contact: {activeOrder.deliveryAddress.phone}</p>
              </div>
            )}

            {/* Items List */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {activeOrder.items.map((it, i) => (
                <div key={i} className="flex items-center justify-between text-xs border-b border-slate-100 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black flex items-center justify-center shrink-0">
                      {it.quantity}x
                    </span>
                    <div>
                      <span className="font-bold text-slate-800">{it.menuItem.name}</span>
                      <span className="block text-[10px] text-slate-400 capitalize">
                        {it.customization.portion} • {it.customization.cookingStyle.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>
                  <span className="font-extrabold text-slate-900 font-['Outfit']">
                    ₹{it.unitPrice * it.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-200">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{activeOrder.subtotal}</span>
              </div>
              {activeOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span>-₹{activeOrder.discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span>₹{activeOrder.deliveryFee}</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 pt-2 border-t border-slate-200 text-base font-['Outfit']">
                <span>Total Paid ({activeOrder.paymentMethod.toUpperCase()})</span>
                <span className="text-amber-800">₹{activeOrder.total}</span>
              </div>
            </div>

            {/* Loyalty Earned Badge */}
            <div className="bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 p-3 rounded-2xl font-bold text-xs flex items-center justify-between shadow-xs">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Loyalty Points Earned</span>
              </span>
              <span className="bg-slate-950 text-amber-300 text-xs px-2.5 py-0.5 rounded-full font-black">
                +{activeOrder.pointsEarned} Pts
              </span>
            </div>

          </div>

        </div>
      )}
    </div>
  );
};
