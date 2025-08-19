import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Telas principais
import HomeScreen from './src/screens/HomeScreen';
import LetraPorLetraScreen from './src/screens/LetraPorLetraScreen';
import PalavraMagicaScreen from './src/screens/PalavraMagicaScreen';
import DesafiosScreen from './src/screens/DesafiosScreen';
import JogoSomScreen from './src/screens/JogoSomScreen';
import ConquistasScreen from './src/screens/ConquistasScreen';
import PerfilScreen from './src/screens/PerfilScreen';

// Componentes
import TabBarIcon from './src/components/TabBarIcon';
import AudioProvider from './src/contexts/AudioContext';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => (
          <TabBarIcon route={route.name} focused={focused} color={color} size={size} />
        ),
        tabBarActiveTintColor: '#FF6B6B',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          height: 80,
          paddingBottom: 10,
          paddingTop: 10,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ tabBarLabel: 'Início' }}
      />
      <Tab.Screen 
        name="LetraPorLetra" 
        component={LetraPorLetraScreen}
        options={{ tabBarLabel: 'Letras' }}
      />
      <Tab.Screen 
        name="PalavraMagica" 
        component={PalavraMagicaScreen}
        options={{ tabBarLabel: 'Palavras' }}
      />
      <Tab.Screen 
        name="Desafios" 
        component={DesafiosScreen}
        options={{ tabBarLabel: 'Desafios' }}
      />
      <Tab.Screen 
        name="JogoSom" 
        component={JogoSomScreen}
        options={{ tabBarLabel: 'Sons' }}
      />
      <Tab.Screen 
        name="Conquistas" 
        component={ConquistasScreen}
        options={{ tabBarLabel: 'Conquistas' }}
      />
      <Tab.Screen 
        name="Perfil" 
        component={PerfilScreen}
        options={{ tabBarLabel: 'Perfil' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AudioProvider>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={TabNavigator} />
          </Stack.Navigator>
          <StatusBar style="auto" />
        </AudioProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
} 