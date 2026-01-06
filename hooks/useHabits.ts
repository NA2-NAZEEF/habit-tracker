'use client';

import { useState, useEffect } from 'react';
import { Habit } from '@/types/habit';
import { getHabits, addHabit as addToStorage, deleteHabit as deleteFromStorage, toggleHabitCompletion } from '@/lib/storage';

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loaded = getHabits();
    setHabits(loaded);
    setIsLoading(false);
  }, []);

  const addHabit = (habit: Omit<Habit, 'id'>) => {
    const newHabit = addToStorage(habit);
    setHabits(prev => [...prev, newHabit]);
  };

  const deleteHabit = (id: string) => {
    deleteFromStorage(id);
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const toggleCompletion = (id: string, date?: string) => {
    const targetDate = date || new Date().toISOString().split('T')[0];
    toggleHabitCompletion(id, targetDate);

    setHabits(prev =>
      prev.map(h => {
        if (h.id !== id) return h;

        const completedDates = [...h.completedDates];
        const index = completedDates.indexOf(targetDate);
        if (index > -1) completedDates.splice(index, 1);
        else completedDates.push(targetDate);

        return { ...h, completedDates };
      })
    );
  };

  const isCompletedToday = (habit: Habit) => {
    const today = new Date().toISOString().split('T')[0];
    return habit.completedDates.includes(today);
  };

  return {
    habits,
    isLoading,
    addHabit,
    deleteHabit,
    toggleCompletion,
    isCompletedToday,
  };
}
