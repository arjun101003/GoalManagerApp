import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { GoalItem } from '../GoalItem';
import type { Goal } from '../../types';

interface GoalListProps {
  goals: Goal[];
  onToggleDone: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function GoalList({ goals, onToggleDone, onEdit, onDelete }: GoalListProps) {
  if (goals.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No goals yet</Text>
        <Text style={styles.emptySub}>Tap + to add your first goal</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={goals}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <GoalItem
          goal={item}
          onToggleDone={onToggleDone}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    color: '#888',
    fontSize: 18,
    fontWeight: '600',
  },
  emptySub: {
    color: '#555',
    fontSize: 14,
    marginTop: 8,
  },
});
