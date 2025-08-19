import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TabBarIconProps {
  route: string;
  focused: boolean;
  color: string;
  size: number;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ route, focused, color, size }) => {
  const getIconName = (routeName: string, isFocused: boolean) => {
    switch (routeName) {
      case 'Home':
        return isFocused ? 'home' : 'home-outline';
      case 'LetraPorLetra':
        return isFocused ? 'text' : 'text-outline';
      case 'PalavraMagica':
        return isFocused ? 'sparkles' : 'sparkles-outline';
      case 'Desafios':
        return isFocused ? 'trophy' : 'trophy-outline';
      case 'JogoSom':
        return isFocused ? 'musical-notes' : 'musical-notes-outline';
      case 'Conquistas':
        return isFocused ? 'star' : 'star-outline';
      case 'Perfil':
        return isFocused ? 'person' : 'person-outline';
      default:
        return 'help-outline';
    }
  };

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons 
        name={getIconName(route, focused) as any} 
        size={size} 
        color={color} 
      />
    </View>
  );
};

export default TabBarIcon; 