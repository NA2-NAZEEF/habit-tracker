export interface Habit {
  id: string; // UUID
  name: string;
  description?: string; // Optional
  color: string; // Hex
  icon: string; // Lucide icon name
  createdAt: string; // ISO Date
  completedDates: string[]; // Array of ISO Dates
}

export interface HabitStats {
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionRate: number; // percentage (0-100)
  lastCompleted?: string; // ISO date string
}