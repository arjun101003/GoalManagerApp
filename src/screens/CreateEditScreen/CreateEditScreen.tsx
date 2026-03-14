import React from 'react';
import { View, StyleSheet } from 'react-native';
import { GoalForm } from '../../components';
import type { Goal } from '../../types';

interface CreateEditScreenProps {
  goal: Goal | null;
  onSave: (title: string, description: string) => void;
}

export function CreateEditScreen({ goal, onSave }: CreateEditScreenProps) {
  const isEdit = !!goal;

  return (
    <View style={styles.container}>
      <GoalForm
        initialGoal={goal}
        onSubmit={onSave}
        submitLabel={isEdit ? 'Update Goal' : 'Create Goal'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
});
