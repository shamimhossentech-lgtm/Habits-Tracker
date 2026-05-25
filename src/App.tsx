/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Calendar, CheckSquare, Flame, Clock, PieChart, MessageSquare, 
  CreditCard, Settings, LogOut, Sun, Moon, Sparkles, Menu, X, ChevronRight, UserCheck
} from 'lucide-react';

import { Task, Habit, RoutineItem, UserProfile } from './types';
import { INITIAL_TASKS, INITIAL_HABITS, INITIAL_ROUTINE, DEFAULT_PROFILE } from './data';

import LandingView from './components/LandingView';
import LoginView from './components/LoginView';
import DashboardView from './components/DashboardView';
import PlannerView from './components/PlannerView';
import HabitView from './components/HabitView';
import FocusTimerView from './components/FocusTimerView';
import AnalyticsView from './components/AnalyticsView';
import AIChatView from './components/AIChatView';
import SettingsView from './components/SettingsView';
import PricingView from './components/PricingView';

export default function App() {
  // Session Access States
  const [isStarted, setIsStarted] = useState(false); // Whether user bypasses landing page
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('atlas_logged_in') === 'true';
  });
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Core Data States
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('atlas_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('atlas_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('atlas_habits');
    return saved ? JSON.parse(saved) : INITIAL_HABITS;
  });

  const [routine, setRoutine] = useState<RoutineItem[]>(() => {
    const saved = localStorage.getItem('atlas_routine');
    return saved ? JSON.parse(saved) : INITIAL_ROUTINE;
  });

  // Theme Synchronizations
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('atlas_theme');
    return (saved as 'dark' | 'light') || 'dark';
  });

  // LocalStorage syncing effects
  useEffect(() => {
    localStorage.setItem('atlas_logged_in', String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('atlas_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('atlas_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('atlas_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('atlas_routine', JSON.stringify(routine));
  }, [routine]);

  useEffect(() => {
    localStorage.setItem('atlas_theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleLoginSuccess = (userName: string, isPremium: boolean) => {
    setProfile(prev => ({
      ...prev,
      name: userName,
      isPremium: isPremium
    }));
    setIsLoggedIn(true);
    setActivePage('dashboard');
  };

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // State handlers passed to modules
  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const nextStatus = task.status === 'Done' ? 'Todo' : 'Done';
        return {
          ...task,
          status: nextStatus,
          completedAt: nextStatus === 'Done' ? new Date().toISOString() : undefined
        };
      }
      return task;
    }));
  };

  const handleUpdateHabit = (habitId: string, newValue: number) => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        return { ...h, current: newValue };
      }
      return h;
    }));
  };

  const handleIncrementStreak = (habitId: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        return { ...h, streak: h.streak + 1, current: h.target };
      }
      return h;
    }));
  };

  const handleAddTask = (newTask: Omit<Task, 'id'>) => {
    const task: Task = {
      ...newTask,
      id: `t-${Date.now()}`
    };
    setTasks(prev => [task, ...prev]);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const handleUpdateRoutine = (newRoutine: RoutineItem[]) => {
    setRoutine(newRoutine);
  };

  const handleUpdateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({
      ...prev,
      ...updates
    }));
  };

  const handleLogOut = () => {
    setIsLoggedIn(false);
    setIsStarted(false);
    localStorage.removeItem('atlas_logged_in');
  };

  // Nav categories structure
  const navItems = [
    { id: 'dashboard', label: 'Overview Hub', icon: CheckSquare },
    { id: 'planner', label: 'AI Planner', icon: Calendar },
    { id: 'habits', label: 'Habit Manager', icon: Flame },
    { id: 'focus', label: 'Focus Timer', icon: Clock },
    { id: 'analytics', label: 'Deep Analytics', icon: PieChart },
    { id: 'coach', label: 'Atlas Co-pilot Chat', icon: MessageSquare },
    { id: 'pricing', label: 'AI Premium Pro', icon: CreditCard },
    { id: 'settings', label: 'Workspace Prefs', icon: Settings },
  ];

  // Routing conditions
  if (!isStarted && !isLoggedIn) {
    return <LandingView theme={theme} onStartApp={() => setIsStarted(true)} />;
  }

  if (isStarted && !isLoggedIn) {
    return (
      <LoginView 
        theme={theme} 
        onLoginSuccess={handleLoginSuccess} 
      />
    );
  }

  return (
    <div className={`min-h-screen font-sans flex transition-colors duration-200 ${theme === 'dark' ? 'bg-[#0b0f19] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Sidebar - Desktop Layout */}
      <aside className={`hidden lg:flex flex-col w-64 border-r flex-shrink-0 relative z-30 ${theme === 'dark' ? 'bg-[#0f172a] border-slate-800' : 'bg-[#f8fafc] border-slate-200'}`}>
        {/* Core title headers */}
        <div className="h-16 flex items-center px-6 border-b dark:border-slate-800 space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-sm tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 block">
              Atlas Desk
            </span>
            <span className="text-[9px] block opacity-50 tracking-wider">ROUTINE ENGINES</span>
          </div>
        </div>

        {/* User Mini Credentials card inside sidebar */}
        <div className="p-4 border-b dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 truncate">
            <img 
              src={profile.avatar} 
              alt="Avatar avatar" 
              className="w-8 h-8 rounded-lg object-cover"
            />
            <div className="truncate text-left">
              <span className="text-xs font-bold block truncate">{profile.name}</span>
              <span className="text-[10px] opacity-60 block">Level {profile.level} Architect</span>
            </div>
          </div>
        </div>

        {/* Nav Links mapping */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activePage === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => {
                  setActivePage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${isSelected ? 'bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md shadow-indigo-600/10' : theme === 'dark' ? 'text-slate-300 hover:bg-slate-800/80 hover:text-white' : 'text-slate-700 hover:bg-slate-200/50 hover:text-slate-900'} cursor-pointer`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'opacity-70 text-indigo-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer sign-out box */}
        <div className="p-4 border-t dark:border-slate-800">
          <button
            id="sidebar-sign-out-btn"
            onClick={handleLogOut}
            className={`w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-lg text-xs font-bold ${theme === 'dark' ? 'hover:bg-slate-800 text-slate-400 hover:text-red-400' : 'hover:bg-slate-200 text-slate-700 hover:text-red-650'}`}
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Workspace</span>
          </button>
        </div>
      </aside>

      {/* Main Content Areas Container */}
      <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
        
        {/* Core navbar - mobile and universal header parameters */}
        <header className={`h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b ${theme === 'dark' ? 'bg-[#0f172a]/80 border-slate-800' : 'bg-white border-slate-200'} sticky top-0 z-20 backdrop-blur-md`}>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 px-2 rounded-lg border border-slate-500/10 hover:bg-slate-800/20 lg:hidden"
            >
              <Menu className="w-5 h-5 text-indigo-400" />
            </button>
            <span className="text-xs font-sans font-bold uppercase tracking-widest opacity-80 lg:block hidden">
              {activePage.replace('-', ' ')} PANEL
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Direct Theme Toggle button */}
            <button
              id="header-theme-toggle-btn"
              onClick={handleToggleTheme}
              className={`p-2 rounded-xl border transition-colors ${theme === 'dark' ? 'border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-amber-400' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-purple-650'} cursor-pointer`}
              title="Toggle Day/Dark mode parameters"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Quick avatar click navigatesSettings */}
            <button
              onClick={() => setActivePage('settings')}
              className="flex items-center space-x-2"
            >
              <img 
                src={profile.avatar} 
                alt="Avatar" 
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-indigo-500/10 cursor-pointer"
              />
            </button>
          </div>
        </header>

        {/* Unified workspace canvas block */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {activePage === 'dashboard' && (
            <DashboardView
              profile={profile}
              tasks={tasks}
              habits={habits}
              routine={routine}
              onToggleTask={handleToggleTask}
              onUpdateHabit={handleUpdateHabit}
              onNavigateTo={(page) => setActivePage(page)}
              theme={theme}
            />
          )}

          {activePage === 'planner' && (
            <PlannerView
              profile={profile}
              tasks={tasks}
              routine={routine}
              onUpdateRoutine={handleUpdateRoutine}
              onAddTask={handleAddTask}
              onDeleteTask={handleDeleteTask}
              theme={theme}
            />
          )}

          {activePage === 'habits' && (
            <HabitView
              profile={profile}
              habits={habits}
              onUpdateHabit={handleUpdateHabit}
              onIncrementStreak={handleIncrementStreak}
              theme={theme}
            />
          )}

          {activePage === 'focus' && (
            <FocusTimerView
              theme={theme}
            />
          )}

          {activePage === 'analytics' && (
            <AnalyticsView
              tasks={tasks}
              habits={habits}
              theme={theme}
            />
          )}

          {activePage === 'coach' && (
            <AIChatView
              theme={theme}
            />
          )}

          {activePage === 'pricing' && (
            <PricingView
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              theme={theme}
            />
          )}

          {activePage === 'settings' && (
            <SettingsView
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              theme={theme}
              onToggleTheme={handleToggleTheme}
            />
          )}
        </main>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#000000]/80 z-40 ease-out transition-opacity flex lg:hidden">
          <div className={`p-6 w-3/4 max-w-xs flex flex-col justify-between ${theme === 'dark' ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-50 text-slate-900'} z-50 overflow-y-auto`}>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-4 dark:border-slate-800">
                <span className="font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Atlas Desk</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 hover:bg-slate-800/10 border border-slate-500/10 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActivePage(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-semibold ${activePage === item.id ? 'bg-indigo-600 text-white font-bold shadow-md' : 'opacity-70'}`}
                    >
                      <Icon className="w-4 h-4 text-indigo-400" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t dark:border-slate-800 pt-4">
              <button
                onClick={handleLogOut}
                className="w-full flex items-center justify-center space-x-2 py-2 text-xs font-bold hover:text-red-400"
              >
                <LogOut className="w-4 h-4" />
                <span>Workspace Sign-out</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom Navigation sheet */}
      <div className={`lg:hidden fixed bottom-0 left-0 right-0 h-16 border-t flex items-center justify-around z-35 ${theme === 'dark' ? 'bg-[#0f172a]/95 border-slate-800' : 'bg-white border-slate-200'} backdrop-blur`}>
        {[
          { id: 'dashboard', icon: CheckSquare, label: 'Overview' },
          { id: 'planner', icon: Calendar, label: 'Planner' },
          { id: 'habits', icon: Flame, label: 'Habits' },
          { id: 'focus', icon: Clock, label: 'Focus' },
          { id: 'coach', icon: MessageSquare, label: 'Chat' },
        ].map((item) => {
          const Icon = item.icon;
          const isSelected = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex flex-col items-center justify-center space-y-1 flex-1 h-full py-1 ${isSelected ? 'text-indigo-400 font-bold' : 'opacity-60 text-slate-400'}`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-[9px] font-sans tracking-wide leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
