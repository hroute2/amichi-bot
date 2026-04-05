'use client';

import { useState, useEffect } from 'react';
import { DiaryEntry } from '@/types';
import { getDiaryEntries, addDiaryEntry, deleteDiaryEntry } from '@/lib/localStorage';

export default function DiaryPage() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [content, setContent] = useState('');
  const [date, setDate] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setEntries(getDiaryEntries());
    setDate(new Date().toISOString().split('T')[0]);
    setLoaded(true);
  }, []);

  function handleSave() {
    if (!content.trim()) return;
    const entry = addDiaryEntry(date, content.trim());
    setEntries([entry, ...entries]);
    setContent('');
  }

  function handleDelete(id: string) {
    deleteDiaryEntry(id);
    setEntries(entries.filter((e) => e.id !== id));
  }

  if (!loaded) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        読み込み中...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-700">日記・メモ</h2>

      {/* 入力エリア */}
      <div className="card space-y-3">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-300"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="今日の気づきや振り返りを書いてみよう..."
          rows={4}
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-300 resize-none"
        />
        <button
          onClick={handleSave}
          disabled={!content.trim()}
          className="w-full bg-pink-400 text-white rounded-full py-2.5 text-sm font-medium disabled:opacity-40 hover:bg-pink-500 transition-colors"
        >
          保存する
        </button>
      </div>

      {/* 一覧 */}
      {entries.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-3xl mb-2">📝</p>
          <p className="text-sm text-gray-400">まだ日記がありません</p>
        </div>
      ) : (
        <div className="space-y-2">
          {entries.map((entry) => (
            <div key={entry.id} className="card">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-pink-500 font-medium">
                  {entry.date}
                </p>
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="text-xs text-gray-300 hover:text-red-400 transition-colors"
                >
                  削除
                </button>
              </div>
              <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                {entry.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
