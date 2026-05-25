/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Flame, Droplet, CheckSquare, Clock, ArrowRight, RefreshCw, Trophy, Coffee, Check, Lightbulb } from 'lucide-react';
import { Task, Habit, RoutineItem, UserProfile } from '../types';

interface DashboardViewProps {
  profile: UserProfile;
  tasks: Task[];
  habits: Habit[];
  routine: RoutineItem[];
  onToggleTask: (taskId: string) => void;
  onUpdateHabit: (habitId: string, newValue: number) => void;
  onNavigateTo: (page: string) => void;
  theme: 'dark' | 'light';
}

export default function DashboardView({
  profile,
  tasks,
  habits,
  routine,
  onToggleTask,
  onUpdateHabit,
  onNavigateTo,
  theme,
}: DashboardViewProps) {
  const [aiQuote, setAiQuote] = useState('Retrieve your daily system motivation quotes with AI...');
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [celebrateWater, setCelebrateWater] = useState(false);

  // Fetch AI Quote on load
  useEffect(() => {
    fetchAiQuote();
  }, []);

  const fetchAiQuote = async () => {
    setQuoteLoading(true);
    try {
      const res = await fetch('/api/motivation');
      const data = await res.json();
      if (data.quote) {
        setAiQuote(data.quote);
      }
    } catch (err) {
      setAiQuote("You do not rise to the level of your goals. You fall to the level of your systems. — James Clear");
    } finally {
      setQuoteLoading(false);
    }
  };

  // Compute stats
  const activeTasks = tasks.filter(t => t.status !== 'Done');
  const completedTodayTasks = tasks.filter(t => t.status === 'Done');
  
  const waterHabit = habits.find(h => h.category === 'Water');
  const hydrationPercentage = waterHabit ? Math.min(100, Math.round((waterHabit.current / waterHabit.target) * 105)) : 0;

  // Compute daily routine completion rate (simulated completion score based on checked off items or task done ratio)
  const taskCompletionRate = tasks.length > 0 ? Math.round((completedTodayTasks.length / tasks.length) * 100) : 0;
  const overallProductivityScore = Math.min(100, Math.round(taskCompletionRate * 0.4 + (hydrationPercentage * 0.3) + 45));

  const handleQuickWaterAdd = () => {
    if (waterHabit) {
      const updated = waterHabit.current + 250;
      onUpdateHabit(waterHabit.id, updated);
      if (updated >= waterHabit.target && waterHabit.current < waterHabit.target) {
        setCelebrateWater(true);
        setTimeout(() => setCelebrateWater(false), 3000);
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Upper Welcome Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-sans font-bold text-2xl tracking-tight">
            Welcome, {profile.name}!
          </h2>
          <p className="text-xs opacity-70">
            Current Level: <span className="font-bold text-indigo-400">Level {profile.level} Routine Architect</span> • {profile.xpPoints} XP
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {profile.isPremium && (
            <span className="text-[10px] font-sans font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full animate-pulse">
              ★ Premium Pro Activated
            </span>
          )}
          <span className="text-[11px] font-mono opacity-60 bg-slate-900/10 dark:bg-slate-950/40 border border-slate-500/10 px-2.5 py-1 rounded-lg">
            UTC: 10:23
          </span>
        </div>
      </div>

      {/* AI Quote Banner Component */}
      <div className={`p-4 sm:p-5 rounded-2xl border relative overflow-hidden transition-all ${theme === 'dark' ? 'bg-gradient-to-tr from-indigo-950/50 via-slate-900 to-slate-950/40 border-slate-800' : 'bg-gradient-to-tr from-indigo-50/50 via-white to-slate-100 border-slate-200'}`}>
        <div className="absolute top-0 right-0 py-1 px-2.5 bg-indigo-500/10 text-[9px] font-sans font-medium text-indigo-400 uppercase tracking-widest rounded-bl-xl flex items-center space-x-1 border-l border-b border-indigo-500/10">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>Gemini AI Quote</span>
        </div>

        <div className="flex items-start space-x-3.5 pr-20">
          <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <p className="font-sans text-xs sm:text-sm font-medium italic opacity-90 leading-relaxed">
              "{aiQuote}"
            </p>
            <div className="mt-2 flex items-center space-x-3">
              <button
                onClick={fetchAiQuote}
                disabled={quoteLoading}
                className="text-[10px] font-sans font-medium text-indigo-400 hover:text-indigo-300 flex items-center space-x-1 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${quoteLoading ? 'animate-spin' : ''}`} />
                <span>{quoteLoading ? 'Syncing...' : 'Fetch New Inspiration'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Dashboard stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-1`}>
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Productivity Score</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-mono font-bold">{overallProductivityScore}%</div>
          <div className="text-[10px] opacity-60">Based on task completion</div>
        </div>

        <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-1`}>
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Water Streak</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-2xl font-mono font-bold">{waterHabit?.streak || 0} days</div>
          <div className="text-[10px] opacity-60">Drinking {waterHabit?.current || 0} ml today</div>
        </div>

        <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-1`}>
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Deep Focus Time</span>
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-mono font-bold">1.5 hrs</div>
          <div className="text-[10px] opacity-60">Target focus: 2.5 hrs limit</div>
        </div>

        <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-1`}>
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Completions</span>
            <CheckSquare className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-mono font-bold">{completedTodayTasks.length}/{tasks.length}</div>
          <div className="text-[10px] opacity-60">Remaining tasks: {activeTasks.length}</div>
        </div>

      </div>

      {/* Main Two-column workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column - Tasks & Hydration widget */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Hydration Widget */}
          <div className={`p-5 rounded-2xl border relative overflow-hidden ${theme === 'dark' ? 'bg-gradient-to-br from-slate-900 to-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
            {celebrateWater && (
              <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-sm flex flex-col items-center justify-center text-center z-10 animate-fade-in p-4">
                <span className="text-2xl">🎉</span>
                <span className="text-xs font-bold text-blue-400">Target Hydration Reached! Splash On.</span>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-sans font-bold text-sm flex items-center space-x-1.5">
                  <Droplet className="w-4 h-4 text-blue-400" />
                  <span>Hydration Control Center</span>
                </h3>
                <p className="text-[11px] opacity-60">Water fuels ATP creation and active brain focus structures.</p>
              </div>
              <span className="text-xs font-mono font-bold text-blue-400">{waterHabit?.current || 0} / {waterHabit?.target || 2500} ml</span>
            </div>

            <div className="mt-4 space-y-3">
              {/* Process Bar */}
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-600 to-cyan-400 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${hydrationPercentage}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="text-[10px] opacity-60">
                  Daily target progress: <span className="font-bold text-blue-400">{hydrationPercentage}%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    id="add-water-btn"
                    onClick={handleQuickWaterAdd}
                    className="px-3.5 py-1.5 rounded-lg text-[10px] font-sans font-bold bg-blue-600 text-white hover:bg-blue-500 transition-colors flex items-center space-x-1"
                  >
                    <span>+250ml cup</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Today Tasks Backlog */}
          <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-sans font-bold text-sm">Prioritized Tasks Today</h3>
                <p className="text-[11px] opacity-60">Tick off below to build consistent levels.</p>
              </div>
              <button 
                onClick={() => onNavigateTo('planner')}
                className="text-[11px] font-sans text-indigo-400 hover:underline flex items-center"
              >
                <span>Edit Board</span>
                <ArrowRight className="w-3 h-3 ml-1" />
              </button>
            </div>

            <div className="space-y-2">
              {activeTasks.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-slate-800 rounded-xl space-y-1">
                  <span className="text-lg">🌴</span>
                  <p className="text-[11px] opacity-60">All tasks completed! High productivity achieved.</p>
                </div>
              ) : (
                activeTasks.slice(0, 4).map(task => (
                  <div 
                    key={task.id} 
                    className={`p-3 rounded-xl border flex items-start justify-between space-x-3 transition-colors ${theme === 'dark' ? 'bg-slate-950 border-slate-800/80 hover:bg-slate-900' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}
                  >
                    <div className="flex items-start space-x-2.5">
                      <button
                        id={`toggle-task-${task.id}`}
                        onClick={() => onToggleTask(task.id)}
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center transition-colors cursor-pointer ${task.status === 'Done' ? 'bg-indigo-600 border-indigo-500' : 'border-slate-600 hover:border-indigo-400'}`}
                      >
                        {task.status === 'Done' && <Check className="w-3 h-3 text-white" />}
                      </button>
                      <div>
                        <div className="text-xs font-sans font-semibold leading-normal">{task.title}</div>
                        <p className="text-[10px] opacity-60 line-clamp-1">{task.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5 flex-shrink-0">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${task.priority === 'High' ? 'bg-rose-500/10 text-rose-300' : task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-300' : 'bg-cyan-500/10 text-cyan-300'}`}>
                        {task.priority}
                      </span>
                      <span className="text-[9px] font-mono opacity-50 block">{task.focusTimeMinutes}m</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {completedTodayTasks.length > 0 && (
              <div className="space-y-1.5 pt-2 border-t border-slate-800/40">
                <span className="text-[10px] font-mono opacity-50 block uppercase tracking-wider">Completed logs</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {completedTodayTasks.slice(0, 3).map(task => (
                    <div key={task.id} className="flex items-center space-x-1.5 text-xs opacity-50 line-through">
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="truncate">{task.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right column - Routine timeline summary & Study advisor */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Smart Recommendation times */}
          <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} space-y-3`}>
            <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-400">
              <Lightbulb className="w-4 h-4" />
              <span>Best Study Period Suggestion</span>
            </div>
            <p className="text-[11px] opacity-80 leading-relaxed">
              Based on sleep structure (<span className="font-semibold text-purple-400">{profile.preferences.wakeUpTime} wakeup</span>), your peak cerebral alertness blocks exist between <span className="font-bold text-indigo-400">08:30 - 10:30 AM</span>. 
            </p>
            <div className={`p-2 rounded-lg text-[10px] font-sans ${theme === 'dark' ? 'bg-slate-950 text-slate-300' : 'bg-slate-50 text-slate-600'}`}>
              💡 Tip: Dedicate this slot exclusively to Chapters revisions or algorithm writing. Avoid checking updates!
            </div>
          </div>

          {/* Routine Timeline Snap */}
          <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-sans font-bold text-sm">Routine Snap</h3>
                <p className="text-[11px] opacity-60">High-focus timeline tracker today.</p>
              </div>
              <button
                onClick={() => onNavigateTo('planner')}
                className="text-[11px] font-sans text-indigo-400 hover:underline"
              >
                Manage Page
              </button>
            </div>

            <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1">
              {routine.slice(2, 9).map((item, index) => (
                <div key={item.id} className="relative flex items-start space-x-3 text-xs">
                  {/* Visual timeline connector */}
                  {index < 6 && (
                    <div className="absolute top-5 left-2 -ml-[1px] w-[2px] h-9 bg-slate-800" />
                  )}
                  
                  <div className="w-4 h-4 rounded-full border border-indigo-500/20 bg-indigo-500/15 flex items-center justify-center text-[8px] text-indigo-300 font-mono z-10 flex-shrink-0">
                    {index + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between space-x-2">
                      <span className="font-bold truncate">{item.title}</span>
                      <span className="font-mono text-[10px] opacity-55 flex-shrink-0">{item.time}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] opacity-60">
                      <span>{item.duration} mins allocation</span>
                      <span className="text-[9px] px-1 py-0.2 rounded bg-slate-800 text-slate-300">{item.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
