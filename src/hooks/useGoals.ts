import { useState, useEffect } from 'react';
import { Goal } from '../types';

const GOALS_STORAGE_KEY = 'jobTrackerGoals';

export const useGoals = () => {
  const [goals, setGoals] = useState<Goal[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(GOALS_STORAGE_KEY);
    if (stored) {
      try {
        setGoals(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse goals:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(goals));
  }, [goals]);

  const addGoal = (goal: Omit<Goal, 'id' | 'createdAt'>) => {
    const newGoal: Goal = {
      ...goal,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setGoals([...goals, newGoal]);
  };

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    setGoals(goals.map(goal => (goal.id === id ? { ...goal, ...updates } : goal)));
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const getCurrentWeekGoal = () => {
    const now = new Date();
    const currentWeek = getISOWeek(now);
    return goals.find(goal => goal.type === 'weekly_applications' && goal.period === currentWeek);
  };

  const updateWeeklyProgress = (count: number) => {
    const now = new Date();
    const currentWeek = getISOWeek(now);
    const existingGoal = getCurrentWeekGoal();

    if (existingGoal) {
      updateGoal(existingGoal.id, { current: count });
    } else {
      addGoal({
        type: 'weekly_applications',
        target: 10,
        current: count,
        period: currentWeek,
      });
    }
  };

  return {
    goals,
    addGoal,
    updateGoal,
    deleteGoal,
    getCurrentWeekGoal,
    updateWeeklyProgress,
  };
};

function getISOWeek(date: Date): string {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 4 - (d.getDay() || 7));
  const yearStart = new Date(d.getFullYear(), 0, 1);
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${d.getFullYear()}-W${weekNo}`;
}
