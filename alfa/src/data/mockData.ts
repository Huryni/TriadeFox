// Dados mock para simular o backend

export interface User {
  id: string;
  name: string;
  level: number;
  totalPoints: number;
  gamesPlayed: number;
  daysStreak: number;
  achievements: number;
  currentMission: string;
  missionProgress: number;
}

export interface Letter {
  id: string;
  letter: string;
  sound: string;
  word: string;
  image: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Word {
  id: string;
  word: string;
  letters: string[];
  image: string;
  sound: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface SoundGame {
  id: string;
  sound: string;
  letter: string;
  word: string;
  image: string;
  options: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  level: 'easy' | 'medium' | 'hard';
  icon: string;
  color: string;
  completed: boolean;
  stars: number;
  requiredLevel: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  date?: string;
  points: number;
}

// Dados mock do usuário
export const mockUser: User = {
  id: '1',
  name: 'Joãozinho',
  level: 3,
  totalPoints: 150,
  gamesPlayed: 25,
  daysStreak: 7,
  achievements: 8,
  currentMission: 'Aprenda o som da letra B',
  missionProgress: 60,
};

// Dados mock das letras
export const mockLetters: Letter[] = [
  { id: '1', letter: 'A', sound: 'a', word: 'Abelha', image: '🐝', difficulty: 'easy' },
  { id: '2', letter: 'B', sound: 'b', word: 'Bola', image: '⚽', difficulty: 'easy' },
  { id: '3', letter: 'C', sound: 'c', word: 'Casa', image: '🏠', difficulty: 'easy' },
  { id: '4', letter: 'D', sound: 'd', word: 'Dado', image: '🎲', difficulty: 'easy' },
  { id: '5', letter: 'E', sound: 'e', word: 'Estrela', image: '⭐', difficulty: 'easy' },
  { id: '6', letter: 'F', sound: 'f', word: 'Flor', image: '🌸', difficulty: 'easy' },
  { id: '7', letter: 'G', sound: 'g', word: 'Gato', image: '🐱', difficulty: 'medium' },
  { id: '8', letter: 'H', sound: 'h', word: 'Hora', image: '⏰', difficulty: 'medium' },
  { id: '9', letter: 'I', sound: 'i', word: 'Igreja', image: '⛪', difficulty: 'medium' },
  { id: '10', letter: 'J', sound: 'j', word: 'Janela', image: '🪟', difficulty: 'medium' },
];

// Dados mock das palavras
export const mockWords: Word[] = [
  { id: '1', word: 'CASA', letters: ['C', 'A', 'S', 'A'], image: '🏠', sound: 'casa', difficulty: 'easy' },
  { id: '2', word: 'BOLA', letters: ['B', 'O', 'L', 'A'], image: '⚽', sound: 'bola', difficulty: 'easy' },
  { id: '3', word: 'MESA', letters: ['M', 'E', 'S', 'A'], image: '🪑', sound: 'mesa', difficulty: 'easy' },
  { id: '4', word: 'FACA', letters: ['F', 'A', 'C', 'A'], image: '🔪', sound: 'faca', difficulty: 'medium' },
  { id: '5', word: 'PATO', letters: ['P', 'A', 'T', 'O'], image: '🦆', sound: 'pato', difficulty: 'medium' },
  { id: '6', word: 'LIVRO', letters: ['L', 'I', 'V', 'R', 'O'], image: '📚', sound: 'livro', difficulty: 'hard' },
  { id: '7', word: 'CARRO', letters: ['C', 'A', 'R', 'R', 'O'], image: '🚗', sound: 'carro', difficulty: 'hard' },
  { id: '8', word: 'ESCOLA', letters: ['E', 'S', 'C', 'O', 'L', 'A'], image: '🏫', sound: 'escola', difficulty: 'hard' },
];

// Dados mock dos jogos de som
export const mockSoundGames: SoundGame[] = [
  {
    id: '1',
    sound: 'a',
    letter: 'A',
    word: 'Abelha',
    image: '🐝',
    options: ['A', 'E', 'I', 'O'],
    difficulty: 'easy',
  },
  {
    id: '2',
    sound: 'b',
    letter: 'B',
    word: 'Bola',
    image: '⚽',
    options: ['B', 'P', 'D', 'T'],
    difficulty: 'easy',
  },
  {
    id: '3',
    sound: 'c',
    letter: 'C',
    word: 'Casa',
    image: '🏠',
    options: ['C', 'K', 'S', 'Z'],
    difficulty: 'easy',
  },
  {
    id: '4',
    sound: 'm',
    letter: 'M',
    word: 'Mesa',
    image: '🪑',
    options: ['M', 'N', 'L', 'R'],
    difficulty: 'medium',
  },
  {
    id: '5',
    sound: 'p',
    letter: 'P',
    word: 'Pato',
    image: '🦆',
    options: ['P', 'B', 'F', 'V'],
    difficulty: 'medium',
  },
];

// Dados mock dos desafios
export const mockChallenges: Challenge[] = [
  {
    id: '1',
    title: 'Sons das Vogais',
    description: 'Aprenda os sons A, E, I, O, U',
    level: 'easy',
    icon: 'volume-high',
    color: '#4ECDC4',
    completed: true,
    stars: 3,
    requiredLevel: 1,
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
    requiredLevel: 1,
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
    requiredLevel: 2,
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
    requiredLevel: 3,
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
    requiredLevel: 5,
  },
];

// Dados mock das conquistas
export const mockAchievements: Achievement[] = [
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
    points: 50,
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
    points: 100,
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
    points: 75,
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
    points: 200,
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
    points: 150,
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
    points: 100,
  },
];

// Funções mock para simular API
export const mockAPI = {
  // Usuário
  getUser: (): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockUser), 500);
    });
  },

  updateUser: (userData: Partial<User>): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ ...mockUser, ...userData }), 500);
    });
  },

  // Letras
  getLetters: (): Promise<Letter[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockLetters), 500);
    });
  },

  // Palavras
  getWords: (): Promise<Word[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockWords), 500);
    });
  },

  // Jogos de som
  getSoundGames: (): Promise<SoundGame[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockSoundGames), 500);
    });
  },

  // Desafios
  getChallenges: (): Promise<Challenge[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockChallenges), 500);
    });
  },

  // Conquistas
  getAchievements: (): Promise<Achievement[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAchievements), 500);
    });
  },

  // Progresso
  updateProgress: (gameType: string, score: number): Promise<{ success: boolean; newPoints: number }> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ success: true, newPoints: score }), 500);
    });
  },
}; 