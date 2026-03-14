import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Goal, CreateGoalInput, UpdateGoalInput } from '../types';
import { getGoals, saveGoals } from '../services';

interface GoalContextValue {
  goals: Goal[];
  createGoal: (input: CreateGoalInput) => Promise<Goal>;
  updateGoal: (id: string, input: UpdateGoalInput) => Promise<void>;
  markAsDone: (id: string) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  isLoading: boolean;
}

const GoalContext = createContext<GoalContextValue | null>(null);

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function GoalProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadGoals = useCallback(async () => {
    setIsLoading(true);
    const data = await getGoals();
    setGoals(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadGoals();
  }, [loadGoals]);

  const persistGoals = useCallback(async (next: Goal[]) => {
    setGoals(next);
    await saveGoals(next);
  }, []);

  const createGoal = useCallback(
    async (input: CreateGoalInput): Promise<Goal> => {
      const now = Date.now();
      const goal: Goal = {
        id: generateId(),
        title: input.title,
        description: input.description ?? '',
        completed: false,
        createdAt: now,
        updatedAt: now,
      };
      setGoals((prev) => {
        const next = [...prev, goal];
        saveGoals(next);
        return next;
      });
      return goal;
    },
    []
  );

  const updateGoal = useCallback(async (id: string, input: UpdateGoalInput) => {
    setGoals((prev) => {
      const next = prev.map((g) =>
        g.id === id ? { ...g, ...input, updatedAt: Date.now() } : g
      );
      saveGoals(next);
      return next;
    });
  }, []);

  const markAsDone = useCallback(async (id: string) => {
    setGoals((prev) => {
      const next = prev.map((g) =>
        g.id === id ? { ...g, completed: !g.completed, updatedAt: Date.now() } : g
      );
      saveGoals(next);
      return next;
    });
  }, []);

  const deleteGoal = useCallback(async (id: string) => {
    setGoals((prev) => {
      const next = prev.filter((g) => g.id !== id);
      saveGoals(next);
      return next;
    });
  }, []);

  const value: GoalContextValue = {
    goals,
    createGoal,
    updateGoal,
    markAsDone,
    deleteGoal,
    isLoading,
  };

  return <GoalContext.Provider value={value}>{children}</GoalContext.Provider>;
}

export function useGoals(): GoalContextValue {
  const ctx = useContext(GoalContext);
  if (!ctx) throw new Error('useGoals must be used within GoalProvider');
  return ctx;
}
