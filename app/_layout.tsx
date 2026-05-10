import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useEffect } from 'react';
import { getDb } from '../lib/database';
import { useFonts, Shojumaru_400Regular } from '@expo-google-fonts/shojumaru';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const [fontsLoaded] = useFonts({
    Shojumaru: Shojumaru_400Regular,
  });

  useEffect(() => {
    // Initialize DB on app load
    getDb().catch(console.error);
  }, []);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Tabs 
      screenOptions={{ 
        tabBarActiveTintColor: '#d32f2f', // Crimson red for active tab
        tabBarInactiveTintColor: '#a0a0a0',
        tabBarStyle: {
          backgroundColor: '#1a1a1a', // Dark background for tab bar
          borderTopColor: '#333',
        },
        headerStyle: {
          backgroundColor: '#1a1a1a', // Dark header
        },
        headerTintColor: '#e0e0e0',
        headerTitleStyle: {
          fontFamily: 'Shojumaru',
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: 'Tasks',
          tabBarIcon: ({ color }) => <FontAwesome name="list-alt" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="add-tasks"
        options={{
          title: 'Add Task',
          tabBarIcon: ({ color }) => <FontAwesome name="plus" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="task-detail"
        options={{
          title: 'Task Details',
          href: null, // Hide from tab bar
        }}
      />
    </Tabs>
  );
}
