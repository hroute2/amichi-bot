import { MonthlyRhythm } from '@/types';

export const monthlyRhythms2026: MonthlyRhythm[] = [
  { month: 1, label: '完結', score: 10 },
  { month: 2, label: '整理', score: 3 },
  { month: 3, label: '学習', score: 6 },
  { month: 4, label: '活動', score: 5 },
  { month: 5, label: '浪費', score: 2 },
  { month: 6, label: '調整', score: 4 },
  { month: 7, label: '焦燥', score: 1 },
  { month: 8, label: '投資', score: 8, note: '空亡' },
  { month: 9, label: '成果', score: 9 },
  { month: 10, label: '転換', score: 7, note: '黄金期' },
  { month: 11, label: '完結', score: 10, note: '黄金期' },
  { month: 12, label: '整理', score: 3, note: '黄金期' },
];

export const yearlyRhythm = {
  year: 2026,
  label: '投資',
  score: 8,
  description: '人の縁に感謝し、人脈の基礎を作る年',
  keyword: '金は天下の回りもの',
  大運: {
    period: '19歳〜28歳',
    label: '活動',
    description:
      '努力を持って運を掴み取る10年、物事を最後までやり抜く力が高まるとき。じっと我慢して乗り切る、真の粘り強さを発揮、それにはいかなる状況にもマイペースを崩さないことがポイント！！スタートダッシュはしなくとも、自分を信じてブレずに前進すれば、1位ゴールも可能。独立心も旺盛になるのも、大運の特徴。',
  },
};

export const rhythmLabels: Record<string, { emoji: string; color: string }> = {
  完結: { emoji: '🏆', color: '#f472b6' },
  整理: { emoji: '📋', color: '#a78bfa' },
  学習: { emoji: '📖', color: '#60a5fa' },
  活動: { emoji: '⚡', color: '#fbbf24' },
  浪費: { emoji: '💸', color: '#f87171' },
  調整: { emoji: '🔧', color: '#34d399' },
  焦燥: { emoji: '😰', color: '#fb923c' },
  投資: { emoji: '🌱', color: '#4ade80' },
  成果: { emoji: '🌸', color: '#f9a8d4' },
  転換: { emoji: '🔄', color: '#818cf8' },
};
