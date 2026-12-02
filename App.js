// App.js
// Pangunahing component: pinagkokonekta ang ExpenseProvider, NavigationContainer, Bottom Tabs, at Stack screens.
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@react-native-vector-icons/ionicons';

// Kinukuha ang shared state at functions mula sa ExpenseContext
import { ExpenseProvider, useExpenses } from './context/ExpenseContext';

// Kinokonekta ang lahat ng screens ng app
import HomeScreen from './screens/HomeScreen';
import CategoryExpensesScreen from './screens/CategoryExpensesScreen';
import AddExpenseScreen from './screens/AddExpenseScreen';
import RecentlyDeletedScreen from './screens/RecentlyDeletedScreen';
import InsightsScreen from './screens/InsightsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator para sa mga pangunahing tab sa ibaba
function MainTabs() {
  // Kinukuha ang deletedItems sa ExpenseContext para ipakita ang bilang sa badge ng Deleted tab
  const { deletedItems } = useExpenses();

  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#4A90E2',
        tabBarInactiveTintColor: '#888',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'wallet' : 'wallet-outline';
          } else if (route.name === 'DeletedTab') {
            iconName = focused ? 'trash' : 'trash-outline';
          } else if (route.name === 'InsightsTab') {
            iconName = focused ? 'bulb' : 'bulb-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: 'Expenses' }}
      />
      <Tab.Screen
        name="DeletedTab"
        component={RecentlyDeletedScreen}
        options={{
          title: 'Recently Deleted',
          tabBarBadge: deletedItems.length > 0 ? deletedItems.length : undefined,
        }}
      />
      <Tab.Screen
        name="InsightsTab"
        component={InsightsScreen}
        options={{ title: 'Budget Tips' }}
      />
    </Tab.Navigator>
  );
}

// Binabalot ng App ang lahat sa ExpenseProvider para magamit ng bawat screen ang useExpenses()
export default function App() {
  return (
    <ExpenseProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="MainTabs">
          {/* Nakapaloob dito ang HomeScreen, RecentlyDeletedScreen, at InsightsScreen */}
          <Stack.Screen
            name="MainTabs"
            component={MainTabs}
            options={{ headerShown: false }}
          />
          {/* Bumubukas kapag pinindot ang category folder sa HomeScreen */}
          <Stack.Screen
            name="CategoryExpenses"
            component={CategoryExpensesScreen}
            options={({ route }) => ({
              title: route.params?.categoryObj?.name || 'Category Expenses',
            })}
          />
          {/* Bumubukas kapag magdadagdag o mag-e-edit ng expense sa CategoryExpensesScreen */}
          <Stack.Screen
            name="AddExpense"
            component={AddExpenseScreen}
            options={({ route }) => ({
              title: route.params?.expenseToEdit ? 'Edit Expense' : 'Add New Expense',
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ExpenseProvider>
  );
}
