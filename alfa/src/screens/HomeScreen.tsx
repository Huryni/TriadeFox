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
import GameButton from '../components/GameButton';
import { useAudio } from '../contexts/AudioContext';

const { width, height } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const { playNarration } = useAudio();
  const bounceAnim = new Animated.Value(0);

  useEffect(() => {
    // Animação de boas-vindas
    Animated.sequence([
      Animated.timing(bounceAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(bounceAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    // Narração de boas-vindas
    playNarration('Olá! Bem-vindo ao Alfa! Vamos aprender juntos?');
  }, []);

  const handleGamePress = (gameName: string) => {
    playNarration(`Vamos jogar ${gameName}!`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header com mascote */}
        <View style={styles.header}>
          <Animated.View
            style={[
              styles.mascotContainer,
              {
                transform: [
                  {
                    translateY: bounceAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -20],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.mascot}>
              <Ionicons name="school" size={60} color="#FFD93D" />
            </View>
            <Text style={styles.welcomeText}>Olá, Amigo!</Text>
            <Text style={styles.subtitleText}>Vamos aprender juntos?</Text>
          </Animated.View>
        </View>

        {/* Menu de jogos */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuTitle}>Escolha um jogo:</Text>
          
          <View style={styles.buttonGrid}>
            <GameButton
              title="Letra por Letra"
              icon="text"
              onPress={() => handleGamePress('Letra por Letra')}
              color="#4ECDC4"
              size="medium"
            />
            
            <GameButton
              title="Palavra Mágica"
              icon="sparkles"
              onPress={() => handleGamePress('Palavra Mágica')}
              color="#45B7D1"
              size="medium"
            />
            
            <GameButton
              title="Desafios"
              icon="trophy"
              onPress={() => handleGamePress('Desafios')}
              color="#96CEB4"
              size="medium"
            />
            
            <GameButton
              title="Jogo do Som"
              icon="musical-notes"
              onPress={() => handleGamePress('Jogo do Som')}
              color="#FFEAA7"
              size="medium"
            />
          </View>

          {/* Missão do dia */}
          <View style={styles.missionContainer}>
            <View style={styles.missionHeader}>
              <Ionicons name="flag" size={24} color="#FF6B6B" />
              <Text style={styles.missionTitle}>Missão do Dia</Text>
            </View>
            <Text style={styles.missionText}>
              Hoje você precisa aprender o som da letra B!
            </Text>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '60%' }]} />
              </View>
              <Text style={styles.progressText}>60% completo</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  mascotContainer: {
    alignItems: 'center',
  },
  mascot: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFE66D',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  subtitleText: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  menuTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  missionContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  missionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  missionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginLeft: 8,
  },
  missionText: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 15,
    lineHeight: 20,
  },
  progressContainer: {
    alignItems: 'center',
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
    fontSize: 12,
    color: '#7F8C8D',
    fontWeight: '500',
  },
});

export default HomeScreen; 