export interface MonthlyRhythm {
  month: number;
  label: string;
  score: number;
  note?: string;
}

export interface YearlyForecast {
  year: number;
  rhythmLabel: string;
  keyword: string;
  summary: string;
  rhythmDescription: string;
  details: {
    総合: string;
    ラブ: string;
    ビジネス: string;
    マネー: string;
    ヘルス: string;
  };
}

export interface AbilityDimension {
  name: string;
  value: number;
}

export interface DiaryEntry {
  id: string;
  date: string;
  content: string;
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface PersonalityProfile {
  name: string;
  birthDate: string;
  classification3: string;
  classification12: string;
  classification60: string;
  surface: { character: string; description: string };
  will: { character: string; percentage: string; description: string };
  hope: { character: string; percentage: string; description: string };
  energy: { score: number; total: number; type: string };
  rhythmEssence: string;
  rail: string;
  workRole: string;
  thinkingType: string;
  motivationType: string;
  brainType: string;
  essenceDescription: string;
  personalityKeyword: string;
  featureSummary: string[];
}
