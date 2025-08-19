import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAudio } from '../contexts/AudioContext';

const { width, height } = Dimensions.get('window');

const PerfilScreen: React.FC = () => {
  const { playNarration } = useAudio();

  useEffect(() => {
    playNarration('Seu perfil e configurações!');
  }, []);

  const userStats = {
    name: 'Joãozinho',
    level: 3,
    totalPoints: 150,
    gamesPlayed: 25,
    daysStreak: 7,
    achievements: 8,
  };

  const settings = [
    {
      id: '1',
      title: 'Som',
      icon: 'volume-high',
      type: 'toggle',
      value: true,
    },
    {
      id: '2',
      title: 'Vibração',
      icon: 'phone-portrait',
      type: 'toggle',
      value: true,
    },
    {
      id: '3',
      title: 'Narração',
      icon: 'mic',
      type: 'toggle',
      value: true,
    },
    {
      id: '4',
      title: 'Modo Escuro',
      icon: 'moon',
      type: 'toggle',
      value: false,
    },
    {
      id: '5',
      title: 'Sobre o App',
      icon: 'information-circle',
      type: 'link',
    },
    {
      id: '6',
      title: 'Ajuda',
      icon: 'help-circle',
      type: 'link',
    },
    {
      id: '7',
      title: 'Sair',
      icon: 'log-out',
      type: 'link',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meu Perfil</Text>
        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="create" size={24} color="#4ECDC4" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Informações do usuário */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={40} color="#FFFFFF" />
            </View>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{userStats.level}</Text>
            </View>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{userStats.name}</Text>
            <Text style={styles.userLevel}>Nível {userStats.level}</Text>
            <View style={styles.pointsContainer}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={styles.pointsText}>{userStats.totalPoints} pontos</Text>
            </View>
          </View>
        </View>

        {/* Estatísticas */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Estatísticas</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Ionicons name="game-controller" size={24} color="#4ECDC4" />
              <Text style={styles.statNumber}>{userStats.gamesPlayed}</Text>
              <Text style={styles.statLabel}>Jogos</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="calendar" size={24} color="#45B7D1" />
              <Text style={styles.statNumber}>{userStats.daysStreak}</Text>
              <Text style={styles.statLabel}>Dias</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="trophy" size={24} color="#96CEB4" />
              <Text style={styles.statNumber}>{userStats.achievements}</Text>
              <Text style={styles.statLabel}>Conquistas</Text>
            </View>
          </View>
        </View>

        {/* Configurações */}
        <View style={styles.settingsContainer}>
          <Text style={styles.sectionTitle}>Configurações</Text>
          {settings.map((setting) => (
            <TouchableOpacity
              key={setting.id}
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <View style={styles.settingLeft}>
                <Ionicons name={setting.icon as any} size={24} color="#7F8C8D" />
                <Text style={styles.settingTitle}>{setting.title}</Text>
              </View>
              <View style={styles.settingRight}>
                {setting.type === 'toggle' && (
                  <Switch
                    value={setting.value}
                    onValueChange={() => {}}
                    trackColor={{ false: '#E5E5EA', true: '#4ECDC4' }}
                    thumbColor="#FFFFFF"
                  />
                )}
                {setting.type === 'link' && (
                  <Ionicons name="chevron-forward" size={20} color="#CCCCCC" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Progresso do nível */}
        <View style={styles.levelProgressContainer}>
          <Text style={styles.sectionTitle}>Progresso do Nível</Text>
          <View style={styles.levelProgress}>
            <View style={styles.levelInfo}>
              <Text style={styles.levelCurrent}>Nível {userStats.level}</Text>
              <Text style={styles.levelNext}>Nível {userStats.level + 1}</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '65%' }]} />
            </View>
            <Text style={styles.progressText}>65% completo</Text>
          </View>
        </View>

        {/* Informações do app */}
        <View style={styles.appInfoContainer}>
          <Text style={styles.appVersion}>Alfa - Alfabetização</Text>
          <Text style={styles.appVersion}>Versão 1.0.0</Text>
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
  editButton: {
    padding: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4ECDC4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  levelText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  userLevel: {
    fontSize: 16,
    color: '#7F8C8D',
    marginBottom: 8,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pointsText: {
    fontSize: 14,
    color: '#7F8C8D',
    marginLeft: 5,
  },
  statsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 2,
  },
  settingsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 16,
    color: '#2C3E50',
    marginLeft: 15,
  },
  settingRight: {
    alignItems: 'center',
  },
  levelProgressContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  levelProgress: {
    alignItems: 'center',
  },
  levelInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  levelCurrent: {
    fontSize: 14,
    color: '#4ECDC4',
    fontWeight: 'bold',
  },
  levelNext: {
    fontSize: 14,
    color: '#7F8C8D',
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
  },
  appInfoContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  appVersion: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 5,
  },
});

export default PerfilScreen; 