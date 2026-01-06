import { Habit } from '@/types/habit';

const STORAGE_KEY = 'habit-tracker-data';
const INIT_KEY = 'habit-tracker-initialized';
const isBrowser = typeof window !== 'undefined';
const toISODate = (d: Date) => d.toISOString().split('T')[0];

// Mock data generator
function generateMockData(): Habit[] {
  const today = new Date();
  
  const generateCompletedDates = (daysBack: number, successRate: number): string[] => {
    const dates: string[] = [];
    for (let i = 0; i < daysBack; i++) {
      if (Math.random() < successRate) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        dates.push(toISODate(date));
      }
    }
    return dates;
  };

  return [
    {
      id: '1',
      name: 'Drink 8 Glasses of Water',
      description: 'Stay hydrated throughout the day',
      color: '#3b82f6',
      icon: 'Droplet', // ← Added
      createdAt: toISODate(new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000)),
      completedDates: generateCompletedDates(30, 0.9),
    },
    {
      id: '2',
      name: 'Exercise 30 Minutes',
      description: 'Cardio or strength training',
      color: '#ef4444',
      icon: 'Dumbbell', // ← Added
      createdAt: toISODate(new Date(today.getTime() - 60 * 24 * 60 * 60 * 1000)),
      completedDates: generateCompletedDates(30, 0.6),
    },
    {
      id: '3',
      name: 'Read for 20 Minutes',
      description: 'Books, articles, or educational content',
      color: '#8b5cf6',
      icon: 'BookOpen', // ← Added
      createdAt: toISODate(new Date(today.getTime() - 45 * 24 * 60 * 60 * 1000)),
      completedDates: generateCompletedDates(30, 0.95),
    },
    {
      id: '4',
      name: 'Meditate 10 Minutes',
      description: 'Mindfulness and breathing exercises',
      color: '#06b6d4',
      icon: 'Brain', // ← Added
      createdAt: toISODate(new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)),
      completedDates: generateCompletedDates(30, 0.75),
    },
    {
      id: '5',
      name: 'Eat Healthy Meals',
      description: 'Balanced nutrition with vegetables',
      color: '#22c55e',
      icon: 'Apple', // ← Added
      createdAt: toISODate(new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000)),
      completedDates: generateCompletedDates(30, 0.7),
    },
    {
      id: '6',
      name: 'Sleep 8 Hours',
      description: 'Get adequate rest',
      color: '#f59e0b',
      icon: 'Moon', // ← Added
      createdAt: toISODate(new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000)),
      completedDates: generateCompletedDates(30, 0.8),
    },
  ];
}

// Generate dummy data manually
export function importDummyData(): void {
  if (!isBrowser) return;
  const mockData = generateMockData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
  localStorage.setItem(INIT_KEY, 'true');
}

// CRUD helpers
export function getHabits(): Habit[] {
  if (!isBrowser) return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveHabits(habits: Habit[]): void {
  if (!isBrowser) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

export function addHabit(habit: Omit<Habit, 'id'>): Habit {
  const newHabit: Habit = { ...habit, id: crypto.randomUUID() };
  saveHabits([...getHabits(), newHabit]);
  return newHabit;
}

export function deleteHabit(id: string): void {
  saveHabits(getHabits().filter(h => h.id !== id));
}

export function toggleHabitCompletion(id: string, date: string): void {
  const updated = getHabits().map(habit => {
    if (habit.id !== id) return habit;
    const exists = habit.completedDates.includes(date);
    return {
      ...habit,
      completedDates: exists
        ? habit.completedDates.filter(d => d !== date)
        : [...habit.completedDates, date],
    };
  });
  saveHabits(updated);
}

export function isHabitCompleted(habit: Habit, date: string): boolean {
  return habit.completedDates.includes(date);
}

export function getTodayDate(): string {
  return toISODate(new Date());
}

// Clear all data (does NOT auto-import)
export function resetStorage(): void {
  if (!isBrowser) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(INIT_KEY);
}