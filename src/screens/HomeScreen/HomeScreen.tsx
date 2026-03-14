import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useGoals } from '../../context';
import { GoalList } from '../../components';

interface HomeScreenProps {
  onAddGoal: () => void;
  onEditGoal: (id: string) => void;
}

export function HomeScreen({ onAddGoal, onEditGoal }: HomeScreenProps) {
  const { goals, markAsDone, deleteGoal, isLoading } = useGoals();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#e94560" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Goals</Text>
        <TouchableOpacity style={styles.addBtn} onPress={onAddGoal} activeOpacity={0.8}>
          <Text style={styles.addBtnText}>+ Add Goal</Text>
        </TouchableOpacity>
      </View>
      <GoalList
        goals={goals}
        onToggleDone={markAsDone}
        onEdit={onEditGoal}
        onDelete={deleteGoal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f0f23',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    color: '#eee',
    fontSize: 24,
    fontWeight: '700',
  },
  addBtn: {
    backgroundColor: '#e94560',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
