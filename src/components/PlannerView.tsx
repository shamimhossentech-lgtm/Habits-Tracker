/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Save, Trash2, Calendar, Plus, Brain, RefreshCw, Trophy, BookOpen, Clock, AlertCircle } from 'lucide-react';
import { Task, RoutineItem, UserProfile } from '../types';
import { SUBJECTS_LIST } from '../data';

interface PlannerViewProps {
  profile: UserProfile;
  tasks: Task[];
  routine: RoutineItem[];
  onUpdateRoutine: (newRoutine: RoutineItem[]) => void;
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onDeleteTask: (taskId: string) => void;
  theme: 'dark' | 'light';
}

export default function PlannerView({
  profile,
  tasks,
  routine,
  onUpdateRoutine,
  onAddTask,
  onDeleteTask,
  theme,
}: PlannerViewProps) {
  // AI Daily Routine Generator state
  const [wakeUp, setWakeUp] = useState(profile.preferences.wakeUpTime);
  const [sleep, setSleep] = useState(profile.preferences.sleepTime);
  const [workStart, setWorkStart] = useState(profile.preferences.workHoursStart);
  const [workEnd, setWorkEnd] = useState(profile.preferences.workHoursEnd);
  const [gymTime, setGymTime] = useState(profile.preferences.gymHours);
  const [focusGoal, setFocusGoal] = useState('Build clean, optimized full-stack SaaS routine calendars.');
  
  const [isRoutineGenerating, setIsRoutineGenerating] = useState(false);
  const [aiGeneratedRoutine, setAiGeneratedRoutine] = useState<RoutineItem[] | null>(null);

  // Smart Study Planner state
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS_LIST[0]);
  const [examDate, setExamDate] = useState('2026-06-15');
  const [subjectPriority, setSubjectPriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [studyHours, setStudyHours] = useState(2);
  const [topicsText, setTopicsText] = useState('Data replication logic, cross proofs analysis, elasticity definitions');
  
  const [isStudyGenerating, setIsStudyGenerating] = useState(false);
  const [generatedStudySessions, setGeneratedStudySessions] = useState<any[] | null>(null);

  // New task manual form
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<'Work' | 'Study' | 'Gym' | 'Prayer' | 'Habit' | 'Personal'>('Study');
  const [newTaskPriority, setNewTaskPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [newTaskDuration, setNewTaskDuration] = useState(45);

  const triggerAURoutineGeneration = async () => {
    setIsRoutineGenerating(true);
    setAiGeneratedRoutine(null);
    try {
      const res = await fetch('/api/generate-routine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wakeUpTime: wakeUp,
          sleepTime: sleep,
          workHoursStart: workStart,
          workHoursEnd: workEnd,
          gymHours: gymTime,
          goals: [focusGoal],
          prayers: ["Dawn", "Noon", "Afternoon", "Sunset", "Night"],
          preferences: { prayerMethod: profile.preferences.prayerMethod }
        })
      });
      const data = await res.json();
      if (data.success && data.routine) {
        // Add random ids for react keys
        const formatted: RoutineItem[] = data.routine.map((item: any, idx: number) => ({
          ...item,
          id: `ai-r-${idx}-${Date.now()}`
        }));
        setAiGeneratedRoutine(formatted);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRoutineGenerating(false);
    }
  };

  const handleApplyAIRoutine = () => {
    if (aiGeneratedRoutine && aiGeneratedRoutine.length > 0) {
      onUpdateRoutine(aiGeneratedRoutine);
      setAiGeneratedRoutine(null);
      alert("AI Generated Routine is now applied as your active schedule structure! Check your dashboard screen to review times.");
    }
  };

  const triggerStudyPlannerAI = async () => {
    setIsStudyGenerating(true);
    setGeneratedStudySessions(null);
    try {
      const topicsArray = topicsText.split(',').map(s => s.trim()).filter(Boolean);
      const res = await fetch('/api/generate-study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: selectedSubject,
          examDate: examDate,
          priority: subjectPriority,
          dailyStudyHours: studyHours,
          topicsToCover: topicsArray
        })
      });
      const data = await res.json();
      if (data.success && data.plan) {
        setGeneratedStudySessions(data.plan);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsStudyGenerating(false);
    }
  };

  const handleApplyStudySessionToBoard = (session: any) => {
    onAddTask({
      title: `Study Slot: ${session.topic}`,
      description: `Subject: ${session.subject}. Advice: ${session.advice}`,
      category: 'Study',
      priority: session.priority as any || 'Medium',
      status: 'Todo',
      dueDate: new Date().toISOString().split('T')[0],
      recurring: 'None',
      focusTimeMinutes: session.durationMinutes || 45
    });
    alert(`Added study task "${session.topic}" onto your prioritized list board successfully.`);
  };

  const handleManualTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    onAddTask({
      title: newTaskTitle,
      description: 'Manually logged scheduling task element.',
      category: newTaskCategory,
      priority: newTaskPriority,
      status: 'Todo',
      dueDate: new Date().toISOString().split('T')[0],
      recurring: 'None',
      focusTimeMinutes: Number(newTaskDuration) || 45
    });

    setNewTaskTitle('');
  };

  // Math countdown for exam
  const computeDaysCountdown = (dateStr: string) => {
    try {
      const eD = new Date(dateStr);
      const toD = new Date();
      const diffTime = eD.getTime() - toD.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 ? `${diffDays} days remaining` : 'Exam due today!';
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-8">
      
      <div className="border-b pb-4 dark:border-slate-800">
        <h2 className="font-sans font-bold text-2xl tracking-tight flex items-center space-x-2">
          <span>AI Productivity Planner</span>
        </h2>
        <p className="text-xs opacity-75">Construct optimized agendas, generate smart countdown study plans, and organize task backlogs.</p>
      </div>

      {/* Grid: Left Column (Routines Creator), Right Column (Study revision Planner) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Module 1: AI Routine Optimizer */}
        <div className={`lg:col-span-6 p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-sm">AI Daily Routine Optimizer</h3>
              <p className="text-[10px] opacity-60">Leverage Gemini to construct customized hourly agendas.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block opacity-75 mb-1 text-[11px] font-sans">Wake Up Time</label>
              <input 
                type="time" 
                value={wakeUp} 
                onChange={e => setWakeUp(e.target.value)}
                className={`w-full p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-950'}`}
              />
            </div>
            <div>
              <label className="block opacity-75 mb-1 text-[11px] font-sans">Bedtime</label>
              <input 
                type="time" 
                value={sleep} 
                onChange={e => setSleep(e.target.value)}
                className={`w-full p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-950'}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block opacity-75 mb-1 text-[11px] font-sans">Work Hours Start</label>
              <input 
                type="time" 
                value={workStart} 
                onChange={e => setWorkStart(e.target.value)}
                className={`w-full p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-950'}`}
              />
            </div>
            <div>
              <label className="block opacity-75 mb-1 text-[11px] font-sans">Work Hours End</label>
              <input 
                type="time" 
                value={workEnd} 
                onChange={e => setWorkEnd(e.target.value)}
                className={`w-full p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-950'}`}
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block opacity-75 mb-1 text-[11px] font-sans">Preferred Workout Hour (00:00 - 23:59)</label>
            <input 
              type="time" 
              value={gymTime} 
              onChange={e => setGymTime(e.target.value)}
              className={`w-full p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`}
            />
          </div>

          <div className="text-xs">
            <label className="block opacity-75 mb-1 text-[11px] font-sans">Primary Habits / Focus Target</label>
            <textarea
              rows={2}
              value={focusGoal}
              onChange={e => setFocusGoal(e.target.value)}
              className={`w-full p-2.5 rounded-lg border text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-950'}`}
              placeholder="E.g., Revise midterms chapter 4, drink 3L water, finish database schemas..."
            />
          </div>

          <button
            id="generate-routine-btn"
            onClick={triggerAURoutineGeneration}
            disabled={isRoutineGenerating}
            className="w-full py-2.5 rounded-xl text-xs font-sans font-bold text-white bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 hover:opacity-95 transition-all text-center flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isRoutineGenerating ? 'Gemini AI Calibrating...' : 'Optimized Auto Plan with AI'}</span>
          </button>

          {/* AI generated Routine Results Showcase */}
          {aiGeneratedRoutine && (
            <div className="pt-4 border-t border-slate-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-indigo-400">⚡ Gemini Structured Routine Recommendation</span>
                <span className="text-[10px] opacity-60">12 Activities Drafted</span>
              </div>
              
              <div className="space-y-2 max-h-[220px] overflow-y-auto border border-indigo-500/10 rounded-xl p-3 bg-[#0f172a]/20">
                {aiGeneratedRoutine.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-[11px] p-1.5 border-b border-slate-800/25 last:border-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-indigo-400 font-bold">{item.time}</span>
                      <span className="truncate">{item.title}</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-sans">{item.category}</span>
                  </div>
                ))}
              </div>

              <button
                id="apply-ai-routine-btn"
                onClick={handleApplyAIRoutine}
                className="w-full py-2.5 rounded-xl text-xs font-bold font-sans text-white bg-emerald-600 hover:bg-emerald-500 transition-colors flex items-center justify-center space-x-1"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save and Apply this AI Daily Routine</span>
              </button>
            </div>
          )}
        </div>

        {/* Module 2: Smart Study Planner Countdown */}
        <div className={`lg:col-span-6 p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-sm">Smart Study & Revision Planner</h3>
              <p className="text-[10px] opacity-60">Generate focused retrieval modules with countdown cards.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block opacity-75 mb-1 text-[11px] font-sans">Active Target Subject</label>
              <select
                value={selectedSubject}
                onChange={e => setSelectedSubject(e.target.value)}
                className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`}
              >
                {SUBJECTS_LIST.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block opacity-75 mb-1 text-[11px] font-sans">Final Exam Date</label>
              <input 
                type="date" 
                value={examDate} 
                onChange={e => setExamDate(e.target.value)}
                className={`w-full p-2 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block opacity-75 mb-1 text-[11px] font-sans">Target hours/day</label>
              <input 
                type="number" 
                min={1} 
                max={12}
                value={studyHours} 
                onChange={e => setStudyHours(Number(e.target.value))}
                className={`w-full p-2 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`}
              />
            </div>
            <div>
              <label className="block opacity-75 mb-1 text-[11px] font-sans">Subject Priority</label>
              <select
                value={subjectPriority}
                onChange={e => setSubjectPriority(e.target.value as any)}
                className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`}
              >
                <option value="High">🔴 High Priority</option>
                <option value="Medium">🟡 Medium Priority</option>
                <option value="Low">🟢 Low Priority</option>
              </select>
            </div>
          </div>

          <div className="text-xs">
            <div className="flex justify-between items-center mb-1">
              <label className="opacity-75 text-[11px] font-sans">Topics that need immediate attention</label>
              <span className="font-mono text-[10px] text-cyan-400 font-medium bg-cyan-400/5 px-2 py-0.5 rounded border border-cyan-400/10">
                {computeDaysCountdown(examDate)}
              </span>
            </div>
            <input 
              type="text" 
              value={topicsText} 
              onChange={e => setTopicsText(e.target.value)}
              className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300'}`}
              placeholder="Topic 1, Topic 2, Topic 3"
            />
          </div>

          <button
            id="generate-study-plan-btn"
            onClick={triggerStudyPlannerAI}
            disabled={isStudyGenerating}
            className="w-full py-2.5 rounded-xl text-xs font-sans font-bold text-white bg-gradient-to-tr from-cyan-600 via-cyan-500 to-indigo-500 hover:opacity-95 transition-all text-center flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
          >
            <Brain className="w-3.5 h-3.5" />
            <span>{isStudyGenerating ? 'Synthesizing Spaced Repetition...' : 'Suggest AI Study Modules'}</span>
          </button>

          {/* AI suggested Study Slots */}
          {generatedStudySessions && (
            <div className="pt-4 border-t border-slate-800/40 space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cyan-400">🧠 Spaced Revision Plan Drafted</span>
                <span className="text-[10px] opacity-60">Select to add onto active list</span>
              </div>

              <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                {generatedStudySessions.map((session, index) => (
                  <div 
                    key={index} 
                    className={`p-3 rounded-xl border space-y-1.5 ${theme === 'dark' ? 'bg-slate-950 border-slate-800/50' : 'bg-slate-50 border-slate-300'}`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold text-indigo-400 block tracking-wide uppercase font-sans">{session.subject}</span>
                        <h5 className="font-sans font-bold text-xs">{session.topic}</h5>
                      </div>
                      <button
                        onClick={() => handleApplyStudySessionToBoard(session)}
                        className="p-1 px-2 text-[9px] bg-cyan-600 hover:bg-cyan-500 text-white rounded font-bold font-sans flex items-center space-x-0.5 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add</span>
                      </button>
                    </div>
                    <div className="text-[10px] opacity-75 font-sans italic">
                      Advice: "{session.advice}"
                    </div>
                    <div className="flex justify-between text-[9px] opacity-60 font-mono">
                      <span>Study Duration: {session.durationMinutes} minutes</span>
                      <span>Priority: {session.priority}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Manual Tasks Form & List Backlog */}
      <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} space-y-6`}>
        <div className="flex items-center justify-between border-b pb-2 dark:border-slate-800/60">
          <div>
            <h3 className="font-sans font-bold text-sm">Task Backlog Workspace</h3>
            <p className="text-[11px] opacity-60">Add manual items, prioritizations labels, and delete completed logs.</p>
          </div>
          <span className="font-mono text-xs opacity-60 font-bold bg-slate-950/40 p-1 px-2 border border-slate-800 rounded">
            {tasks.length} total tasks
          </span>
        </div>

        {/* Manual entry form */}
        <form onSubmit={handleManualTaskSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-5 text-xs">
            <label className="block opacity-70 mb-1">New Task Description Title</label>
            <input 
              id="new-task-title-input"
              type="text" 
              required
              value={newTaskTitle} 
              onChange={e => setNewTaskTitle(e.target.value)}
              className={`w-full p-2.5 rounded-lg border text-xs focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`}
              placeholder="e.g. Finish database migrations modeling"
            />
          </div>

          <div className="md:col-span-2 text-xs">
            <label className="block opacity-70 mb-1">Category</label>
            <select
              value={newTaskCategory}
              onChange={e => setNewTaskCategory(e.target.value as any)}
              className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50'}`}
            >
              <option value="Study">Study</option>
              <option value="Work">Work</option>
              <option value="Gym">Gym</option>
              <option value="Prayer">Prayer</option>
              <option value="Habit">Habit</option>
              <option value="Personal">Personal</option>
            </select>
          </div>

          <div className="md:col-span-2 text-xs">
            <label className="block opacity-70 mb-1">Priority</label>
            <select
              value={newTaskPriority}
              onChange={e => setNewTaskPriority(e.target.value as any)}
              className={`w-full p-2.5 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50'}`}
            >
              <option value="High">🔴 High</option>
              <option value="Medium">🟡 Medium</option>
              <option value="Low">🟢 Low</option>
            </select>
          </div>

          <div className="md:col-span-2 text-xs">
            <label className="block opacity-70 mb-1">Duration (mins)</label>
            <input 
              type="number" 
              min={5} 
              max={240}
              value={newTaskDuration} 
              onChange={e => setNewTaskDuration(Number(e.target.value))}
              className={`w-full p-2 rounded-lg border focus:outline-none ${theme === 'dark' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`}
            />
          </div>

          <div className="md:col-span-1">
            <button
              id="add-manual-task-btn"
              type="submit"
              className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold leading-none flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Existing tasks list table */}
        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
          {tasks.map((task) => (
            <div 
              key={task.id} 
              className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-colors ${task.status === 'Done' ? 'opacity-40 bg-slate-950/20' : theme === 'dark' ? 'bg-slate-950 hover:bg-slate-900 border-slate-850' : 'bg-slate-50 hover:bg-slate-100 border-slate-200'}`}
            >
              <div className="flex items-center space-x-3 truncate">
                <span className={`w-2 h-2 rounded-full ${task.priority === 'High' ? 'bg-rose-500' : task.priority === 'Medium' ? 'bg-amber-500' : 'bg-cyan-500'}`} />
                <div className="truncate">
                  <div className={`font-semibold ${task.status === 'Done' ? 'line-through' : ''}`}>{task.title}</div>
                  <div className="text-[10px] opacity-60 truncate">{task.description}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 flex-shrink-0">
                <span className="text-[10px] font-mono opacity-50 block">{task.focusTimeMinutes}m</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-sans">{task.category}</span>
                <button
                  id={`delete-task-${task.id}`}
                  onClick={() => onDeleteTask(task.id)}
                  className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer"
                  title="Remove Task"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
