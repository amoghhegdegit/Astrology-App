import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

// Import screens
import HoroscopeScreen from './screens/HoroscopeScreen';
import ZodiacScreen from './screens/ZodiacScreen';
import BirthChartScreen from './screens/BirthChartScreen';
import CompatibilityScreen from './screens/CompatibilityScreen';
import QAScreen from './screens/QAScreen';
import HinduCalendarScreen from './screens/HinduCalendarScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#1a1a2e" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Horoscope') {
              iconName = focused ? 'star' : 'star-outline';
            } else if (route.name === 'Zodiac') {
              iconName = focused ? 'planet' : 'planet-outline';
            } else if (route.name === 'Birth Chart') {
              iconName = focused ? 'pie-chart' : 'pie-chart-outline';
            } else if (route.name === 'Compatibility') {
              iconName = focused ? 'heart' : 'heart-outline';
            } else if (route.name === 'Ask Stars') {
              iconName = focused ? 'help-circle' : 'help-circle-outline';
            } else if (route.name === 'Hindu Calendar') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#ffd700',
          tabBarInactiveTintColor: '#8e8e93',
          tabBarStyle: {
            backgroundColor: '#1a1a2e',
            borderTopColor: '#16213e',
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          headerStyle: {
            backgroundColor: '#1a1a2e',
          },
          headerTintColor: '#ffd700',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen name="Horoscope" component={HoroscopeScreen} />
        <Tab.Screen name="Zodiac" component={ZodiacScreen} />
        <Tab.Screen name="Birth Chart" component={BirthChartScreen} />
        <Tab.Screen name="Compatibility" component={CompatibilityScreen} />
        <Tab.Screen name="Ask Stars" component={QAScreen} />
        <Tab.Screen name="Hindu Calendar" component={HinduCalendarScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
