/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Save, User, Shield, Sliders, Trash2, Plus, Moon, Sun, Award, CreditCard } from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsViewProps {
  profile: UserProfile;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function SettingsView({
  profile,
  onUpdateProfile,
  theme,
  onToggleTheme,
}: SettingsViewProps) {
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [wakeUp, setWakeUp] = useState(profile.preferences.wakeUpTime);
  const [sleep, setSleep] = useState(profile.preferences.sleepTime);
  const [waterGoal, setWaterGoal] = useState(profile.preferences.waterGoalMl);
  const [prayerMethod, setPrayerMethod] = useState(profile.preferences.prayerMethod);

  // Focus goals manager
  const [newGoalText, setNewGoalText] = useState('');

  const handleUpdateBaseSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name,
      avatar,
      preferences: {
        ...profile.preferences,
        wakeUpTime: wakeUp,
        sleepTime: sleep,
        waterGoalMl: Number(waterGoal) || 2000,
        prayerMethod: prayerMethod,
      }
    });
    alert('Base profile settings updated successfully! Visual models refreshed.');
  };

  const handleAddGoal = () => {
    if (!newGoalText.trim()) return;
    const updatedGoals = [...profile.goals, newGoalText.trim()];
    onUpdateProfile({ goals: updatedGoals });
    setNewGoalText('');
  };

  const handleDeleteGoal = (index: number) => {
    const updatedGoals = [...profile.goals];
    updatedGoals.splice(index, 1);
    onUpdateProfile({ goals: updatedGoals });
  };

  const togglePremiumPromotion = () => {
    const isNow = !profile.isPremium;
    onUpdateProfile({ isPremium: isNow });
    alert(isNow ? "🎉 Congratulations! AI Premium Pro licenses applied onto your active workspace state successfully." : "Standard freemium schedules restored.");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="border-b pb-4 dark:border-slate-800">
        <h2 className="font-sans font-bold text-2xl tracking-tight">Workspace Preferences</h2>
        <p className="text-xs opacity-75">Fine-tune bedtime schedules, water goals, and customize experience indicators.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Settings inputs form columns */}
        <div className="lg:col-span-7 space-y-6">
          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} shadow-lg`}>
            
            <form onSubmit={handleUpdateBaseSettings} className="space-y-4">
              <div>
                <h3 className="font-sans font-bold text-sm mb-4 flex items-center space-x-1.5 border-b pb-2 dark:border-slate-800">
                  <Sliders className="w-4 h-4 text-indigo-400" />
                  <span>Routine preferences parameters</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="text-xs">
                  <label className="block opacity-70 mb-1 leading-normal font-sans">Human Profile Name</label>
                  <input
                    id="settings-name"
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-300'}`}
                  />
                </div>

                <div className="text-xs">
                  <label className="block opacity-70 mb-1 leading-normal font-sans">Avatar Photo URL</label>
                  <input
                    id="settings-avatar"
                    type="text"
                    value={avatar}
                    onChange={e => setAvatar(e.target.value)}
                    className={`w-full p-2.5 rounded-lg border focus:outline-none text-xs ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-300'}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-xs">
                  <label className="block opacity-70 mb-1 font-sans">Wakeup Hour</label>
                  <input
                    type="time"
                    value={wakeUp}
                    onChange={e => setWakeUp(e.target.value)}
                    className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50'}`}
                  />
                </div>

                <div className="text-xs">
                  <label className="block opacity-70 mb-1 font-sans">Target Rest Hour (Bedtime)</label>
                  <input
                    type="time"
                    value={sleep}
                    onChange={e => setSleep(e.target.value)}
                    className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50'}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block opacity-70 mb-1 font-sans">Daily Hydration (ml)</label>
                  <input
                    type="number"
                    min={1000}
                    max={8000}
                    value={waterGoal}
                    onChange={e => setWaterGoal(Number(e.target.value))}
                    className={`w-full p-2 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50'}`}
                  />
                </div>

                <div>
                  <label className="block opacity-70 mb-1 font-sans">Prayer Methodology</label>
                  <select
                    value={prayerMethod}
                    onChange={e => setPrayerMethod(e.target.value)}
                    className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50'}`}
                  >
                    <option value="Standard">Standard (Noon anchor)</option>
                    <option value="Alternative">Equilibrium (Symmetric cycles)</option>
                  </select>
                </div>
              </div>

              <button
                id="save-settings-btn"
                type="submit"
                className="mt-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold font-sans flex items-center space-x-1 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Parameters</span>
              </button>
            </form>
          </div>

          {/* Theme setting widgets */}
          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-3`}>
            <h4 className="font-sans font-bold text-sm">Theme selections</h4>
            <p className="text-xs opacity-70">Adjust the visual focus parameters according to your physical desk ambient lighting.</p>
            <div className="flex items-center space-x-3">
              <button
                id="toggle-theme-light-btn"
                onClick={onToggleTheme}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 border transition-all ${theme === 'light' ? 'border-indigo-500 bg-white text-slate-900 shadow-sm' : 'border-slate-800 bg-slate-950 text-slate-400 hover:bg-slate-900'} cursor-pointer`}
              >
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Standard Day Light theme</span>
              </button>

              <button
                id="toggle-theme-dark-btn"
                onClick={onToggleTheme}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 border transition-all ${theme === 'dark' ? 'border-indigo-500 bg-slate-900 text-white shadow-sm' : 'border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100'} cursor-pointer`}
              >
                <Moon className="w-4 h-4 text-purple-400" />
                <span>Focus Eye-Safe Dark theme</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right profile credentials & goals sidebar columns */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* User productivity scorecard card */}
          <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
            <div className="flex items-center space-x-3">
              <img 
                src={avatar} 
                alt="Profile Avatar" 
                className="w-12 h-12 rounded-xl object-cover border border-indigo-500/10"
              />
              <div>
                <h4 className="font-sans font-bold text-sm leading-normal">{profile.name}</h4>
                <p className="text-[10px] opacity-60 font-mono">ROLE: AI PRODUCTIVITY ENGINEER</p>
              </div>
            </div>

            <div className="space-y-1 bg-slate-950/20 p-3 rounded-xl border border-slate-800/40">
              <div className="flex justify-between items-center text-xs">
                <span className="font-sans text-slate-400">XP Accomplished:</span>
                <span className="font-mono font-bold text-indigo-400">340 / 500 XP</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '68%' }} />
              </div>
              <span className="text-[9px] opacity-50 block leading-relaxed pt-1 flex items-center">
                <Award className="w-3.5 h-3.5 mr-1 text-amber-500" />
                Next milestone unlocks advanced template routines.
              </span>
            </div>

            {/* Premium Upgrade simulation buttons */}
            <button
              id="settings-premium-toggle"
              onClick={togglePremiumPromotion}
              className={`w-full py-2.5 rounded-xl text-xs font-bold font-sans text-center transition-all flex items-center justify-center space-x-1.5 ${profile.isPremium ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-gradient-to-tr from-purple-600 to-indigo-600 hover:opacity-95 text-white shadow-md shadow-indigo-600/10'} cursor-pointer`}
            >
              <CreditCard className="w-4 h-4" />
              <span>{profile.isPremium ? 'Downgrade to Standard' : 'Instant AI Premium Pro Upgrade'}</span>
            </button>
          </div>

          {/* Active Goals list controller */}
          <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
            <div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-400">Current active scope goals</h4>
              <p className="text-[10px] opacity-60">Custom milestone tags shown on landing schedules.</p>
            </div>

            <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
              {profile.goals.map((goal, idx) => (
                <div key={idx} className="p-2 bg-slate-950/20 border border-slate-850 rounded-xl flex items-center justify-between text-xs">
                  <span className="truncate opacity-90 pr-2">{goal}</span>
                  <button
                    id={`delete-goal-${idx}`}
                    onClick={() => handleDeleteGoal(idx)}
                    className="p-1 text-rose-400 hover:bg-rose-500/10 rounded cursor-pointer flex-shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex space-x-2">
              <input
                id="new-goal-text-input"
                type="text"
                value={newGoalText}
                onChange={e => setNewGoalText(e.target.value)}
                placeholder="Log active milestone"
                className={`flex-1 p-2 text-xs rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-850 text-white placeholder-slate-600' : 'bg-slate-50'}`}
              />
              <button
                id="add-goal-btn"
                onClick={handleAddGoal}
                className="px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
