import { monthlyRhythms2026, rhythmLabels } from '@/data/rhythm';
import { MonthlyRhythm } from '@/types';

export function getCurrentMonthRhythm(): MonthlyRhythm {
  const currentMonth = new Date().getMonth() + 1;
  return (
    monthlyRhythms2026.find((r) => r.month === currentMonth) ??
    monthlyRhythms2026[0]
  );
}

export function getScoreColor(score: number): string {
  if (score >= 8) return '#f9a8d4';
  if (score >= 6) return '#c4b5fd';
  if (score >= 4) return '#93c5fd';
  if (score >= 2) return '#fde68a';
  return '#fca5a5';
}

export function getScoreGradient(score: number): string {
  if (score >= 8) return 'from-pink-200 to-pink-300';
  if (score >= 6) return 'from-purple-200 to-purple-300';
  if (score >= 4) return 'from-blue-200 to-blue-300';
  if (score >= 2) return 'from-yellow-200 to-yellow-300';
  return 'from-red-200 to-red-300';
}

export function getRhythmInfo(label: string) {
  return rhythmLabels[label] ?? { emoji: '✨', color: '#d1d5db' };
}
