/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Flame, Droplet, CheckSquare, Plus, Minus, Trophy, Calendar, Sparkles, BookOpen, Smile, Zap } from 'lucide-react';
import { Habit, UserProfile } from '../types';

interface HabitViewProps {
  profile: UserProfile;
  habits: Habit[];
  onUpdateHabit: (habitId: string, newValue: number) => void;
  onIncrementStreak: (habitId: string) => void;
  theme: 'dark' | 'light';
}

export default function HabitView({
  profile,
  habits,
  onUpdateHabit,
  onIncrementStreak,
  theme,
}: HabitViewProps) {
  const [celebrateHabitId, setCelebrateHabitId] = useState<string | null>(null);
  
  // Custom prayer flags for today
  const [prayersState, setPrayersState] = useState([
    { name: 'Dawn (Fajr)', done: true },
    { name: 'Noon (Dhuhr)', done: true },
    { name: 'Afternoon (Asr)', done: false },
    { name: 'Sunset (Maghrib)', done: false },
    { name: 'Night (Isha)', done: false },
  ]);

  const handleTogglePrayer = (index: number) => {
    const updated = [...prayersState];
    updated[index].done = !updated[index].done;
    setPrayersState(updated);

    // If prayer completed, increment standard prayer habit progress if exists
    const prayerHabit = habits.find(h => h.category === 'Prayer');
    if (prayerHabit) {
      const completedCount = updated.filter(p => p.done).length;
      onUpdateHabit(prayerHabit.id, completedCount);
    }
  };

  const handleIncrementAmount = (habitId: string, current: number, step: number, max: number) => {
    const updatedVal = Math.min(max, Math.max(0, current + step));
    onUpdateHabit(habitId, updatedVal);
    
    if (updatedVal >= max && current < max) {
      setCelebrateHabitId(habitId);
      setTimeout(() => setCelebrateHabitId(null), 3000);
    }
  };

  const claimStreakBoost = (habitId: string) => {
    onIncrementStreak(habitId);
    setCelebrateHabitId(habitId);
    setTimeout(() => setCelebrateHabitId(null), 2500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Upper header */}
      <div className="border-b pb-4 dark:border-slate-800">
        <h2 className="font-sans font-bold text-2xl tracking-tight">Active Habits, Water & Focus Routine</h2>
        <p className="text-xs opacity-75">Sticking to small, daily metrics is the ultimate compound interest for life. Track your daily consistency marks below.</p>
      </div>

      {celebrateHabitId && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 text-slate-950 font-bold text-xs flex items-center justify-between shadow-xl animate-bounce">
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5" />
            <span>Habit Milestone Met! Daily streak boosted. Keep pushing!</span>
          </div>
          <Sparkles className="w-5 h-5 animate-spin" />
        </div>
      )}

      {/* Grid: Hydration & Prayer logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Module Content Section 1: Detailed Hydration */}
        <div className={`lg:col-span-7 p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-5`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                <Droplet className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-sm">Cerebral Hydration Analytics</h3>
                <p className="text-[10px] opacity-60">Control active hydration levels today.</p>
              </div>
            </div>
            
            {habits.filter(h => h.category === 'Water').map(waterItem => {
              const perc = Math.min(100, Math.round((waterItem.current / waterItem.target) * 100));
              return (
                <span key={waterItem.id} className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/10">
                  {waterItem.current} / {waterItem.target} ml ({perc}%)
                </span>
              );
            })}
          </div>

          <div className="space-y-4">
            {habits.filter(h => h.category === 'Water').map(waterItem => {
              const pct = Math.min(100, Math.round((waterItem.current / waterItem.target) * 100));
              return (
                <div key={waterItem.id} className="space-y-3">
                  <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden border border-slate-750 p-0.5">
                    <div 
                      className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 h-full rounded-full transition-all duration-300 relative"
                      style={{ width: `${pct}%` }}
                    >
                      <span className="absolute right-2 top-0 text-[8px] text-white font-bold font-mono">
                        {pct > 15 ? `${pct}%` : ''}
                      </span>
                    </div>
                  </div>

                  {/* Water quick action increments buttons */}
                  <div className="grid grid-cols-4 gap-2.5">
                    {[
                      { l: '+250ml Glass', v: 250 },
                      { l: '+500ml Bottle', v: 500 },
                      { l: '+750ml Thermos', v: 750 },
                      { l: '-250ml Reset', v: -250 },
                    ].map((btn, idx) => (
                      <button
                        key={idx}
                        id={`water-increment-${idx}`}
                        onClick={() => handleIncrementAmount(waterItem.id, waterItem.current, btn.v, waterItem.target)}
                        className={`py-2 px-1 rounded-xl text-[10px] font-sans font-bold transition-all text-center ${btn.v > 0 ? 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/20' : 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/10'} cursor-pointer`}
                      >
                        {btn.l}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-1.5">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span className="text-[11px] font-mono font-semibold">Streak Count: {waterItem.streak} consecutive days</span>
                    </div>
                    <button
                      onClick={() => claimStreakBoost(waterItem.id)}
                      className="text-[10px] font-sans font-bold text-amber-400 bg-amber-400/5 px-2.5 py-1 rounded-lg border border-amber-400/10 hover:bg-amber-400/15"
                    >
                      Boost Streak 🔥
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={`p-3 rounded-xl text-[10px] leading-relaxed opacity-75 ${theme === 'dark' ? 'bg-slate-950 text-slate-300' : 'bg-slate-50 text-slate-600'}`}>
            💡 AI Advice: Dehydration induces mild cognitive slowing and increased distractibility indices. Log water immediately after waking to flush brain toxins accumulated during sleep.
          </div>
        </div>

        {/* Module Content Section 2: Prayer Tracker */}
        <div className={`lg:col-span-5 p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <CheckSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-sm">Reflective Prayer Checklists</h3>
                <p className="text-[10px] opacity-60">Establish consistent calibration blocks.</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {prayersState.map((prayer, idx) => (
              <div 
                key={idx}
                className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-colors ${prayer.done ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : theme === 'dark' ? 'bg-slate-950 border-slate-800 hover:bg-slate-900' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}
              >
                <span className="font-semibold font-sans">{prayer.name}</span>
                <button
                  id={`toggle-prayer-${idx}`}
                  onClick={() => handleTogglePrayer(idx)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-sans font-bold border transition-colors cursor-pointer ${prayer.done ? 'bg-emerald-600 text-white border-emerald-500' : 'border-slate-600 font-semibold'}`}
                >
                  {prayer.done ? 'Checked' : 'Mark Done'}
                </button>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-center opacity-50 block font-mono">Connected to Standard Prayer Method timings.</p>
        </div>

      </div>

      {/* Core habits grid: Exercise, Mindful Reading, and Custom streak counts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Workout Tracker item */}
        {habits.filter(h => h.category === 'Exercise').map(workout => {
          const perc = Math.min(100, Math.round((workout.current / workout.target) * 100));
          return (
            <div key={workout.id} className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">🏋️</span>
                  <div>
                    <h4 className="font-sans font-bold text-xs">Gym & Cardio Output</h4>
                    <span className="text-[10px] opacity-55 block">Daily target: {workout.target} minutes</span>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-indigo-400">{workout.current} / {workout.target} mins</span>
              </div>

              <div className="space-y-2">
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-orange-500 to-amber-400 h-2 rounded-full" style={{ width: `${perc}%` }} />
                </div>
                
                {/* Manual updates workout minutes */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex space-x-1.5">
                    <button
                      id="gym-dec-btn"
                      onClick={() => handleIncrementAmount(workout.id, workout.current, -15, workout.target)}
                      className="p-1 px-2 text-[10px] bg-slate-800 rounded font-bold hover:bg-slate-700"
                    >
                      -15m
                    </button>
                    <button
                      id="gym-inc-btn"
                      onClick={() => handleIncrementAmount(workout.id, workout.current, 15, workout.target)}
                      className="p-1 px-2 text-[10px] bg-indigo-600 text-white rounded font-bold hover:bg-indigo-500"
                    >
                      +15m
                    </button>
                  </div>
                  <span className="text-[10px] opacity-60 font-mono">🔥 Streak: {workout.streak} days</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Read Tracker item */}
        {habits.filter(h => h.category === 'Reading').map(read => {
          const perc = Math.min(100, Math.round((read.current / read.target) * 100));
          return (
            <div key={read.id} className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-purple-400" />
                  <div>
                    <h4 className="font-sans font-bold text-xs">Mindful Book reading</h4>
                    <span className="text-[10px] opacity-55 block">Daily target: {read.target} minutes</span>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-purple-300">{read.current} / {read.target} mins</span>
              </div>

              <div className="space-y-2">
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full" style={{ width: `${perc}%` }} />
                </div>
                
                {/* Manual updates read minutes */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex space-x-1.5">
                    <button
                      id="read-dec-btn"
                      onClick={() => handleIncrementAmount(read.id, read.current, -5, read.target)}
                      className="p-1 px-2 text-[10px] bg-slate-800 rounded font-bold hover:bg-slate-700"
                    >
                      -5m
                    </button>
                    <button
                      id="read-inc-btn"
                      onClick={() => handleIncrementAmount(read.id, read.current, 5, read.target)}
                      className="p-1 px-2 text-[10px] bg-purple-600 text-white rounded font-bold hover:bg-purple-500"
                    >
                      +5m
                    </button>
                  </div>
                  <span className="text-[10px] opacity-60 font-mono">🔥 Streak: {read.streak} days</span>
                </div>
              </div>
            </div>
          );
        })}

      </div>

    </div>
  );
}
