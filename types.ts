export type System = 'metric' | 'imperial';

export interface Recommendation {
  title: string;
  text: string;
  url: string;
  color: string;
  category: string;
}

export interface BMIData {
  value: number;
  category: string;
  color: string;
  recommendation: Recommendation;
}

export interface HistoryEntry {
  id: string;
  date: string; // ISO string
  bmi: number;
  category: string;
  weight: number;
  height: number;
  system: System;
}
