/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Task, Habit, RoutineItem, UserProfile } from './types';

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Review Midterm Microeconomics Chapter 4',
    description: 'Summarize key elasticity equations and construct core Supply-Demand cross proofs.',
    category: 'Study',
    priority: 'High',
    status: 'InProgress',
    dueDate: new Date().toISOString().split('T')[0],
    recurring: 'None',
    focusTimeMinutes: 45,
  },
  {
    id: 't2',
    title: 'Cardio Focus (HIIT on Treadmill)',
    description: '10 min warmup, 20 min high intensity sprint intervals, 10 min cooldown.',
    category: 'Gym',
    priority: 'Medium',
    status: 'Todo',
    dueDate: new Date().toISOString().split('T')[0],
    recurring: 'Daily',
    focusTimeMinutes: 40,
  },
  {
    id: 't3',
    title: 'Mid-Day Prayer Reflection & Calm Pause',
    description: 'Disconnect from screens, recite with presence, center intentions.',
    category: 'Prayer',
    priority: 'High',
    status: 'Done',
    dueDate: new Date().toISOString().split('T')[0],
    recurring: 'Daily',
    completedAt: new Date().toISOString(),
    focusTimeMinutes: 15,
  },
  {
    id: 't4',
    title: 'Code Database Replication Schema',
    description: 'Draft the migrations file and establish connection pool parameters for server clustering.',
    category: 'Work',
    priority: 'High',
    status: 'Todo',
    dueDate: new Date().toISOString().split('T')[0],
    recurring: 'None',
    focusTimeMinutes: 90,
  },
  {
    id: 't5',
    title: 'Read 15 Pages of Atomic Habits',
    description: 'Take light notes in journal on identity-based habit loops and environment design.',
    category: 'Personal',
    priority: 'Low',
    status: 'Todo',
    dueDate: new Date().toISOString().split('T')[0],
    recurring: 'Daily',
    focusTimeMinutes: 20,
  },
];

export const INITIAL_HABITS: Habit[] = [
  {
    id: 'h1',
    title: 'Water Hydration Daily',
    category: 'Water',
    streak: 8,
    history: ['2026-05-20', '2026-05-21', '2026-05-22', '2026-05-23', '2026-05-24'],
    target: 2500, // ml
    current: 1250, // ml
    unit: 'ml',
  },
  {
    id: 'h2',
    title: 'Physical Exercise Routine',
    category: 'Exercise',
    streak: 4,
    history: ['2026-05-21', '2026-05-22', '2026-05-23', '2026-05-24'],
    target: 45, // mins
    current: 0,
    unit: 'mins',
  },
  {
    id: 'h3',
    title: 'Morning Prayer & Calm Mind',
    category: 'Prayer',
    streak: 15,
    history: ['2026-05-20', '2026-05-21', '2026-05-22', '2026-05-23', '2026-05-24'],
    target: 1, // binary goal
    current: 1, // completed for today
    unit: 'times',
  },
  {
    id: 'h4',
    title: 'Mindful Reading Time',
    category: 'Reading',
    streak: 6,
    history: ['2026-05-20', '2026-05-22', '2026-05-23', '2026-05-24'],
    target: 20, // minutes
    current: 15,
    unit: 'mins',
  },
];

export const INITIAL_ROUTINE: RoutineItem[] = [
  { id: 'r1', time: '06:00', duration: 30, title: 'Rise, Hydrate & Meditate', category: 'Personal' },
  { id: 'r2', time: '06:30', duration: 15, title: 'Morning Rise Prayer & Intentions', category: 'Prayer' },
  { id: 'r3', time: '06:45', duration: 45, title: 'Structured Cardio Session', category: 'Gym' },
  { id: 'r4', time: '07:30', duration: 45, title: 'Nutritious Breakfast & Planning Review', category: 'Personal' },
  { id: 'r5', time: '08:30', duration: 120, title: 'Deep Study Block 1: Technical Crafting', category: 'Study' },
  { id: 'r6', time: '10:30', duration: 15, title: 'Light Stretch & Hydration break', category: 'Break' },
  { id: 'r7', time: '10:45', duration: 120, title: 'High-Focus Professional Tasks', category: 'Work' },
  { id: 'r8', time: '12:45', duration: 30, title: 'Noon Prayer & Reflection Pause', category: 'Prayer' },
  { id: 'r9', time: '13:15', duration: 45, title: 'Lunch & Relaxing Walk outdoors', category: 'Personal' },
  { id: 'r10', time: '14:00', duration: 180, title: 'Collaborative Work & Skills Training', category: 'Work' },
  { id: 'r11', time: '17:00', duration: 30, title: 'Evening Hydration Check / Walking break', category: 'Break' },
  { id: 'r12', time: '17:30', duration: 60, title: 'Personal Project Coding & Reading', category: 'Study' },
  { id: 'r13', time: '18:30', duration: 30, title: 'Dusk Prayer & Serene Reflection', category: 'Prayer' },
  { id: 'r14', time: '19:00', duration: 60, title: 'Supper & Leisure connection', category: 'Personal' },
  { id: 'r15', time: '20:00', duration: 45, title: 'Review accomplishments & plan tomorrow', category: 'Personal' },
  { id: 'r16', time: '20:45', duration: 15, title: 'Night Prayer', category: 'Prayer' },
  { id: 'r17', time: '21:00', duration: 60, title: 'Wind down, no screens, light reading', category: 'Sleep' },
  { id: 'r18', time: '22:00', duration: 480, title: 'Deep Sleep & Recovery Cycle', category: 'Sleep' },
];

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Shamim Hossen',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  level: 4,
  xpPoints: 340,
  goals: [
    'Achieve 90% routine consistency',
    'Conquer economic midterms successfully',
    'Drink 2.5L water daily',
    'Maintain a 4x weekly strength training habit',
  ],
  theme: 'dark',
  isPremium: false,
  preferences: {
    workHoursStart: '09:00',
    workHoursEnd: '17:00',
    wakeUpTime: '06:00',
    sleepTime: '22:00',
    gymHours: '18:00',
    prayerMethod: 'Standard',
    waterGoalMl: 2500,
  },
};

export const POMODORO_PRESETS = [
  { name: 'Pomodoro Focus', duration: 25, type: 'work' },
  { name: 'Short Break', duration: 5, type: 'break' },
  { name: 'Long Break', duration: 15, type: 'break' },
  { name: 'Ultra Work', duration: 50, type: 'work' },
];

export const SUBJECTS_LIST = [
  'Software Development',
  'Macroeconomics & Elasticity',
  'Advanced Data Structures',
  'Introduction to Psychology',
  'Creative Writing & Narrative Design',
];

export const MOTIVATIONAL_QUOTES = [
  "You do not rise to the level of your goals. You fall to the level of your systems. — James Clear",
  "Focus is a muscle, and every Pomodoro cycle is a heavy rep. Keep building.",
  "Discipline is choosing between what you want now and what you want most.",
  "Well-ordered routines buy back your creative freedom and ease your mind.",
  "Hydration is the simplest compound interest you can pay your brain today.",
];
