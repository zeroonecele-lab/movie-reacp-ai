
export type VoiceOption = 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';

export type AudioQuality = 'standard' | 'ultra';

export interface Tool {
  id: string;
  title: string;
  titleMy: string;
  description: string;
  descriptionMy: string;
  icon: string;
  path: string;
  category: 'voice' | 'movie' | 'script';
}

export interface UserPlan {
  name: string;
  limit: number;
  used: number;
  isPro: boolean;
}

export interface HistoryItem {
  id: string;
  type: string;
  title: string;
  content: string;
  date: string;
}
