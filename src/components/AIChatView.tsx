/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, RefreshCw, MessageCircle, HelpCircle, ArrowRight, Zap, Coffee } from 'lucide-react';
import { Message } from '../types';

interface AIChatViewProps {
  theme: 'dark' | 'light';
}

export default function AIChatView({ theme }: AIChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: "Salutations! I am Atlas, your personal productivity architect. We organize lives together. Ask me to 'Optimize my day', 'Help me study chapters better', or explain the 'Pomodoro spaced method'!",
      timestamp: '10:23 AM',
      suggestions: [
        'How can I study better?',
        'Plan my morning routine',
        'Suggest a hydration habit',
        'How to maintain weight streaks?'
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      // Build message payload history
      const historyPayload = messages.map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload
        })
      });

      const data = await res.json();
      
      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        text: data.text || "Apologies, I encountered a temporary connection glitch. Ready to try once again!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: data.suggestions || [
          'Plan my general work hours',
          'Best ways to avoid study burnouts',
          'Explain spaced repetitions'
        ]
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errMsg: Message = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        text: "It looks like the Gemini backend is taking a quick breath. Configure your API key in the secrets panel to launch full capabilities!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: ['Plan standard morning slots', 'Gym timing suggestions']
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] min-h-[460px] animate-fade-in">
      
      {/* Upper header segment */}
      <div className="border-b pb-3 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="font-sans font-bold text-lg tracking-tight flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span>Atlas AI Coach co-pilot</span>
          </h2>
          <p className="text-[11px] opacity-70">Conversational productivity strategies powered on Gemini-3.5-flash.</p>
        </div>
      </div>

      {/* Main chats window boxes */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 scroll-smooth">
        {messages.map((message) => {
          const isUser = message.sender === 'user';
          return (
            <div key={message.id} className={`flex items-start space-x-3 ${isUser ? 'justify-end' : ''}`}>
              {!isUser && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold leading-none flex-shrink-0 shadow-md">
                  A
                </div>
              )}

              <div className="max-w-2xl space-y-1.5">
                <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border ${isUser ? 'bg-indigo-600 text-white border-indigo-500 rounded-tr-none' : theme === 'dark' ? 'bg-slate-900/60 border-slate-800 text-slate-100 rounded-tl-none' : 'bg-slate-100 border-slate-200 text-slate-900 rounded-tl-none'}`}>
                  {/* Clean text paragraphs rendering */}
                  <div className="space-y-2 whitespace-pre-wrap">
                    {message.text}
                  </div>
                </div>

                <div className={`text-[9px] opacity-50 block ${isUser ? 'text-right' : 'text-left'}`}>
                  {message.timestamp}
                </div>

                {/* Instant follow up prompts options */}
                {!isUser && message.suggestions && message.suggestions.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {message.suggestions.map((sug, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(sug)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-sans font-medium transition-all text-left flex items-center space-x-1 ${theme === 'dark' ? 'bg-slate-950 hover:bg-slate-850 text-indigo-300 border border-slate-800' : 'bg-slate-50 hover:bg-slate-100 text-indigo-600 border border-slate-200'} cursor-pointer`}
                      >
                        <Zap className="w-3 h-3 text-indigo-400" />
                        <span>{sug}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-lg bg-[#0f172a] border border-slate-700 flex items-center justify-center text-slate-350 text-xs font-bold leading-none flex-shrink-0">
                  U
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-start space-x-3 animate-pulse">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-300 text-xs font-bold leading-none">
              A
            </div>
            <div className={`p-4 rounded-2xl text-xs max-w-sm flex items-center space-x-2 ${theme === 'dark' ? 'bg-slate-900/40 border border-slate-800' : 'bg-slate-100'}`}>
              <RefreshCw className="w-4.5 h-4.5 animate-spin text-indigo-400" />
              <span>Atlas is auditing your calendar parameters...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Form messaging input text bar */}
      <form onSubmit={handleFormSubmit} className="pt-3 border-t border-slate-800/40 flex items-center space-x-3">
        <input
          id="chat-text-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="e.g. How do I maintain consistency with gym metrics chapters revision habits?"
          className={`flex-1 p-3 text-xs sm:text-sm rounded-xl border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300'}`}
        />
        <button
          id="chat-send-btn"
          type="submit"
          disabled={!inputText.trim() || loading}
          className="p-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors disabled:opacity-50 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
