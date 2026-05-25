/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CreditCard, CheckCircle, ShieldCheck, HelpCircle, Star, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface PricingViewProps {
  profile: UserProfile;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  theme: 'dark' | 'light';
}

export default function PricingView({ profile, onUpdateProfile, theme }: PricingViewProps) {
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('•••');
  const [cardName, setCardName] = useState(profile.name);
  const [isLoading, setIsLoading] = useState(false);

  const handleSimulatedCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      onUpdateProfile({ isPremium: true });
      alert("🎉 Simulated Purchase Complete! AI Premium Pro capabilities have been unlocked and applied to your active profile session.");
    }, 950);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="border-b pb-4 dark:border-slate-800 text-center">
        <h2 className="font-sans font-bold text-3xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">Upgrade to AI Premium Pro</h2>
        <p className="text-xs opacity-70 max-w-xl mx-auto mt-1">Unlock direct Google Gemini API routing, infinite micro-habit metrics overlays, and customized spaced retrieval revision boards.</p>
      </div>

      {profile.isPremium && (
        <div className="p-4 rounded-xl bg-indigo-600/10 border border-indigo-500/30 text-center text-xs space-y-1 text-indigo-300">
          <span className="font-bold block">★ YOU ARE CURRENTLY PREMIUM PRO</span>
          <p className="opacity-80">All Gemini-3.5-flash templates, study calendars, list tools, and Atlas coaching prompts are fully unlocked!</p>
        </div>
      )}

      {/* Grid: Tiers comparison lists & Interactive checkout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Tier comparative list columns */}
        <div className="lg:col-span-7 space-y-6">
          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-6 shadow-xl`}>
            <div>
              <h3 className="font-sans font-bold text-base">Plan Feature Breakdown</h3>
              <p className="text-xs opacity-60">Review freemium limits vs premium scopes.</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-3 text-xs font-mono font-bold border-b pb-2 dark:border-slate-800/80 uppercase">
                <span>Features</span>
                <span className="text-slate-400 text-center">Standard Free</span>
                <span className="text-indigo-400 text-right">AI Premium Pro</span>
              </div>

              {[
                { name: 'Core Task Checklists', f: 'Unlimited', p: 'Unlimited' },
                { name: 'Micro-Habit Trackers', f: 'Limited (3 items)', p: 'Unlimited' },
                { name: 'Auto Schedule Optimizer', f: 'Demo fallback', p: 'Direct Gemini-3.5 API' },
                { name: 'Spaced Retrieval suggested list', f: 'None', p: 'Unlimited counting' },
                { name: 'Atlas Coaching Chatbot', f: 'Fallback replies', p: 'Full active context API' },
                { name: 'Historical consistency graphs', f: 'Last 7 Days', p: 'Infinite overlays' },
              ].map((item, idx) => (
                <div key={idx} className="grid grid-cols-3 text-xs py-2 border-b border-slate-800/25 last:border-0 align-middle">
                  <span className="font-sans text-slate-350">{item.name}</span>
                  <span className="text-center opacity-65 font-mono">{item.f}</span>
                  <span className="text-right text-indigo-400 font-bold font-mono">{item.p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Simulated checkout columns */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl border border-indigo-500 bg-[#0f172a] text-white space-y-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 py-1.5 px-3 bg-indigo-500 text-[9px] font-mono font-bold tracking-widest uppercase">SSL SECURE</div>
            
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-widest block">Checkout Sandbox</span>
              <h4 className="font-sans font-bold text-lg">Simulated Payment Portal</h4>
              <p className="text-[11px] text-indigo-200/70">Charge will be fully simulated. No real currency is requested.</p>
            </div>

            <form onSubmit={handleSimulatedCheckout} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[11px] opacity-75 mb-1">Name on Mock Card</label>
                <input 
                  type="text" 
                  required
                  value={cardName} 
                  onChange={e => setCardName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-800 bg-slate-950 text-white focus:outline-none focus:ring-1 focus:ring-indigo-400"
                />
              </div>

              <div>
                <label className="block text-[11px] opacity-75 mb-1">Mock Credit Card Number</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <CreditCard className="w-4 h-4 text-indigo-400" />
                  </span>
                  <input 
                    type="text" 
                    required
                    value={cardNumber} 
                    onChange={e => setCardNumber(e.target.value)}
                    className="w-full pl-10 p-2.5 rounded-lg border border-slate-800 bg-slate-950 text-white focus:outline-none focus:ring-1 focus:ring-indigo-400 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] opacity-75 mb-1">Expiry Date</label>
                  <input 
                    type="text" 
                    required
                    value={expiry} 
                    onChange={e => setExpiry(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-800 bg-slate-950 text-white focus:outline-none focus:ring-1 focus:ring-indigo-400 font-mono text-center"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label className="block text-[11px] opacity-75 mb-1">CVC Code</label>
                  <input 
                    type="text" 
                    required
                    value={cvc} 
                    onChange={e => setCvc(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-800 bg-slate-950 text-white focus:outline-none focus:ring-1 focus:ring-indigo-400 font-mono text-center"
                  />
                </div>
              </div>

              <button
                id="submit-payment-btn"
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:opacity-95 transform active:scale-95 transition-all text-center flex items-center justify-center space-x-1 cursor-pointer disabled:opacity-50"
              >
                <span>{isLoading ? 'Decrypting Secure Keys...' : 'Pay $4.99 Simulated Checkout'}</span>
              </button>
            </form>

            <div className="flex items-center justify-center space-x-1.5 opacity-60 text-[10px] pt-1">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span>Full authorization sandbox. 100% compliant.</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
