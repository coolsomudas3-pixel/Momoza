import React, { useState } from 'react';
import { X, ShieldCheck, QrCode, CreditCard, Landmark, Banknote, CheckCircle, Lock, Smartphone, Sparkles, RefreshCw } from 'lucide-react';
import { Order, CartItem } from '../data/momozaData';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderSummary: {
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    total: number;
    deliveryAddress: {
      area: string;
      street: string;
      landmark: string;
      phone: string;
      name: string;
    };
    orderType: 'delivery' | 'pickup' | 'dine_in';
  };
  cartItems: CartItem[];
  onPaymentSuccess: (newOrder: Order) => void;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  isOpen,
  onClose,
  orderSummary,
  cartItems,
  onPaymentSuccess
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [upiApp, setUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | 'bhim'>('gpay');
  const [upiId, setUpiId] = useState('rahul@upi');
  
  // Card states
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('789');
  const [cardName, setCardName] = useState('RAHUL DAS');

  // Netbanking state
  const [selectedBank, setSelectedBank] = useState('sbi');

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('123456');

  if (!isOpen) return null;

  const handleProcessPayment = () => {
    if (paymentMethod === 'card' && !otpStep) {
      setOtpStep(true);
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      
      const orderId = `MMZ-${Math.floor(1000 + Math.random() * 9000)}`;
      const points = Math.floor(orderSummary.total / 10);

      const createdOrder: Order = {
        orderId,
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit'
        }),
        items: [...cartItems],
        subtotal: orderSummary.subtotal,
        discount: orderSummary.discount,
        deliveryFee: orderSummary.deliveryFee,
        tax: orderSummary.tax,
        total: orderSummary.total,
        orderType: orderSummary.orderType,
        deliveryAddress: orderSummary.deliveryAddress,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
        orderStatus: 'received',
        pointsEarned: points,
        estimatedTimeMinutes: 20
      };

      onPaymentSuccess(createdOrder);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-amber-900/20 my-8">
        
        {/* Gateway Header */}
        <div className="bg-gradient-to-r from-[#1C1614] via-[#2A1E1B] to-[#1C1614] text-white p-5 flex items-center justify-between border-b border-amber-900/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🥟</span>
              <span className="font-black text-lg font-['Outfit'] text-amber-400">Momoza Pay</span>
              <span className="bg-emerald-900/80 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded">
                SECURE 256-BIT
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Paying <strong className="text-white">₹{orderSummary.total}</strong> to Momoza (KB Road, Lakhimpur)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Processing Loader State */}
        {isProcessing ? (
          <div className="p-12 text-center space-y-6">
            <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
              <RefreshCw className="w-16 h-16 text-amber-600 animate-spin" />
              <span className="absolute text-2xl">🥟</span>
            </div>
            <div>
              <h3 className="text-xl font-bold font-['Outfit'] text-slate-900">
                Processing Secure Payment...
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Connecting with bank gateway. Please do not close or refresh this window.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified 100% Pure Veg Kitchen Order</span>
            </div>
          </div>
        ) : otpStep ? (
          /* Card 3D Secure OTP Step */
          <div className="p-6 space-y-5">
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-center">
              <Lock className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <h4 className="font-bold text-sm text-amber-950">3D Secure Bank Verification</h4>
              <p className="text-xs text-amber-800/80 mt-1">
                Enter the 6-digit OTP sent to your registered mobile number ending in **45.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">Enter OTP</label>
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                maxLength={6}
                className="w-full text-center tracking-widest text-xl font-mono p-3 border-2 border-amber-500 rounded-2xl focus:ring-2 focus:ring-amber-500/30"
              />
            </div>

            <button
              onClick={handleProcessPayment}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Verify OTP & Pay ₹{orderSummary.total}</span>
            </button>
          </div>
        ) : (
          /* Standard Payment Selection */
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            
            {/* Payment Method Selector Grid */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                { id: 'card', label: 'Cards', icon: CreditCard },
                { id: 'netbanking', label: 'NetBanking', icon: Landmark },
                { id: 'cod', label: 'Cash / COD', icon: Banknote },
              ].map((m) => {
                const IconComp = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all text-xs font-bold ${
                      paymentMethod === m.id
                        ? 'border-amber-600 bg-amber-50 text-amber-950 ring-2 ring-amber-500/30 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    <IconComp className={`w-5 h-5 ${paymentMethod === m.id ? 'text-amber-600' : 'text-slate-400'}`} />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* UPI Option */}
            {paymentMethod === 'upi' && (
              <div className="space-y-4">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center space-y-3">
                  <span className="text-xs font-bold text-slate-700 block">
                    Scan QR Code with Google Pay, PhonePe, Paytm or BHIM
                  </span>
                  
                  {/* Mock Interactive QR Code */}
                  <div className="w-40 h-40 bg-white p-2 rounded-xl mx-auto shadow-inner border border-slate-200 flex flex-col items-center justify-center relative">
                    <QrCode className="w-32 h-32 text-slate-900" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded shadow-sm">
                        momoza@upi
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500">
                    Accepting GPay • PhonePe • Paytm • BHIM • Amazon Pay
                  </p>
                </div>

                {/* Instant App Switcher */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">Select Preferred UPI App</label>
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                    {[
                      { id: 'gpay', name: 'Google Pay', color: 'bg-blue-50 text-blue-900 border-blue-200' },
                      { id: 'phonepe', name: 'PhonePe', color: 'bg-purple-50 text-purple-900 border-purple-200' },
                      { id: 'paytm', name: 'Paytm UPI', color: 'bg-sky-50 text-sky-900 border-sky-200' },
                      { id: 'bhim', name: 'BHIM UPI', color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
                    ].map((app) => (
                      <button
                        key={app.id}
                        onClick={() => setUpiApp(app.id as any)}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          upiApp === app.id
                            ? `${app.color} ring-2 ring-amber-500`
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {app.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Enter VPA / UPI ID</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-mono"
                    placeholder="e.g. mobile@upi"
                  />
                </div>
              </div>
            )}

            {/* Card Option */}
            {paymentMethod === 'card' && (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-mono text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Valid Thru</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full p-2.5 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">CVV</label>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      maxLength={3}
                      className="w-full p-2.5 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-semibold uppercase"
                  />
                </div>
              </div>
            )}

            {/* Netbanking Option */}
            {paymentMethod === 'netbanking' && (
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-700 block">Select Your Bank</label>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                  {[
                    { id: 'sbi', name: 'State Bank of India (SBI)' },
                    { id: 'hdfc', name: 'HDFC Bank' },
                    { id: 'icici', name: 'ICICI Bank' },
                    { id: 'agvb', name: 'Assam Gramin Vikash Bank' },
                    { id: 'axis', name: 'Axis Bank' },
                    { id: 'pnb', name: 'Punjab National Bank' },
                  ].map((bank) => (
                    <button
                      key={bank.id}
                      onClick={() => setSelectedBank(bank.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedBank === bank.id
                          ? 'border-amber-600 bg-amber-50 text-amber-950 font-bold'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {bank.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Cash on Delivery / Counter Pay */}
            {paymentMethod === 'cod' && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center space-y-2">
                <Banknote className="w-10 h-10 text-amber-600 mx-auto" />
                <h4 className="font-extrabold text-sm text-amber-950 font-['Outfit']">
                  {orderSummary.orderType === 'delivery' ? 'Pay Cash on Delivery' : 'Pay at Counter (Takeaway)'}
                </h4>
                <p className="text-xs text-amber-800">
                  Please keep exact change of <strong>₹{orderSummary.total}</strong> ready. Our rider or counter executive will receive the amount.
                </p>
              </div>
            )}

            {/* Bottom Pay Button */}
            <div className="pt-2">
              <button
                onClick={handleProcessPayment}
                className="w-full bg-gradient-to-r from-amber-600 via-rose-600 to-amber-700 hover:from-amber-700 hover:to-rose-700 text-white font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-base font-['Outfit'] transition-all active:scale-98"
              >
                <Lock className="w-4 h-4" />
                <span>Pay ₹{orderSummary.total} Now</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
