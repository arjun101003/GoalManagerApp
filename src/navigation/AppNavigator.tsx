import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen, CreateEditScreen } from '../screens';
import { useGoals } from '../context';

export type RootStackParamList = {
  Home: undefined;
  CreateEdit: { goalId: string | null };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { goals, createGoal, updateGoal } = useGoals();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1a1a2e' },
          headerTintColor: '#eee',
          headerTitleStyle: { fontWeight: '600', fontSize: 18 },
        }}
      >
        <Stack.Screen
          name="Home"
          options={{ title: 'Goal Manager' }}
        >
          {({ navigation }) => (
            <HomeScreen
              onAddGoal={() => navigation.navigate('CreateEdit', { goalId: null })}
              onEditGoal={(id) => navigation.navigate('CreateEdit', { goalId: id })}
            />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="CreateEdit"
          options={({ route }) => ({
            title: route.params?.goalId ? 'Edit Goal' : 'New Goal',
          })}
        >
          {({ route, navigation }) => {
            const goalId = route.params?.goalId ?? null;
            const goal = goalId ? goals.find((g) => g.id === goalId) ?? null;

            const handleSave = async (title: string, description: string) => {
              if (goal) {
                await updateGoal(goal.id, { title, description });
              } else {
                await createGoal({ title, description });
              }
              navigation.goBack();
            };

            return <CreateEditScreen goal={goal} onSave={handleSave} />;
          }}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
