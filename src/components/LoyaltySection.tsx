import React, { useState } from 'react';
import { Award, Sparkles, Gift, Check, ArrowRight, Share2, Copy, AlertCircle } from 'lucide-react';
import { LOYALTY_TIERS, LoyaltyTier } from '../data/momozaData';
import { ScratchCard } from './ScratchCard';

interface LoyaltySectionProps {
  loyaltyPoints: number;
  onAddPoints: (pts: number) => void;
  onRedeemReward: (cost: number, rewardName: string, couponCode: string) => void;
}

export const LoyaltySection: React.FC<LoyaltySectionProps> = ({
  loyaltyPoints,
  onAddPoints,
  onRedeemReward
}) => {
  const [copiedReferral, setCopiedReferral] = useState(false);
  const [redeemedAlert, setRedeemedAlert] = useState<string | null>(null);

  // Determine current tier
  let currentTier: LoyaltyTier = LOYALTY_TIERS[0];
  let nextTier: LoyaltyTier | null = LOYALTY_TIERS[1];

  if (loyaltyPoints >= 800) {
    currentTier = LOYALTY_TIERS[2];
    nextTier = null;
  } else if (loyaltyPoints >= 300) {
    currentTier = LOYALTY_TIERS[1];
    nextTier = LOYALTY_TIERS[2];
  }

  // Progress percentage to next tier
  const minCurrent = currentTier.minPoints;
  const maxNext = nextTier ? nextTier.minPoints : 1000;
  const progressPercent = nextTier
    ? Math.min(100, Math.max(0, ((loyaltyPoints - minCurrent) / (maxNext - minCurrent)) * 100))
    : 100;

  const rewards = [
    {
      id: 'rw1',
      title: 'Free Special Kullad Masala Chai',
      cost: 100,
      code: 'FREEKULLAD',
      desc: 'Get 1 complimentary fresh Assam Kullad Chai on your next order.',
      icon: '☕'
    },
    {
      id: 'rw2',
      title: 'Free Half Steamed Veg Momo Plate',
      cost: 220,
      code: 'FREEMOMO6',
      desc: 'Get 6 pcs handcrafted Classic Steamed Paneer Momo free.',
      icon: '🥟'
    },
    {
      id: 'rw3',
      title: 'Flat ₹150 OFF Momoza Voucher',
      cost: 350,
      code: 'LOYAL150',
      desc: 'Instant ₹150 discount on orders above ₹299.',
      icon: '🏷️'
    },
    {
      id: 'rw4',
      title: 'Free Malpani Cold Coffee with Ice Cream',
      cost: 200,
      code: 'FREECOLDCOFFEE',
      desc: 'Thick creamy cold coffee topped with vanilla ice cream.',
      icon: '🥤'
    },
  ];

  const handleClaimReward = (rw: typeof rewards[0]) => {
    if (loyaltyPoints < rw.cost) {
      alert(`You need ${rw.cost - loyaltyPoints} more points to redeem ${rw.title}.`);
      return;
    }

    onRedeemReward(rw.cost, rw.title, rw.code);
    setRedeemedAlert(`Successfully redeemed! Coupon code ${rw.code} copied to clipboard & added to your rewards!`);
    setTimeout(() => setRedeemedAlert(null), 5000);
  };

  const handleCopyReferral = () => {
    navigator.clipboard?.writeText('https://momoza.in?ref=LAKHIMPUR2026');
    setCopiedReferral(true);
    setTimeout(() => setCopiedReferral(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 bg-rose-100 border border-rose-300 text-rose-900 px-3.5 py-1 rounded-full text-xs font-bold">
          <Award className="w-4 h-4 text-rose-600" />
          <span>MOMOZA REWARDS CLUB</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit']">
          Earn Points on Every Bite & Sip
        </h2>
        <p className="text-slate-600 text-sm">
          Collect 10 Momo Points for every ₹100 spent at our KB Road store or online. Redeem for free momos, chai, and vouchers!
        </p>
      </div>

      {/* Redeemed Success Alert Banner */}
      {redeemedAlert && (
        <div className="bg-emerald-500 text-slate-950 p-4 rounded-2xl font-bold text-xs sm:text-sm text-center shadow-lg flex items-center justify-center gap-2 animate-bounce">
          <Sparkles className="w-5 h-5 text-slate-950" />
          <span>{redeemedAlert}</span>
        </div>
      )}

      {/* Main Tier Dashboard Header Card */}
      <div className="bg-gradient-to-r from-[#1C1614] via-[#2A1E1B] to-[#1C1614] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-amber-500/30 grid md:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Points & Tier */}
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{currentTier.badge}</span>
            <span className={`text-xs font-black px-3 py-1 rounded-full border ${currentTier.color}`}>
              {currentTier.name} Member
            </span>
          </div>

          <div>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Your Balance</span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black text-amber-400 font-['Outfit']">
                {loyaltyPoints}
              </span>
              <span className="text-sm text-slate-300 font-bold">Momo Points (₹{Math.floor(loyaltyPoints / 10)} Value)</span>
            </div>
          </div>

          {/* Progress bar to next tier */}
          {nextTier ? (
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs text-slate-300 font-medium">
                <span>Next Tier: <strong>{nextTier.name}</strong></span>
                <span>{loyaltyPoints} / {nextTier.minPoints} pts</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/10">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          ) : (
            <p className="text-xs text-amber-300 font-bold">
              👑 You are at the Highest Tier! Enjoy 15 pts/₹100 & free delivery forever.
            </p>
          )}

        </div>

        {/* Right Side: Tier Perks List */}
        <div className="md:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 backdrop-blur-xs">
          <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Your Active Tier Perks</span>
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {currentTier.perks.map((perk, i) => (
              <li key={i} className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Daily Scratch Card Section */}
      <ScratchCard onClaimBonusPoints={onAddPoints} />

      {/* Rewards Catalog */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Gift className="w-6 h-6 text-rose-600" />
            <span>Redeem Points for Rewards</span>
          </h3>
          <span className="text-xs text-slate-500 font-medium">10 Points = ₹1 Savings</span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {rewards.map((rw) => {
            const canAfford = loyaltyPoints >= rw.cost;

            return (
              <div
                key={rw.id}
                className="bg-white rounded-3xl p-5 border border-amber-900/10 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl p-3 bg-amber-50 rounded-2xl shrink-0">{rw.icon}</div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base font-['Outfit']">
                      {rw.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">{rw.desc}</p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="font-black text-amber-800 text-lg font-['Outfit']">{rw.cost}</span>
                    <span className="text-xs text-slate-500 font-bold">Pts Required</span>
                  </div>

                  <button
                    onClick={() => handleClaimReward(rw)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      canAfford
                        ? 'bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white shadow-md active:scale-95'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {canAfford ? 'Redeem Voucher' : `Need ${rw.cost - loyaltyPoints} More Pts`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lakhimpur Friend Referral Card */}
      <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <span className="bg-amber-200 text-amber-950 text-[10px] font-black px-2.5 py-0.5 rounded-full">
            REFER & EARN
          </span>
          <h4 className="text-xl font-extrabold text-amber-950 font-['Outfit']">
            Invite North Lakhimpur Friends
          </h4>
          <p className="text-xs text-amber-900/80 max-w-md">
            Share your personal Momoza referral link with friends in Lakhimpur. Both of you get <strong>50 Bonus Momo Points</strong> on their first online order!
          </p>
        </div>

        <button
          onClick={handleCopyReferral}
          className="bg-amber-900 hover:bg-amber-950 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          {copiedReferral ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          <span>{copiedReferral ? 'Referral Link Copied!' : 'Copy Referral Link'}</span>
        </button>
      </div>

    </div>
  );
};
