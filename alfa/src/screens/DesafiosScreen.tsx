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

interface Challenge {
  id: string;
  title: string;
  description: string;
  level: 'easy' | 'medium' | 'hard';
  icon: string;
  color: string;
  completed: boolean;
  stars: number;
}

const challenges: Challenge[] = [
  {
    id: '1',
    title: 'Sons das Vogais',
    description: 'Aprenda os sons A, E, I, O, U',
    level: 'easy',
    icon: 'volume-high',
    color: '#4ECDC4',
    completed: true,
    stars: 3,
  },
  {
    id: '2',
    title: 'Consoantes Básicas',
    description: 'M, P, T, D, N, L',
    level: 'easy',
    icon: 'text',
    color: '#45B7D1',
    completed: true,
    stars: 2,
  },
  {
    id: '3',
    title: 'Palavras Simples',
    description: 'Forme palavras de 3 letras',
    level: 'medium',
    icon: 'sparkles',
    color: '#96CEB4',
    completed: false,
    stars: 0,
  },
  {
    id: '4',
    title: 'Frases Curtas',
    description: 'Leia frases simples',
    level: 'medium',
    icon: 'book',
    color: '#FFEAA7',
    completed: false,
    stars: 0,
  },
  {
    id: '5',
    title: 'História Completa',
    description: 'Leia uma história inteira',
    level: 'hard',
    icon: 'library',
    color: '#FF6B6B',
    completed: false,
    stars: 0,
  },
];

const DesafiosScreen: React.FC = () => {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [scaleAnim] = useState(new Animated.Value(1));
  const { playSound, playNarration } = useAudio();

  useEffect(() => {
    playNarration('Escolha um desafio para começar!');
  }, []);

  const handleChallengePress = async (challenge: Challenge) => {
    if (!challenge.completed) {
      setSelectedChallenge(challenge);
      await playSound('click');
      playNarration(`Vamos começar o desafio: ${challenge.title}`);
    } else {
      await playSound('success');
      Alert.alert(
        'Desafio Concluído!',
        `Você já completou este desafio com ${challenge.stars} estrelas!`,
        [{ text: 'OK' }]
      );
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'easy':
        return '#4ECDC4';
      case 'medium':
        return '#FFA726';
      case 'hard':
        return '#FF6B6B';
      default:
        return '#7F8C8D';
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case 'easy':
        return 'Fácil';
      case 'medium':
        return 'Médio';
      case 'hard':
        return 'Difícil';
      default:
        return 'Desconhecido';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Desafios</Text>
        <View style={styles.statsContainer}>
          <Ionicons name="trophy" size={24} color="#FFD700" />
          <Text style={styles.statsText}>2/5 Concluídos</Text>
        </View>
      </View>

      {/* Lista de desafios */}
      <View style={styles.content}>
        {challenges.map((challenge) => (
          <Animated.View
            key={challenge.id}
            style={[
              styles.challengeCard,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.challengeButton,
                { backgroundColor: challenge.color },
                challenge.completed && styles.completedChallenge,
              ]}
              onPress={() => handleChallengePress(challenge)}
              activeOpacity={0.8}
            >
              <View style={styles.challengeHeader}>
                <View style={styles.iconContainer}>
                  <Ionicons name={challenge.icon as any} size={32} color="#FFFFFF" />
                </View>
                <View style={styles.challengeInfo}>
                  <Text style={styles.challengeTitle}>{challenge.title}</Text>
                  <Text style={styles.challengeDescription}>
                    {challenge.description}
                  </Text>
                  <View style={styles.levelContainer}>
                    <View
                      style={[
                        styles.levelBadge,
                        { backgroundColor: getLevelColor(challenge.level) },
                      ]}
                    >
                      <Text style={styles.levelText}>
                        {getLevelText(challenge.level)}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.statusContainer}>
                  {challenge.completed ? (
                    <View style={styles.starsContainer}>
                      {[1, 2, 3].map((star) => (
                        <Ionicons
                          key={star}
                          name={star <= challenge.stars ? 'star' : 'star-outline'}
                          size={20}
                          color="#FFD700"
                        />
                      ))}
                    </View>
                  ) : (
                    <Ionicons name="lock-open" size={24} color="#FFFFFF" />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      {/* Progresso geral */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressTitle}>Seu Progresso</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '40%' }]} />
        </View>
        <Text style={styles.progressText}>40% dos desafios concluídos</Text>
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsText: {
    fontSize: 16,
    color: '#7F8C8D',
    marginLeft: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  challengeCard: {
    marginBottom: 15,
  },
  challengeButton: {
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  completedChallenge: {
    opacity: 0.8,
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  challengeDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 8,
  },
  levelContainer: {
    flexDirection: 'row',
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statusContainer: {
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
  },
  progressContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E5EA',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
  },
});

export default DesafiosScreen; 