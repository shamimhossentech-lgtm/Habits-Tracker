/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Mail, Lock, CheckCircle, Smartphone, Globe, ShieldCheck, HelpCircle } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (userName: string, isPremium: boolean) => void;
  theme: 'dark' | 'light';
}

export default function LoginView({ onLoginSuccess, theme }: LoginViewProps) {
  const [email, setEmail] = useState('shamimhossen.tech@gmail.com');
  const [password, setPassword] = useState('••••••••••••');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please specify a valid email address.');
      return;
    }
    setIsLoading(true);
    setErrorMsg('');
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(email.split('@')[0], false);
    }, 850);
  };

  const handleSimulatedGoogleLogin = () => {
    setIsLoading(true);
    setErrorMsg('');
    setTimeout(() => {
      setIsLoading(false);
      // Let's pass the real user name based on additional metadata shamimhossen.tech@gmail.com
      onLoginSuccess('Shamim Hossen', false);
    }, 700);
  };

  const handleInstantDemoLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess('Shamim Hossen (Premium Pro)', true);
    }, 450);
  };

  return (
    <div className={`min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors duration-200 ${theme === 'dark' ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="mx-auto w-12 h-12 bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/15">
          <Calendar className="w-6 h-6 text-white" />
        </div>
        <h2 className="mt-4 text-center font-sans font-extrabold tracking-tight text-3xl">
          Enter Your Workspace
        </h2>
        <p className="mt-1.5 text-center text-xs opacity-70 font-sans">
          Lock into your daily habits, study logs, and routines optimized by Google Gemini.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className={`py-8 px-4 sm:rounded-2xl sm:px-10 border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-xl`}>
          
          <form className="space-y-4" onSubmit={handleManualSubmit}>
            <div>
              <label className="block text-xs font-medium font-sans opacity-75">
                Email Address
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  id="email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`block w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'}`}
                  placeholder="name@gmail.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium font-sans opacity-75">
                Password
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  id="password-input"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`block w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'}`}
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded text-[11px] font-sans font-medium bg-red-500/10 border border-red-500/20 text-red-400">
                {errorMsg}
              </div>
            )}

            <div className="flex items-center justify-between text-[11px]">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  defaultChecked
                  className="h-3.5 w-3.5 text-indigo-600 focus:ring-indigo-500 rounded border-slate-300"
                />
                <label htmlFor="remember-me" className="ml-1.5 opacity-70">
                  Remember my session
                </label>
              </div>
              <button type="button" className="text-indigo-400 hover:underline">Forgot password?</button>
            </div>

            <button
              id="submit-login-btn"
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full py-2.5 rounded-xl text-xs font-sans font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-600/10 disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? 'Accessing Session...' : 'Authenticate Account'}
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800/40" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className={`px-2 ${theme === 'dark' ? 'bg-[#18233c]' : 'bg-white'} text-xs opacity-60`}>Or quick access</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                id="google-login-btn"
                type="button"
                onClick={handleSimulatedGoogleLogin}
                className={`w-full py-2.5 px-3 rounded-xl border text-[11px] font-medium transition-all flex items-center justify-center space-x-1.5 ${theme === 'dark' ? 'border-slate-800 hover:bg-slate-800 text-slate-300 bg-slate-950/40' : 'border-slate-300 hover:bg-slate-100 text-slate-700 bg-slate-50'}`}
              >
                {/* Simulated colorful Google circle icon */}
                <div className="w-3.5 h-3.5 rounded-full bg-red-400 flex items-center justify-center text-[8px] font-bold text-white">G</div>
                <span>Google Sign-In</span>
              </button>

              <button
                id="instant-demo-login-btn"
                type="button"
                onClick={handleInstantDemoLogin}
                className="w-full py-2.5 px-3 rounded-xl text-[11px] font-bold text-white bg-gradient-to-tr from-purple-600 to-indigo-600 hover:opacity-90 transition-all flex items-center justify-center space-x-1.5"
              >
                <span>🚀 Instant Premium</span>
              </button>
            </div>
          </div>

        </div>

        <div className="mt-6 text-center text-xs opacity-60 font-sans space-y-1">
          <p>Mock users persist logs locally inside indexed db/localStorage.</p>
          <p className="flex items-center justify-center"><ShieldCheck className="w-4 h-4 mr-1 text-emerald-400" /> Built with SSL & full-stack environment privacy.</p>
        </div>
      </div>

    </div>
  );
}
