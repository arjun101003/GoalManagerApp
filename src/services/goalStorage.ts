import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Goal } from '../types';

const STORAGE_KEY = '@goal_manager_goals';

export async function getGoals(): Promise<Goal[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveGoals(goals: Goal[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
}
