import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAudio } from '../contexts/AudioContext';

const { width, height } = Dimensions.get('window');

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  date?: string;
}

const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Primeiros Passos',
    description: 'Complete 5 letras',
    icon: 'footsteps',
    color: '#4ECDC4',
    unlocked: true,
    progress: 5,
    maxProgress: 5,
    date: '2024-01-15',
  },
  {
    id: '2',
    title: 'Leitor Iniciante',
    description: 'Forme 10 palavras',
    icon: 'book',
    color: '#45B7D1',
    unlocked: true,
    progress: 10,
    maxProgress: 10,
    date: '2024-01-20',
  },
  {
    id: '3',
    title: 'Detetive de Sons',
    description: 'Acerte 20 sons',
    icon: 'ear',
    color: '#96CEB4',
    unlocked: false,
    progress: 15,
    maxProgress: 20,
  },
  {
    id: '4',
    title: 'Mestre das Letras',
    description: 'Complete todas as letras do alfabeto',
    icon: 'school',
    color: '#FFEAA7',
    unlocked: false,
    progress: 6,
    maxProgress: 26,
  },
  {
    id: '5',
    title: 'Campeão dos Desafios',
    description: 'Complete 5 desafios',
    icon: 'trophy',
    color: '#FF6B6B',
    unlocked: false,
    progress: 2,
    maxProgress: 5,
  },
  {
    id: '6',
    title: 'Estudioso Dedicado',
    description: 'Use o app por 7 dias seguidos',
    icon: 'calendar',
    color: '#A8E6CF',
    unlocked: false,
    progress: 3,
    maxProgress: 7,
  },
];

const ConquistasScreen: React.FC = () => {
  const { playNarration } = useAudio();

  useEffect(() => {
    playNarration('Veja suas conquistas e medalhas!');
  }, []);

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Minhas Conquistas</Text>
        <View style={styles.statsContainer}>
          <Ionicons name="medal" size={24} color="#FFD700" />
          <Text style={styles.statsText}>{unlockedCount}/{totalCount}</Text>
        </View>
      </View>

      {/* Progresso geral */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressTitle}>Progresso Geral</Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${(unlockedCount / totalCount) * 100}%` }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>
          {Math.round((unlockedCount / totalCount) * 100)}% das conquistas desbloqueadas
        </Text>
      </View>

      {/* Lista de conquistas */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {achievements.map((achievement) => (
          <View key={achievement.id} style={styles.achievementCard}>
            <View style={styles.achievementHeader}>
              <View style={[
                styles.iconContainer,
                { backgroundColor: achievement.color },
                !achievement.unlocked && styles.lockedIcon,
              ]}>
                <Ionicons 
                  name={achievement.icon as any} 
                  size={32} 
                  color={achievement.unlocked ? "#FFFFFF" : "#CCCCCC"} 
                />
              </View>
              <View style={styles.achievementInfo}>
                <Text style={[
                  styles.achievementTitle,
                  !achievement.unlocked && styles.lockedText,
                ]}>
                  {achievement.title}
                </Text>
                <Text style={[
                  styles.achievementDescription,
                  !achievement.unlocked && styles.lockedText,
                ]}>
                  {achievement.description}
                </Text>
                {achievement.unlocked && achievement.date && (
                  <Text style={styles.achievementDate}>
                    Desbloqueado em {achievement.date}
                  </Text>
                )}
              </View>
              <View style={styles.statusContainer}>
                {achievement.unlocked ? (
                  <Ionicons name="checkmark-circle" size={32} color="#4ECDC4" />
                ) : (
                  <Ionicons name="lock-closed" size={32} color="#CCCCCC" />
                )}
              </View>
            </View>
            
            {/* Barra de progresso */}
            <View style={styles.achievementProgress}>
              <View style={styles.progressBarSmall}>
                <View 
                  style={[
                    styles.progressFillSmall,
                    { 
                      width: `${(achievement.progress / achievement.maxProgress) * 100}%`,
                      backgroundColor: achievement.unlocked ? achievement.color : '#CCCCCC',
                    }
                  ]} 
                />
              </View>
              <Text style={styles.progressTextSmall}>
                {achievement.progress}/{achievement.maxProgress}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Resumo de pontos */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryItem}>
          <Ionicons name="star" size={24} color="#FFD700" />
          <Text style={styles.summaryText}>Total de Pontos: 150</Text>
        </View>
        <View style={styles.summaryItem}>
          <Ionicons name="trophy" size={24} color="#FF6B6B" />
          <Text style={styles.summaryText}>Nível: 3</Text>
        </View>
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
  progressContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    margin: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  achievementCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  lockedIcon: {
    backgroundColor: '#F0F0F0',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 5,
  },
  achievementDate: {
    fontSize: 12,
    color: '#4ECDC4',
    fontStyle: 'italic',
  },
  lockedText: {
    color: '#CCCCCC',
  },
  statusContainer: {
    alignItems: 'center',
  },
  achievementProgress: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarSmall: {
    flex: 1,
    height: 6,
    backgroundColor: '#E5E5EA',
    borderRadius: 3,
    marginRight: 10,
  },
  progressFillSmall: {
    height: '100%',
    borderRadius: 3,
  },
  progressTextSmall: {
    fontSize: 12,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  summaryContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    margin: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 16,
    color: '#2C3E50',
    marginLeft: 10,
    fontWeight: '500',
  },
});

export default ConquistasScreen; 