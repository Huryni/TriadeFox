import React, { createContext, useContext, useState } from 'react';
import * as Speech from 'expo-speech';

interface AudioContextType {
  playSound: (soundName: string) => Promise<void>;
  playNarration: (text: string) => Promise<void>;
  isPlaying: boolean;
  stopAudio: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio deve ser usado dentro de um AudioProvider');
  }
  return context;
};

interface AudioProviderProps {
  children: React.ReactNode;
}

const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const playSound = async (soundName: string) => {
    try {
      setIsPlaying(true);

      // Usar TTS para simular diferentes sons
      let soundText = '';
      let pitch = 1.0;
      let rate = 0.8;

      switch (soundName) {
        case 'click':
          soundText = 'click';
          pitch = 1.2;
          rate = 0.6;
          break;
        case 'success':
          soundText = 'ding';
          pitch = 1.5;
          rate = 0.5;
          break;
        case 'error':
          soundText = 'erro';
          pitch = 0.8;
          rate = 0.7;
          break;
        case 'letter':
          soundText = 'letra';
          pitch = 1.3;
          rate = 0.6;
          break;
        case 'word':
          soundText = 'palavra';
          pitch = 1.1;
          rate = 0.7;
          break;
        default:
          soundText = soundName;
          pitch = 1.0;
          rate = 0.8;
      }

      // Usar TTS para tocar o som
      await Speech.speak(soundText, {
        language: 'pt-BR',
        pitch: pitch,
        rate: rate,
        onDone: () => {
          setIsPlaying(false);
        },
        onError: (error) => {
          console.error('Erro ao tocar som:', error);
          setIsPlaying(false);
        },
      });

    } catch (error) {
      console.error('Erro ao tocar som:', error);
      setIsPlaying(false);
    }
  };

  const playNarration = async (text: string) => {
    try {
      setIsPlaying(true);
      
      // Usar TTS para narração
      await Speech.speak(text, {
        language: 'pt-BR',
        pitch: 1.0,
        rate: 0.7,
        onDone: () => {
          setIsPlaying(false);
        },
        onError: (error) => {
          console.error('Erro na narração:', error);
          setIsPlaying(false);
        },
      });
      
    } catch (error) {
      console.error('Erro na narração:', error);
      setIsPlaying(false);
    }
  };

  const stopAudio = async () => {
    try {
      Speech.stop();
      setIsPlaying(false);
    } catch (error) {
      console.error('Erro ao parar áudio:', error);
    }
  };

  const value = {
    playSound,
    playNarration,
    isPlaying,
    stopAudio,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};

export default AudioProvider; 