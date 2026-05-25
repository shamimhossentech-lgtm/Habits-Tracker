/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Maximize2, Minimize2, Sparkles, Coffee, AlertCircle, Smile } from 'lucide-react';
import { POMODORO_PRESETS } from '../data';

interface FocusTimerViewProps {
  theme: 'dark' | 'light';
}

export default function FocusTimerView({ theme }: FocusTimerViewProps) {
  const [activePreset, setActivePreset] = useState(POMODORO_PRESETS[0]);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const countdownInterval = useRef<any>(null);

  useEffect(() => {
    setMinutes(activePreset.duration);
    setSeconds(0);
    setIsRunning(false);
  }, [activePreset]);

  useEffect(() => {
    if (isRunning) {
      countdownInterval.current = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (seconds === 0 && minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else if (minutes === 0 && seconds === 0) {
          setIsRunning(false);
          handleTimerComplete();
        }
      }, 1000);
    } else {
      clearInterval(countdownInterval.current);
    }

    return () => clearInterval(countdownInterval.current);
  }, [isRunning, minutes, seconds]);

  const handleTimerComplete = () => {
    if (soundEnabled) {
      synthesizeZenAudioChime();
    }
    alert(`🎉 Timer Complete: "${activePreset.name}" finished! Time for a mindful transition.`);
  };

  // Web Audio native synth chimer
  const synthesizeZenAudioChime = () => {
    try {
      const AudioCtxClass = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      const ctx = new AudioCtxClass();
      
      // Node 1: Oscillator (C5 Major chord note)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.2);
      
      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    } catch {
      // Audio auto-play policies fallback
    }
  };

  const handleToggleTimer = () => {
    // If playing, start audio context once as standard user gesture restriction rule
    if (!isRunning && soundEnabled) {
      synthesizeZenAudioChime();
    }
    setIsRunning(!isRunning);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setMinutes(activePreset.duration);
    setSeconds(0);
  };

  const formatWithLeadingZero = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="border-b pb-4 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="font-sans font-bold text-2xl tracking-tight">Deep Focus Pomodoro Timer</h2>
          <p className="text-xs opacity-75">Strip surrounding cognitive visual clutter. Boost cerebral concentration with custom focus cycles.</p>
        </div>
        
        <button
          id="zen-mode-toggle-btn"
          onClick={() => setIsZenMode(true)}
          className="px-3.5 py-1.5 rounded-xl text-xs font-sans font-bold bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 flex items-center space-x-1.5 cursor-pointer"
        >
          <Maximize2 className="w-4 h-4" />
          <span>Zen Focus Screen</span>
        </button>
      </div>

      {/* Main Focus card assembly */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Timer assembly card */}
        <div className={`lg:col-span-7 p-8 rounded-3xl border flex flex-col items-center justify-center text-center space-y-6 ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} shadow-2xl`}>
          
          {/* Preset Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {POMODORO_PRESETS.map((preset) => (
              <button
                key={preset.name}
                onClick={() => setActivePreset(preset)}
                className={`px-3 py-1.5 rounded-xl text-xs font-sans font-medium transition-all ${activePreset.name === preset.name ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/10' : theme === 'dark' ? 'bg-slate-950/60 hover:bg-slate-850 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
              >
                {preset.name}
              </button>
            ))}
          </div>

          {/* Clock numbers display */}
          <div className="space-y-1">
            <span className="text-7xl sm:text-8xl font-mono tracking-widest font-extrabold text-indigo-400">
              {formatWithLeadingZero(minutes)}:{formatWithLeadingZero(seconds)}
            </span>
            <p className="text-xs font-sans opacity-60 font-bold uppercase tracking-widest">
              {activePreset.type === 'work' ? '🔥 Focus Duration Block' : '☕ Relaxing Mind Break'}
            </p>
          </div>

          {/* Control knobs buttons */}
          <div className="flex items-center space-x-4">
            <button
              id="timer-reset-btn"
              onClick={handleResetTimer}
              className={`p-3 rounded-2xl border transition-all hover:scale-105 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 hover:bg-slate-850 text-slate-300' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-800'} cursor-pointer`}
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              id="timer-play-btn"
              onClick={handleToggleTimer}
              className="p-5 rounded-3xl text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:opacity-95 transform active:scale-95 transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
            >
              {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white" />}
            </button>

            <button
              id="timer-sound-btn"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                synthesizeZenAudioChime();
              }}
              className={`p-3 rounded-2xl border transition-all ${soundEnabled ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400' : theme === 'dark' ? 'bg-slate-950 border-slate-800 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-400'} cursor-pointer`}
              title={soundEnabled ? 'Mute Alert chime' : 'Activate Alert chime'}
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center space-x-2 text-xs opacity-60">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Sound output runs natively. User interaction required once on build.</span>
          </div>
        </div>

        {/* Right instructions text col */}
        <div className="lg:col-span-5 space-y-6">
          <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} space-y-3.5`}>
            <h4 className="font-sans font-bold text-sm tracking-tight">Frictionless Pomodoro Techniques</h4>
            
            <ol className="text-xs space-y-3 pl-4 list-decimal opacity-85 leading-relaxed">
              <li>
                <span className="font-semibold text-indigo-400">Write down</span> your target study task onto the backlog workspace first.
              </li>
              <li>
                <span className="font-semibold text-indigo-400">Launch Zen Fullscreen</span> mode above to clear all physical monitors distractions.
              </li>
              <li>
                <span className="font-semibold text-indigo-300">Block notifications</span> and stay with the task until the browser chime rings.
              </li>
              <li>
                <span className="font-semibold text-emerald-400">Erase fatigue</span> with a 5-minute hydration walk outdoors, then repeat.
              </li>
            </ol>
          </div>

          <div className="p-4 border border-dashed border-slate-800 rounded-2xl text-[10px] opacity-60 leading-relaxed font-mono">
            * POMODORO STUDY SUGGESTIONS *<br />
            Deep brain performance clusters generally operate in 45-minute continuous segments. If standard 25 mins feels too short, select "Ultra Work (50m Focus)" to build heavier technical concentration streaks.
          </div>
        </div>

      </div>

      {/* ZEN Full Screen Modal Overlay */}
      {isZenMode && (
        <div className="fixed inset-0 bg-[#020617] text-slate-100 flex flex-col items-center justify-center space-y-12 p-6 z-50 animate-fade-in">
          
          <button
            id="close-zen-btn"
            onClick={() => setIsZenMode(false)}
            className="absolute top-6 right-6 p-2 rounded-xl border border-slate-800 hover:bg-slate-900 transition-colors"
          >
            <Minimize2 className="w-5 h-5" />
          </button>

          <div className="max-w-md text-center space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-bold">Zen Mode Unlocked</span>
            <h3 className="font-sans font-bold text-lg">Focus on the action. Stay deep.</h3>
          </div>

          {/* Epic Centered Timer */}
          <div className="space-y-1 text-center animate-pulse">
            <div className="text-8xl sm:text-9xl font-mono tracking-widest font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-indigo-400 via-purple-300 to-cyan-300">
              {formatWithLeadingZero(minutes)}:{formatWithLeadingZero(seconds)}
            </div>
            <p className="text-xs tracking-wider opacity-60 font-medium">
              {activePreset.name} — ACTIVE SESSION IN PROGRESS
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleToggleTimer}
              className="px-8 py-3 rounded-2xl font-bold font-sans text-xs text-slate-950 bg-white hover:bg-slate-200 transition-all cursor-pointer"
            >
              {isRunning ? 'Pause Work Interval' : 'Resume Focus Work'}
            </button>
            <button
              onClick={handleResetTimer}
              className="px-6 py-3 rounded-2xl font-bold font-sans text-xs border border-slate-800 hover:bg-slate-900 transition-all cursor-pointer"
            >
              Reset Session
            </button>
          </div>

          {/* Tiny breathing guide */}
          <div className="text-[10px] opacity-40 font-mono tracking-wider flex items-center space-x-1.5 uppercase animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span>Slow down breathing. Inhale for 4s, Exhale for 4s.</span>
          </div>

        </div>
      )}

    </div>
  );
}
