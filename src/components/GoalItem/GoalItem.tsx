import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Goal } from '../../types';

interface GoalItemProps {
  goal: Goal;
  onToggleDone: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function GoalItem({ goal, onToggleDone, onEdit, onDelete }: GoalItemProps) {
  return (
    <View style={[styles.card, goal.completed && styles.cardDone]}>
      <TouchableOpacity
        style={styles.content}
        onPress={() => onToggleDone(goal.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, goal.completed && styles.checkboxDone]}>
          {goal.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <View style={styles.textWrap}>
          <Text style={[styles.title, goal.completed && styles.titleDone]} numberOfLines={1}>
            {goal.title}
          </Text>
          {goal.description ? (
            <Text style={[styles.desc, goal.completed && styles.descDone]} numberOfLines={2}>
              {goal.description}
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(goal.id)} style={styles.actionBtn}>
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(goal.id)} style={[styles.actionBtn, styles.deleteBtn]}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  cardDone: {
    opacity: 0.85,
    backgroundColor: '#1a1a2e',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#e94560',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    backgroundColor: '#0f3460',
    borderColor: '#0f3460',
  },
  checkmark: {
    color: '#e94560',
    fontSize: 14,
    fontWeight: 'bold',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    color: '#eee',
    fontSize: 16,
    fontWeight: '600',
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  desc: {
    color: '#aaa',
    fontSize: 13,
    marginTop: 4,
  },
  descDone: {
    color: '#666',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10,
  },
  actionBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#0f3460',
  },
  actionText: {
    color: '#e94560',
    fontSize: 13,
    fontWeight: '600',
  },
  deleteBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#e94560',
  },
  deleteText: {
    color: '#e94560',
    fontSize: 13,
  },
});
