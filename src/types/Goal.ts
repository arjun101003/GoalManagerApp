/**
 * Goal entity type
 */
export interface Goal {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

export type CreateGoalInput = Omit<Goal, 'id' | 'createdAt' | 'updatedAt'> & {
  title: string;
  description?: string;
};

export type UpdateGoalInput = Partial<Pick<Goal, 'title' | 'description' | 'completed'>>;
