/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Task {
  id: string;
  title: string;
  description: string;
  category: 'Work' | 'Study' | 'Gym' | 'Prayer' | 'Habit' | 'Personal';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Todo' | 'InProgress' | 'Done';
  dueDate: string;
  recurring: 'Daily' | 'Weekly' | 'None';
  completedAt?: string;
  focusTimeMinutes?: number;
}

export interface Habit {
  id: string;
  title: string;
  category: 'Water' | 'Exercise' | 'Prayer' | 'Reading' | 'Custom';
  streak: number;
  history: string[]; // dates format 'YYYY-MM-DD' on which it was completed
  target: number; // e.g. 2000 for ml of water, 45 for gym mins, 1 for yes/no reading
  current: number; // current value for today
  unit: string;
}

export interface RoutineItem {
  id: string;
  time: string; // e.g., "06:00"
  duration: number; // in minutes
  title: string;
  category: 'Work' | 'Study' | 'Gym' | 'Prayer' | 'Habit' | 'Personal' | 'Sleep' | 'Break';
  balanceScoreScorePoints?: number;
}

export interface FocusSession {
  id: string;
  startTime: string;
  durationMinutes: number;
  taskTitle?: string;
  mode: 'Pomodoro' | 'DeepWork' | 'Break';
}

export interface UserProfile {
  name: string;
  avatar: string;
  level: number; // productivity level or XP
  xpPoints: number;
  goals: string[];
  theme: 'dark' | 'light';
  isPremium: boolean;
  preferences: {
    workHoursStart: string;
    workHoursEnd: string;
    wakeUpTime: string;
    sleepTime: string;
    gymHours: string;
    prayerMethod: string;
    waterGoalMl: number;
  };
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export interface DashboardStats {
  weeklyScore: number; // 0-100
  habitConsistency: number; // percentage
  focusTimeSpent: number; // hours
  totalCompletedTasks: number;
}
