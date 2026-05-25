/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AreaChart, TrendingUp, Calendar, Zap, AlignLeft, RefreshCw, Layers, Award } from 'lucide-react';
import { Task, Habit } from '../types';

interface AnalyticsViewProps {
  tasks: Task[];
  habits: Habit[];
  theme: 'dark' | 'light';
}

export default function AnalyticsView({ tasks, habits, theme }: AnalyticsViewProps) {
  
  // Simulated analytics parameters
  const weeklyTrendData = [
    { day: 'Mon', completion: 90, focusMins: 120 },
    { day: 'Tue', completion: 75, focusMins: 90 },
    { day: 'Wed', completion: 100, focusMins: 150 },
    { day: 'Thu', completion: 85, focusMins: 110 },
    { day: 'Fri', completion: 95, focusMins: 130 },
    { day: 'Sat', completion: 60, focusMins: 45 },
    { day: 'Sun', completion: 80, focusMins: 60 },
  ];

  const categoryAllocations = [
    { category: 'Work', spent: 4.5, target: 5.0, color: 'bg-indigo-500' },
    { category: 'Study', spent: 3.2, target: 4.0, color: 'bg-cyan-400' },
    { category: 'Gym', spent: 1.2, target: 1.0, color: 'bg-orange-500' },
    { category: 'Personal', spent: 2.5, target: 2.0, color: 'bg-emerald-400' },
    { category: 'Prayer', spent: 0.8, target: 1.0, color: 'bg-pink-400' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="border-b pb-4 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="font-sans font-bold text-2xl tracking-tight">Productivity Analytics & Reports</h2>
          <p className="text-xs opacity-75">Review your habit consistency curves, task completion indices, and active deep study blocks.</p>
        </div>
      </div>

      {/* Grid: Bento Boxes stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Box 1: Core Performance Quotient */}
        <div className={`p-6 rounded-2xl border lg:col-span-4 flex flex-col justify-between ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} shadow-lg`}>
          <div className="space-y-2">
            <span className="text-[10px] font-mono opacity-50 block uppercase tracking-wider">Productivity Index</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-5xl font-mono font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-indigo-400 to-cyan-400">88.5</span>
              <span className="text-sm font-sans opacity-60">/ 100</span>
            </div>
            <h4 className="font-sans font-bold text-xs mt-1">Excellent Routine Consistency</h4>
            <p className="text-[11px] opacity-70 leading-relaxed">Your task checkoffs have grown 12.4% over last week. Hydration levels remain optimized at 92% of target goals.</p>
          </div>

          <div className="pt-4 border-t border-slate-800/40 mt-4 flex items-center justify-between text-[11px] opacity-60 font-mono">
            <span>Level Progress Score</span>
            <span className="text-indigo-400 font-bold">XP: 340 / 500 to Next Level</span>
          </div>
        </div>

        {/* Box 2: Time Category allocations histogram bar chart */}
        <div className={`p-6 rounded-2xl border lg:col-span-8 space-y-4 ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} shadow-lg`}>
          <div>
            <span className="text-[10px] font-mono opacity-50 block uppercase tracking-wider">Allocated Study & Routine Hours</span>
            <h4 className="font-sans font-bold text-sm">Time Spent vs Target Goal (Hours)</h4>
          </div>

          <div className="space-y-3.5">
            {categoryAllocations.map((item) => {
              const percentage = Math.min(100, Math.round((item.spent / item.target) * 100));
              return (
                <div key={item.category} className="space-y-1 text-xs">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-semibold font-sans">{item.category} Block</span>
                    <span className="font-mono opacity-60">{item.spent} hrs / {item.target} hrs target ({percentage}%)</span>
                  </div>

                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`${item.color} h-2 rounded-full transition-all`} 
                      style={{ width: `${percentage}%` }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Grid Column 2: Weekly consistency histograms */}
      <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} shadow-lg space-y-6`}>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono opacity-50 block uppercase tracking-wider">Weekly Performance Curve</span>
            <h4 className="font-sans font-bold text-sm">Routine Completions & Focus sessions (Last 7 Days)</h4>
          </div>
          <div className="flex items-center space-x-3 text-[11px] font-sans font-medium">
            <span className="flex items-center"><span className="w-2.5 h-2.5 bg-indigo-500 rounded mr-1" /> Completions</span>
            <span className="flex items-center"><span className="w-2.5 h-2.5 bg-cyan-400 rounded mr-1" /> Focus minutes</span>
          </div>
        </div>

        {/* CSS Chart Columns */}
        <div className="grid grid-cols-7 gap-3 sm:gap-6 pt-6 items-end min-h-[160px]">
          {weeklyTrendData.map((data, idx) => (
            <div key={idx} className="flex flex-col items-center space-y-3">
              {/* Double bar columns */}
              <div className="w-full flex items-end justify-center space-x-1.5 h-32 relative">
                
                {/* Completion Bar */}
                <div 
                  className="w-3.5 bg-indigo-600 rounded-t-md hover:opacity-80 transition-all cursor-pointer relative group"
                  style={{ height: `${data.completion}%` }}
                >
                  {/* Tooltip */}
                  <span className="hidden group-hover:block absolute top-[-25px] left-1/2 -translate-x-1/2 bg-slate-950 text-[9px] text-white p-1 rounded border border-slate-800 z-25 font-mono font-bold leading-none">
                    {data.completion}%
                  </span>
                </div>

                {/* Focus Minutes Bar */}
                <div 
                  className="w-3.5 bg-cyan-400 rounded-t-md hover:opacity-80 transition-all cursor-pointer relative group"
                  style={{ height: `${(data.focusMins / 150) * 100}%` }}
                >
                  <span className="hidden group-hover:block absolute top-[-25px] left-1/2 -translate-x-1/2 bg-slate-950 text-[9px] text-white p-1 rounded border border-slate-800 z-25 font-mono font-bold leading-none">
                    {data.focusMins}m
                  </span>
                </div>

              </div>

              <span className="text-xs font-mono opacity-60 block">{data.day}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-2 text-[11px] leading-relaxed opacity-60 pt-4 border-t border-slate-800/40">
          <Award className="w-4 h-4 text-emerald-400" />
          <span>Award unlocked: "Systems Master" (Hit 100% completions score on Wednesdays). Keep the streaks burning.</span>
        </div>
      </div>

    </div>
  );
}
