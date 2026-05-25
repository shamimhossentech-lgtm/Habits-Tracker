/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, CheckCircle, Flame, Rocket, Star, Shield, ArrowRight, Sparkles, MessageSquare, PieChart, Volume2, Moon, Sun, HelpCircle } from 'lucide-react';

interface LandingViewProps {
  onStartApp: () => void;
  theme: 'dark' | 'light';
}

export default function LandingView({ onStartApp, theme }: LandingViewProps) {
  const [activeTab, setActiveTab] = useState<'planner' | 'tracker' | 'focus'>('planner');

  const faqs = [
    { q: "How does the AI optimize my routine?", a: "Our AI engine analyzes your target bedtime, work or study hours, gym preferences, prayer markers, and hydration goals to construct a daily plan that schedules deep-focus blocks during your natural concentration peaks." },
    { q: "Can I use this completely offline?", a: "Yes! AI Daily Planner is fully offline-first. Your active tasks, habits, and focus logs persist securely in client storage and sync to the cloud automatically once you connect." },
    { q: "How do Pomodoro sound effects work?", a: "Our Focus Timer features synthesized serene bell audio and ambient deep work tracks (like brown noise or cosmic rain) that render natively in any web browser." },
    { q: "Is there a premium subscription plan?", a: "We offer a freemium model. Core task scheduling and standard trackers are free. Premium unlocks unlimited AI generations, custom templates, and heavy statistical charts." }
  ];

  return (
    <div id="landing-page" className={`min-h-screen transition-colors duration-200 ${theme === 'dark' ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b ${theme === 'dark' ? 'bg-[#0f172a]/80 border-slate-800' : 'bg-slate-100/80 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/10">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-sans font-bold tracking-tight text-lg text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
                Atlas Plan
              </span>
              <span className="text-[10px] block opacity-60 tracking-wider">ROUTINE AI v1.2</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              id="get-started-nav-btn"
              onClick={onStartApp}
              className="px-4 py-2 font-sans font-medium text-xs rounded-lg text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all duration-150 flex items-center space-x-1.5 shadow-md shadow-indigo-600/10"
            >
              <span>Launch Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 blur-3xl" />
          <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-xs text-indigo-400 font-sans font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Modernize Daily Workflow with AI Co-Pilot</span>
          </div>

          <h1 className="font-sans font-extrabold tracking-tight text-4xl sm:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-slate-100 to-cyan-200 leading-tight">
            Plan Your Life Smarter with AI
          </h1>

          <p className="font-sans text-base sm:text-lg max-w-2xl mx-auto opacity-80 font-normal leading-relaxed">
            AI-powered daily planning, focus management, and habit tracking in one powerful productivity platform. Built beautiful like Notion, smart like Todoist, and structured like Google Calendar.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              id="hero-get-started-btn"
              onClick={onStartApp}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-sans font-medium text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:opacity-95 transition-all duration-150 flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/20 group cursor-pointer"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              id="hero-demo-btn"
              onClick={onStartApp}
              className={`w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-sans font-medium border transition-all duration-150 ${theme === 'dark' ? 'border-slate-800 bg-slate-900/50 hover:bg-slate-900 hover:text-white' : 'border-slate-300 bg-white hover:bg-slate-100'}`}
            >
              Explore Interactive Demo
            </button>
          </div>

          {/* Trust points */}
          <div className="pt-8 flex justify-center items-center gap-6 text-xs opacity-60">
            <span className="flex items-center"><CheckCircle className="w-4 h-4 mr-1 text-emerald-400" /> Fully Mobile Responsive</span>
            <span className="flex items-center"><CheckCircle className="w-4 h-4 mr-1 text-emerald-400" /> Offline Local Sync</span>
            <span className="flex items-center"><CheckCircle className="w-4 h-4 mr-1 text-emerald-400" /> Protected AI API Keys</span>
          </div>
        </div>
      </section>

      {/* Interactive Feature Showcase Carousel */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className={`p-6 sm:p-8 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} shadow-2xl`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4 space-y-6">
              <h3 className="font-sans font-bold text-2xl tracking-tight">Interactive Sneak Peak</h3>
              <p className="text-sm opacity-80">Toggle tabs to see how our micro-modules integrate directly to form a single cohesive self-correcting life systems loop.</p>
              
              <div className="flex flex-col space-y-2">
                {[
                  { id: 'planner', title: 'AI Daily Routine Generator', icon: Sparkles },
                  { id: 'tracker', title: 'Habit Consistency Trackers', icon: Flame },
                  { id: 'focus', title: 'Deep Focus Pomodoro Engine', icon: Volume2 },
                ].map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-left text-xs font-medium transition-all duration-150 ${activeTab === tab.id ? 'bg-indigo-600 text-white' : theme === 'dark' ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'}`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span>{tab.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8">
              {activeTab === 'planner' && (
                <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-300'} font-mono text-xs space-y-4`}>
                  <div className="flex items-center justify-between border-b pb-2 opacity-70">
                    <span>GENERATE_ROUTINE_PARAMS</span>
                    <span className="text-emerald-400">ACTIVE</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 opacity-90 text-[11px]">
                    <div>Wakeup: <span className="text-cyan-400">06:00 AM</span></div>
                    <div>Bedtime: <span className="text-purple-400">10:00 PM</span></div>
                    <div>Work Hours: <span className="text-indigo-400">09:00 - 17:00</span></div>
                    <div>Focus Priority: <span className="text-yellow-400">Elasticity Revision</span></div>
                  </div>
                  <hr className="opacity-20" />
                  <div className="space-y-2">
                    <div className="p-2.5 rounded bg-indigo-500/10 border border-indigo-500/20 flex justify-between items-center text-[11px]">
                      <div>⏰ 08:30</div>
                      <div className="font-bold">Deep Study Focus (MicroeconomicsChapter 4)</div>
                      <div className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-sans">Study</div>
                    </div>
                    <div className="p-2.5 rounded bg-[#0f172a] border border-slate-800 flex justify-between items-center text-[11px]">
                      <div>⏰ 10:30</div>
                      <div className="font-medium opacity-80">Light Hydration Stretch Break</div>
                      <div className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-sans">Break</div>
                    </div>
                    <div className="p-2.5 rounded bg-cyan-500/10 border border-cyan-500/20 flex justify-between items-center text-[11px]">
                      <div>⏰ 12:45</div>
                      <div className="font-bold text-cyan-300">Meditation & Reset Prayer</div>
                      <div className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-sans">Prayer</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'tracker' && (
                <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-300'} space-y-4`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-sans font-bold opacity-70">Active Streaks</span>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 font-bold border border-rose-500/20">🔥 Streak Hot</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-2`}>
                      <div className="flex justify-between text-xs font-sans">
                        <span className="font-bold">💧 Water Hydration</span>
                        <span className="text-cyan-400 font-mono text-[11px]">1,250 / 2,500 ml</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full" style={{ width: '50%' }} />
                      </div>
                      <span className="text-[10px] opacity-60 block">Daily Streak: 8 days</span>
                    </div>

                    <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-2`}>
                      <div className="flex justify-between text-xs font-sans">
                        <span className="font-bold">🙏 Morning Calm Prayer</span>
                        <span className="text-emerald-400 font-mono text-[11px]">1 / 1 Completed</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-2 rounded-full" style={{ width: '100%' }} />
                      </div>
                      <span className="text-[10px] opacity-60 block">Daily Streak: 15 days</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'focus' && (
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-300'} flex flex-col items-center justify-center space-y-3 text-center`}>
                  <span className="text-2xl font-mono tracking-widest text-indigo-400 font-bold">24:59</span>
                  <p className="font-sans text-[11px] opacity-60 uppercase tracking-widest">Active Focus Hour — High Intensity Coding</p>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                    <span className="text-[10px] text-indigo-300 font-mono">Ambient Audio Track: Brown Noise Lofi Loop</span>
                  </div>
                  <div className="pt-2 flex items-center space-x-1 justify-center">
                    {[1, 2, 3, 4].map(dot => (
                      <div key={dot} className={`w-1.5 h-1.5 rounded-full ${dot <= 2 ? 'bg-indigo-500' : 'bg-slate-700'}`} />
                    ))}
                    <span className="text-[10px] opacity-50 ml-1">Cycle 2 of 4</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="py-16 px-4 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-sans font-bold text-3xl tracking-tight">Structured Modules for Balanced Days</h2>
          <p className="font-sans text-sm opacity-70 max-w-xl mx-auto">No clutter. No gimmick metrics. Every feature is precision-engineered to return positive cognitive feedback.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} space-y-3 hover:translate-y-[-4px] transition-transform duration-150`}>
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base">AI Routine Auto-balancing</h4>
            <p className="text-xs opacity-75 leading-relaxed">Let Gemini organize high-focus work bursts, physical gym timings, prayer markers, and hydration goals automatically based on your natural diurnal rhythm.</p>
          </div>

          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} space-y-3 hover:translate-y-[-4px] transition-transform duration-150`}>
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Calendar className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base">Revision Planning Countdown</h4>
            <p className="text-xs opacity-75 leading-relaxed">Map specific final exam targets. Focus prioritized cards suggest deep retrieval exercises while keeping exact countdown markers so you stay fully on track.</p>
          </div>

          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} space-y-3 hover:translate-y-[-4px] transition-transform duration-150`}>
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Rocket className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base">Deep Focus Audio bell</h4>
            <p className="text-xs opacity-75 leading-relaxed">Lock into deep coding or studies using browser synthesized sound effects and timers. Features beautiful full-screen visual modal views to strip ambient phone distractions.</p>
          </div>
        </div>
      </section>

      {/* Pricing Showcase section */}
      <section className="py-16 px-4 bg-slate-900/10 border-y border-slate-800/40">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <h2 className="font-sans font-bold text-3xl tracking-tight">Simple Predictable Pricing</h2>
            <p className="font-sans text-sm opacity-70">Focus on compounding habits, not premium monthly overheads.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto items-stretch">
            
            <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col justify-between ${theme === 'dark' ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="space-y-4">
                <span className="text-[10px] font-mono opacity-60 uppercase font-bold tracking-widest block">Standard Layer</span>
                <h4 className="text-2xl font-bold font-sans">Core Free Tier</h4>
                <p className="text-xs opacity-70">Perfect standard interface for planning, custom Pomodoro cycles, and offline habit tracking.</p>
                <div className="text-3xl font-mono font-bold">$0 <span className="text-xs font-sans font-normal opacity-60">forever</span></div>
                
                <hr className="opacity-20" />
                <ul className="text-xs space-y-2 opacity-95">
                  <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Unlimited manual tasks creation</li>
                  <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> standard Pomodoro focus audio bells</li>
                  <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Offline localStorage backup</li>
                  <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 mr-2 text-emerald-400 flex-shrink-0" /> Simple motivational summary indices</li>
                </ul>
              </div>

              <button
                id="select-free-tier-btn"
                onClick={onStartApp}
                className={`mt-8 w-full py-2.5 rounded-xl text-xs font-sans font-semibold border ${theme === 'dark' ? 'border-slate-800 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'} transition-all`}
              >
                Access Free Workspace
              </button>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl border border-indigo-500 bg-[#0f172a] text-white flex flex-col justify-between shadow-lg shadow-indigo-500/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 py-1.5 px-3 bg-indigo-500 text-[9px] font-sans font-bold uppercase tracking-widest rounded-bl-lg">RECOMMENDED</div>
              
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold tracking-widest block">Ultimate Layer</span>
                <h4 className="text-2xl font-bold font-sans text-indigo-100">AI Premium Tier</h4>
                <p className="text-xs text-indigo-200/80">Equipped with supreme Gemini direct calendar scheduling, smart retrieval advisors, and unlimited chat cycles.</p>
                <div className="text-3xl font-mono font-bold text-white">$4.99 <span className="text-xs font-sans font-normal opacity-60">monthly basis</span></div>
                
                <hr className="opacity-20" />
                <ul className="text-xs space-y-2 text-indigo-100/90">
                  <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 mr-2 text-indigo-400 flex-shrink-0" /> Unlimited AI optimized recommendations</li>
                  <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 mr-2 text-indigo-400 flex-shrink-0" /> Unlimited revision calendars generated</li>
                  <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 mr-2 text-indigo-400 flex-shrink-0" /> Dynamic Atlas AI Planner Coach chat access</li>
                  <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 mr-2 text-indigo-400 flex-shrink-0" /> Advanced weekly statistical trend overlays</li>
                </ul>
              </div>

              <button
                id="select-premium-tier-btn"
                onClick={onStartApp}
                className="mt-8 w-full py-2.5 rounded-xl text-xs font-sans font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:opacity-90 transform active:scale-95 transition-all shadow-md shadow-indigo-500/20 cursor-pointer"
              >
                Claim Premium Access
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FAQs Sections */}
      <section className="py-16 px-4 max-w-4xl mx-auto space-y-8">
        <h3 className="font-sans font-bold text-2xl tracking-tight text-center">Frequently Answered Queries</h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className={`p-5 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-2`}>
              <div className="flex items-center space-x-2 text-sm font-bold font-sans">
                <HelpCircle className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span>{faq.q}</span>
              </div>
              <p className="text-xs opacity-75 pl-6 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <footer className={`border-t py-12 px-4 ${theme === 'dark' ? 'bg-slate-950 border-slate-900' : 'bg-slate-100 border-slate-200'}`}>
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs opacity-60 font-mono">Designed dynamically for premium full-stack responsive executions.</p>
          <div className="flex justify-center space-x-6 text-xs opacity-70">
            <a href="#landing-page" className="hover:underline">Home</a>
            <button onClick={onStartApp} className="hover:underline">Dashboard</button>
            <button onClick={onStartApp} className="hover:underline">Pricing</button>
            <button onClick={onStartApp} className="hover:underline text-indigo-400">Launch Workspace</button>
          </div>
          <p className="text-[10px] opacity-40 pt-4">© 2026 AI Daily Planner & Systems Sync Corp. Licensed under Apache-2.0.</p>
        </div>
      </footer>

    </div>
  );
}
