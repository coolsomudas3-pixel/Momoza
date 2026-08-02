import React, { useState } from 'react';
import { Star, MessageSquare, Plus, CheckCircle2 } from 'lucide-react';
import { MOCK_REVIEWS } from '../data/momozaData';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // New review form
  const [name, setName] = useState('');
  const [location, setLocation] = useState('KB Road, Lakhimpur');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newRev = {
      id: `r-${Date.now()}`,
      name,
      location,
      rating,
      date: 'Just now',
      comment
    };

    setReviews([newRev, ...reviews]);
    setShowAddForm(false);
    setName('');
    setComment('');
  };

  return (
    <div className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 rounded-3xl mx-4 sm:mx-6 lg:mx-8 my-8 border border-slate-800 shadow-2xl">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">💬</span>
              <h3 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                Loved by Lakhimpur Locals
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Read real reviews from customer foodies in Malpani Chariali & KB Road
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all hover:scale-105"
          >
            {showAddForm ? 'Close Form' : 'Write a Review'}
          </button>
        </div>

        {/* Add Review Form */}
        {showAddForm && (
          <form onSubmit={handleSubmitReview} className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 space-y-4 max-w-lg mx-auto">
            <h4 className="text-sm font-bold text-amber-300 font-['Outfit']">Share Your Momoza Experience</h4>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Biswajit Saikia"
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Your Location in Lakhimpur</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-1">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 text-amber-400"
                  >
                    <Star className={`w-6 h-6 ${star <= rating ? 'fill-amber-400' : 'text-slate-600'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-1">Review Comment</label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="How were the momos, chai, or delivery speed?"
                className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 text-slate-950 font-black text-xs py-2.5 rounded-xl"
            >
              Post Review
            </button>
          </form>
        )}

        {/* Reviews Cards Grid */}
        <div className="grid sm:grid-cols-3 gap-4">
          {reviews.map((rev) => (
            <div key={rev.id} className="bg-slate-800/60 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-500">{rev.date}</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white block">{rev.name}</span>
                  <span className="text-[10px] text-slate-400">{rev.location}</span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" title="Verified Customer" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
