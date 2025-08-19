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

interface SoundGame {
  id: string;
  sound: string;
  letter: string;
  word: string;
  image: string;
  options: string[];
}

const soundGames: SoundGame[] = [
  {
    id: '1',
    sound: 'a',
    letter: 'A',
    word: 'Abelha',
    image: '🐝',
    options: ['A', 'E', 'I', 'O'],
  },
  {
    id: '2',
    sound: 'b',
    letter: 'B',
    word: 'Bola',
    image: '⚽',
    options: ['B', 'P', 'D', 'T'],
  },
  {
    id: '3',
    sound: 'c',
    letter: 'C',
    word: 'Casa',
    image: '🏠',
    options: ['C', 'K', 'S', 'Z'],
  },
  {
    id: '4',
    sound: 'm',
    letter: 'M',
    word: 'Mesa',
    image: '🪑',
    options: ['M', 'N', 'L', 'R'],
  },
  {
    id: '5',
    sound: 'p',
    letter: 'P',
    word: 'Pato',
    image: '🦆',
    options: ['P', 'B', 'F', 'V'],
  },
];

const JogoSomScreen: React.FC = () => {
  const [currentGameIndex, setCurrentGameIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [shakeAnim] = useState(new Animated.Value(0));
  const { playSound, playNarration } = useAudio();

  const currentGame = soundGames[currentGameIndex];

  useEffect(() => {
    playNarration(`Ouça o som e escolha a letra correta!`);
    setSelectedAnswer(null);
    setShowResult(false);
  }, [currentGameIndex]);

  const handlePlaySound = async () => {
    await playSound('click');
    playNarration(`O som é: ${currentGame.sound}`);
  };

  const handleAnswerSelect = async (answer: string) => {
    setSelectedAnswer(answer);
    await playSound('click');

    const isCorrect = answer === currentGame.letter;
    
    if (isCorrect) {
      setScore(score + 10);
      await playSound('correct');
      setShowResult(true);
      playNarration(`Parabéns! A letra ${currentGame.letter} faz o som ${currentGame.sound}!`);
    } else {
      await playSound('incorrect');
      shakeAnimation();
      playNarration(`Ops! Tente novamente. A letra ${currentGame.letter} faz o som ${currentGame.sound}.`);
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
    if (currentGameIndex < soundGames.length - 1) {
      setCurrentGameIndex(currentGameIndex + 1);
      await playSound('success');
    } else {
      Alert.alert(
        'Parabéns!',
        `Você completou todos os sons! Pontuação: ${score}`,
        [{ text: 'OK', onPress: () => setCurrentGameIndex(0) }]
      );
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
          {currentGameIndex + 1} de {soundGames.length}
        </Text>
      </View>

      {/* Conteúdo principal */}
      <View style={styles.content}>
        {/* Instruções */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsText}>
            Ouça o som e escolha a letra correta!
          </Text>
        </View>

        {/* Botão de som */}
        <TouchableOpacity
          style={styles.soundButton}
          onPress={handlePlaySound}
          activeOpacity={0.8}
        >
          <Ionicons name="volume-high" size={40} color="#FFFFFF" />
          <Text style={styles.soundButtonText}>Tocar Som</Text>
        </TouchableOpacity>

        {/* Imagem da palavra */}
        <View style={styles.imageContainer}>
          <Text style={styles.imageText}>{currentGame.image}</Text>
          {showResult && (
            <Text style={styles.wordText}>{currentGame.word}</Text>
          )}
        </View>

        {/* Opções de resposta */}
        <Animated.View
          style={[
            styles.optionsContainer,
            { transform: [{ translateX: shakeAnim }] },
          ]}
        >
          <Text style={styles.optionsTitle}>Escolha a letra:</Text>
          <View style={styles.optionsGrid}>
            {currentGame.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionButton,
                  selectedAnswer === option && styles.selectedOption,
                  selectedAnswer === option && 
                    option === currentGame.letter && 
                    styles.correctOption,
                  selectedAnswer === option && 
                    option !== currentGame.letter && 
                    styles.incorrectOption,
                ]}
                onPress={() => handleAnswerSelect(option)}
                disabled={selectedAnswer !== null}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Resultado */}
        {showResult && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultText}>
              {selectedAnswer === currentGame.letter ? '✓ Correto!' : '✗ Incorreto'}
            </Text>
            <Text style={styles.explanationText}>
              A letra {currentGame.letter} faz o som "{currentGame.sound}"
            </Text>
          </View>
        )}
      </View>

      {/* Navegação */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[styles.navButton, !showResult && styles.disabledButton]}
          onPress={handleNext}
          disabled={!showResult}
        >
          <Text style={styles.navButtonText}>Próximo</Text>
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
  instructionsContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  instructionsText: {
    fontSize: 18,
    color: '#2C3E50',
    textAlign: 'center',
    fontWeight: '500',
  },
  soundButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4ECDC4',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  soundButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  imageText: {
    fontSize: 80,
    marginBottom: 10,
  },
  wordText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  optionsContainer: {
    flex: 1,
  },
  optionsTitle: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    marginBottom: 20,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
  },
  optionButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#45B7D1',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  selectedOption: {
    backgroundColor: '#96CEB4',
  },
  correctOption: {
    backgroundColor: '#4ECDC4',
  },
  incorrectOption: {
    backgroundColor: '#FF6B6B',
  },
  optionText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  resultText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
  },
  explanationText: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  navigationContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 30,
    paddingVertical: 15,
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
    marginRight: 5,
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default JogoSomScreen; 