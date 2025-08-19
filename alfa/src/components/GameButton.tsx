import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudio } from '../contexts/AudioContext';

interface GameButtonProps {
  title: string;
  icon: string;
  onPress: () => void;
  color?: string;
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

const { width } = Dimensions.get('window');

const GameButton: React.FC<GameButtonProps> = ({
  title,
  icon,
  onPress,
  color = '#FF6B6B',
  size = 'medium',
  disabled = false,
}) => {
  const [scaleValue] = useState(new Animated.Value(1));
  const { playSound } = useAudio();

  const getButtonSize = () => {
    switch (size) {
      case 'small':
        return { width: width * 0.25, height: 80 };
      case 'large':
        return { width: width * 0.4, height: 120 };
      default:
        return { width: width * 0.32, height: 100 };
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'small':
        return 24;
      case 'large':
        return 40;
      default:
        return 32;
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'small':
        return 12;
      case 'large':
        return 18;
      default:
        return 14;
    }
  };

  const handlePress = async () => {
    if (disabled) return;

    // Animação de pressionar
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Tocar som de clique
    await playSound('click');
    
    // Executar ação
    onPress();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
      <TouchableOpacity
        style={[
          styles.button,
          getButtonSize(),
          { backgroundColor: color },
          disabled && styles.disabled,
        ]}
        onPress={handlePress}
        activeOpacity={0.8}
        disabled={disabled}
      >
        <View style={styles.content}>
          <Ionicons
            name={icon as any}
            size={getIconSize()}
            color="#FFFFFF"
            style={styles.icon}
          />
          <Text style={[styles.title, { fontSize: getFontSize() }]}>
            {title}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    margin: 8,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginBottom: 4,
  },
  title: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default GameButton; 