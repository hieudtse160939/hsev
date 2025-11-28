
// Define Chat Types
export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

// Define Vocabulary Types
export interface VocabCard {
  word: string;
  partOfSpeech: string;
  definition: string;
  translation: string; // Vietnamese translation
  example: string;
}

// Define Grammar Types
export interface GrammarAnalysis {
  correctedText: string;
  explanation: string;
  errorsFound: boolean;
}

// Define Pronunciation Types
export interface PronunciationAnalysis {
  score: number;
  feedback: string;
  mispronouncedWords: string[];
  tips: string[];
}

// Browser Speech Recognition Types
export interface IWindow extends Window {
  webkitSpeechRecognition: any;
  SpeechRecognition: any;
}

// Navigation Enum
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  VOCABULARY = 'VOCABULARY',
  GRAMMAR = 'GRAMMAR',
  PRONUNCIATION = 'PRONUNCIATION'
}

// User Authentication Types
export interface User {
  username: string;
  name: string;
}
