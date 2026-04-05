import { DiaryEntry } from '@/types';

const DIARY_KEY = 'amichi-diary-entries';

export function getDiaryEntries(): DiaryEntry[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(DIARY_KEY);
  if (!data) return [];
  return JSON.parse(data) as DiaryEntry[];
}

export function addDiaryEntry(date: string, content: string): DiaryEntry {
  const entries = getDiaryEntries();
  const entry: DiaryEntry = {
    id: crypto.randomUUID(),
    date,
    content,
    createdAt: new Date().toISOString(),
  };
  entries.unshift(entry);
  localStorage.setItem(DIARY_KEY, JSON.stringify(entries));
  return entry;
}

export function deleteDiaryEntry(id: string): void {
  const entries = getDiaryEntries().filter((e) => e.id !== id);
  localStorage.setItem(DIARY_KEY, JSON.stringify(entries));
}
