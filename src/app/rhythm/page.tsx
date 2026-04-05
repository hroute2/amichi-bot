'use client';

import { useState } from 'react';
import { monthlyRhythms2026, yearlyRhythm, rhythmLabels } from '@/data/rhythm';
import { forecasts } from '@/data/forecast';
import MonthlyRhythmChart from '@/components/rhythm/MonthlyRhythmChart';

const detailCategories = ['総合', 'ラブ', 'ビジネス', 'マネー', 'ヘルス'] as const;
const categoryEmojis: Record<string, string> = {
  総合: '🌟',
  ラブ: '💕',
  ビジネス: '💼',
  マネー: '💰',
  ヘルス: '🏥',
};

export default function RhythmPage() {
  const [expandedYear, setExpandedYear] = useState<number | null>(2026);
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const rhythm = monthlyRhythms2026.find((r) => r.month === currentMonth);
  const rhythmInfo = rhythm ? rhythmLabels[rhythm.label] : null;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-700">リズム</h2>

      {/* 今月のリズム */}
      {rhythm && (
        <div className="card bg-gradient-to-br from-pink-50 to-lavender-50 border border-pink-100">
          <p className="text-xs text-gray-500 mb-1">{currentMonth}月のリズム</p>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-gray-700">
              {rhythmInfo?.emoji} {rhythm.label}
            </p>
            <div className="text-right">
              <div
                className="text-3xl font-bold"
                style={{ color: rhythmInfo?.color }}
              >
                {rhythm.score}
              </div>
              <p className="text-xs text-gray-400">/ 10</p>
            </div>
          </div>
          {rhythm.note && (
            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full mt-2 inline-block">
              {rhythm.note}
            </span>
          )}
        </div>
      )}

      {/* 大運 */}
      <div className="card">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs bg-lavender-100 text-lavender-400 px-2 py-0.5 rounded-full">
            大運
          </span>
          <span className="text-sm font-bold text-gray-700">
            {yearlyRhythm.大運.period}: {yearlyRhythm.大運.label}
          </span>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">
          {yearlyRhythm.大運.description}
        </p>
      </div>

      {/* 月別リズムチャート */}
      <div className="card">
        <h3 className="font-bold text-gray-700 mb-3">2026年 月別リズム</h3>
        <MonthlyRhythmChart
          data={monthlyRhythms2026}
          currentMonth={currentMonth}
        />
      </div>

      {/* 年別予測 */}
      {forecasts.map((forecast) => (
        <div key={forecast.year} className="card">
          <button
            onClick={() =>
              setExpandedYear(
                expandedYear === forecast.year ? null : forecast.year
              )
            }
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-700">
                {forecast.year}年
              </span>
              <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full">
                {forecast.rhythmLabel}
              </span>
            </div>
            <span className="text-gray-400 text-lg">
              {expandedYear === forecast.year ? '▲' : '▼'}
            </span>
          </button>

          {expandedYear === forecast.year && (
            <div className="mt-3 space-y-3">
              <p className="text-sm text-gray-600">{forecast.summary}</p>
              <p className="text-xs text-pink-500">
                テーマ: {forecast.rhythmDescription}
              </p>
              <p className="text-xs text-gray-500">
                キーワード: 「{forecast.keyword}」
              </p>

              <div className="space-y-2 mt-3">
                {detailCategories.map((cat) => (
                  <div
                    key={cat}
                    className="bg-gray-50 rounded-lg p-3"
                  >
                    <p className="text-xs font-semibold text-gray-700 mb-1">
                      {categoryEmojis[cat]} {cat}
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {forecast.details[cat]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
