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

interface Word {
  id: string;
  word: string;
  letters: string[];
  image: string;
  sound: string;
}

const words: Word[] = [
  { id: '1', word: 'CASA', letters: ['C', 'A', 'S', 'A'], image: '🏠', sound: 'casa' },
  { id: '2', word: 'BOLA', letters: ['B', 'O', 'L', 'A'], image: '⚽', sound: 'bola' },
  { id: '3', word: 'MESA', letters: ['M', 'E', 'S', 'A'], image: '🪑', sound: 'mesa' },
  { id: '4', word: 'FACA', letters: ['F', 'A', 'C', 'A'], image: '🔪', sound: 'faca' },
  { id: '5', word: 'PATO', letters: ['P', 'A', 'T', 'O'], image: '🦆', sound: 'pato' },
];

const PalavraMagicaScreen: React.FC = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [selectedLetters, setSelectedLetters] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [shakeAnim] = useState(new Animated.Value(0));
  const { playSound, playNarration } = useAudio();

  const currentWord = words[currentWordIndex];
  const isComplete = selectedLetters.length === currentWord.letters.length;

  useEffect(() => {
    playNarration(`Vamos formar a palavra ${currentWord.word}!`);
    setSelectedLetters([]);
    setShowResult(false);
  }, [currentWordIndex]);

  const handleLetterPress = async (letter: string, index: number) => {
    if (selectedLetters.length < currentWord.letters.length) {
      const newSelected = [...selectedLetters, letter];
      setSelectedLetters(newSelected);
      await playSound('click');

      if (newSelected.length === currentWord.letters.length) {
        checkWord();
      }
    }
  };

  const checkWord = async () => {
    const formedWord = selectedLetters.join('');
    const isCorrect = formedWord === currentWord.word;

    if (isCorrect) {
      setScore(score + 10);
      await playSound('correct');
      setShowResult(true);
      playNarration(`Parabéns! Você formou ${currentWord.word}!`);
    } else {
      await playSound('incorrect');
      shakeAnimation();
      playNarration('Ops! Tente novamente.');
      setSelectedLetters([]);
    }
  };

  const shakeAnimation = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleNext = async () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
      await playSound('success');
    } else {
      Alert.alert(
        'Parabéns!',
        `Você completou todas as palavras! Pontuação: ${score}`,
        [{ text: 'OK', onPress: () => setCurrentWordIndex(0) }]
      );
    }
  };

  const handleReset = async () => {
    setSelectedLetters([]);
    setShowResult(false);
    await playSound('click');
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
          {currentWordIndex + 1} de {words.length}
        </Text>
      </View>

      {/* Conteúdo principal */}
      <View style={styles.content}>
        {/* Palavra formada */}
        <Animated.View
          style={[
            styles.wordContainer,
            { transform: [{ translateX: shakeAnim }] },
          ]}
        >
          <Text style={styles.wordText}>
            {selectedLetters.join(' ') || '_ _ _ _'}
          </Text>
        </Animated.View>

        {/* Imagem da palavra */}
        <View style={styles.imageContainer}>
          <Text style={styles.imageText}>{currentWord.image}</Text>
          {showResult && (
            <Text style={styles.correctText}>✓ Correto!</Text>
          )}
        </View>

        {/* Letras disponíveis */}
        <View style={styles.lettersContainer}>
          <Text style={styles.instructionsText}>
            Toque nas letras para formar a palavra:
          </Text>
          <View style={styles.lettersGrid}>
            {currentWord.letters.map((letter, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.letterButton,
                  selectedLetters.includes(letter) && styles.selectedLetter,
                ]}
                onPress={() => handleLetterPress(letter, index)}
                disabled={selectedLetters.includes(letter)}
              >
                <Text style={styles.letterText}>{letter}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Controles */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={handleReset}
        >
          <Ionicons name="refresh" size={24} color="#FFFFFF" />
          <Text style={styles.controlButtonText}>Recomeçar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, !isComplete && styles.disabledButton]}
          onPress={handleNext}
          disabled={!isComplete}
        >
          <Text style={styles.controlButtonText}>Próxima</Text>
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
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  wordContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  wordText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2C3E50',
    letterSpacing: 10,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  imageText: {
    fontSize: 100,
    marginBottom: 10,
  },
  correctText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  lettersContainer: {
    flex: 1,
  },
  instructionsText: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    marginBottom: 20,
  },
  lettersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
  },
  letterButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#45B7D1',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  selectedLetter: {
    backgroundColor: '#96CEB4',
    opacity: 0.7,
  },
  letterText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  controlButton: {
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
  controlButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 5,
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default PalavraMagicaScreen; 