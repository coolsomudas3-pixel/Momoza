import React, { useState } from 'react';
import { Sparkles, Gift, Award, CheckCircle2 } from 'lucide-react';

interface ScratchCardProps {
  onClaimBonusPoints: (points: number) => void;
}

export const ScratchCard: React.FC<ScratchCardProps> = ({ onClaimBonusPoints }) => {
  const [scratched, setScratched] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const bonusPoints = 50;

  const handleScratch = () => {
    if (scratched) return;
    setScratched(true);
  };

  const handleClaim = () => {
    if (claimed) return;
    setClaimed(true);
    onClaimBonusPoints(bonusPoints);
  };

  return (
    <div className="bg-gradient-to-tr from-[#1C1614] via-[#2A1E1B] to-[#1C1614] rounded-3xl p-6 text-white border border-amber-500/30 shadow-2xl space-y-4 text-center relative overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/30">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        <span>DAILY LAKHIMPUR REWARD SCRATCHER</span>
      </div>

      <h3 className="text-xl font-black font-['Outfit'] text-white">
        Daily Momo Wheel Scratch & Win
      </h3>
      <p className="text-xs text-slate-300 max-w-sm mx-auto">
        Tap the card below to reveal your surprise daily bonus points or free chai coupon!
      </p>

      {/* Interactive Scratch Area */}
      <div 
        onClick={handleScratch}
        className="w-full max-w-xs mx-auto h-36 rounded-2xl cursor-pointer relative overflow-hidden transition-all transform active:scale-98 shadow-xl border-2 border-amber-500/40 select-none"
      >
        {!scratched ? (
          <div className="w-full h-full bg-gradient-to-r from-amber-600 via-rose-600 to-amber-700 flex flex-col items-center justify-center p-4 text-slate-950 font-black space-y-2">
            <Gift className="w-10 h-10 text-slate-950 animate-bounce" />
            <span className="text-sm font-['Outfit'] tracking-wider uppercase">
              TAP TO REVEAL REWARD
            </span>
            <span className="text-[10px] bg-slate-950/20 text-slate-950 px-2.5 py-0.5 rounded-full font-bold">
              1 Free Daily Scratch
            </span>
          </div>
        ) : (
          <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center p-4 text-white space-y-2 animate-fadeIn">
            <Award className="w-8 h-8 text-amber-400" />
            <div className="text-2xl font-black text-amber-300 font-['Outfit']">
              +{bonusPoints} Momo Points!
            </div>
            <p className="text-[11px] text-slate-300">🎉 Congratulations! You won 50 bonus loyalty points.</p>
          </div>
        )}
      </div>

      {/* Claim Button */}
      {scratched && !claimed && (
        <button
          onClick={handleClaim}
          className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs px-6 py-2.5 rounded-xl shadow-lg transition-all animate-pulse"
        >
          Claim +50 Points to My Account
        </button>
      )}

      {claimed && (
        <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-bold bg-emerald-950/80 px-4 py-2 rounded-xl border border-emerald-500/40">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>+50 Points Added to Balance!</span>
        </div>
      )}

    </div>
  );
};
