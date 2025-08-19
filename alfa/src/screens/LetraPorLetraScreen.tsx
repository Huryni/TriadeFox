import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAudio } from '../contexts/AudioContext';

const { width, height } = Dimensions.get('window');

interface Letter {
  id: string;
  letter: string;
  sound: string;
  word: string;
  image: string;
}

const letters: Letter[] = [
  { id: '1', letter: 'A', sound: 'a', word: 'Abelha', image: '🐝' },
  { id: '2', letter: 'B', sound: 'b', word: 'Bola', image: '⚽' },
  { id: '3', letter: 'C', sound: 'c', word: 'Casa', image: '🏠' },
  { id: '4', letter: 'D', sound: 'd', word: 'Dado', image: '🎲' },
  { id: '5', letter: 'E', sound: 'e', word: 'Estrela', image: '⭐' },
  { id: '6', letter: 'F', sound: 'f', word: 'Flor', image: '🌸' },
];

const LetraPorLetraScreen: React.FC = () => {
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));
  const { playSound, playNarration } = useAudio();

  const currentLetter = letters[currentLetterIndex];

  useEffect(() => {
    playNarration(`Vamos aprender a letra ${currentLetter.letter}!`);
  }, [currentLetterIndex]);

  const handleLetterPress = async () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

    // Tocar som da letra
    await playSound('letter');
    
    // Tocar o som específico da letra
    await playNarration(`A letra ${currentLetter.letter} faz o som ${currentLetter.sound}`);
    
    setShowAnswer(true);
    
    setTimeout(() => {
      setShowAnswer(false);
    }, 3000);
  };

  const handleNext = async () => {
    if (currentLetterIndex < letters.length - 1) {
      setCurrentLetterIndex(currentLetterIndex + 1);
      setShowAnswer(false);
      await playSound('success');
    } else {
      Alert.alert(
        'Parabéns!',
        `Você completou todas as letras! Pontuação: ${score}`,
        [{ text: 'OK', onPress: () => setCurrentLetterIndex(0) }]
      );
    }
  };

  const handlePrevious = async () => {
    if (currentLetterIndex > 0) {
      setCurrentLetterIndex(currentLetterIndex - 1);
      setShowAnswer(false);
      await playSound('click');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.scoreContainer}>
          <Ionicons name="star" size={24} color="#FFD700" />
          <Text style={styles.scoreText}>{score}</Text>
        </View>
        <Text style={styles.progressText}>
          {currentLetterIndex + 1} de {letters.length}
        </Text>
      </View>

      {/* Conteúdo principal */}
      <View style={styles.content}>
        {/* Letra atual */}
        <Animated.View
          style={[
            styles.letterContainer,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <TouchableOpacity
            style={styles.letterButton}
            onPress={handleLetterPress}
            activeOpacity={0.8}
          >
            <Text style={styles.letterText}>{currentLetter.letter}</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Palavra e imagem */}
        {showAnswer && (
          <Animated.View
            style={[
              styles.answerContainer,
              {
                opacity: new Animated.Value(0).interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 1],
                }),
              },
            ]}
          >
            <Text style={styles.imageText}>{currentLetter.image}</Text>
            <Text style={styles.wordText}>{currentLetter.word}</Text>
            <Text style={styles.soundText}>Som: "{currentLetter.sound}"</Text>
          </Animated.View>
        )}

        {/* Instruções */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsText}>
            Toque na letra para ouvir o som!
          </Text>
        </View>
      </View>

      {/* Navegação */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[styles.navButton, currentLetterIndex === 0 && styles.disabledButton]}
          onPress={handlePrevious}
          disabled={currentLetterIndex === 0}
        >
          <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          <Text style={styles.navButtonText}>Anterior</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={handleNext}
        >
          <Text style={styles.navButtonText}>Próxima</Text>
          <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginLeft: 5,
  },
  progressText: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  letterContainer: {
    marginBottom: 40,
  },
  letterButton: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#4ECDC4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  letterText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  answerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  imageText: {
    fontSize: 80,
    marginBottom: 10,
  },
  wordText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  soundText: {
    fontSize: 18,
    color: '#7F8C8D',
    fontStyle: 'italic',
  },
  instructionsContainer: {
    alignItems: 'center',
  },
  instructionsText: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 22,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  navButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 5,
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default LetraPorLetraScreen; 