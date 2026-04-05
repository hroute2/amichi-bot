'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts';
import { MonthlyRhythm } from '@/types';
import { rhythmLabels } from '@/data/rhythm';

export default function MonthlyRhythmChart({
  data,
  currentMonth,
}: {
  data: MonthlyRhythm[];
  currentMonth: number;
}) {
  const chartData = data.map((d) => ({
    ...d,
    name: `${d.month}月`,
    fill: rhythmLabels[d.label]?.color ?? '#d1d5db',
  }));

  return (
    <div>
      <div className="w-full h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 5, bottom: 0, left: -20 }}>
            <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#9ca3af' }} />
            <YAxis domain={[0, 10]} tick={{ fontSize: 9, fill: '#9ca3af' }} />
            <Bar dataKey="score" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.fill}
                  opacity={entry.month === currentMonth ? 1 : 0.6}
                  stroke={entry.month === currentMonth ? '#ec4899' : 'none'}
                  strokeWidth={entry.month === currentMonth ? 2 : 0}
                />
              ))}
              <LabelList
                dataKey="label"
                position="top"
                style={{ fontSize: 8, fill: '#6b7280' }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 月別リズム一覧 */}
      <div className="grid grid-cols-4 gap-1.5 mt-3">
        {data.map((d) => {
          const info = rhythmLabels[d.label];
          const isCurrent = d.month === currentMonth;
          return (
            <div
              key={d.month}
              className={`text-center p-1.5 rounded-lg text-xs ${
                isCurrent
                  ? 'bg-pink-100 border border-pink-300'
                  : 'bg-gray-50'
              }`}
            >
              <p className="text-gray-500">{d.month}月</p>
              <p className="font-semibold" style={{ color: info?.color }}>
                {info?.emoji} {d.label}
              </p>
              <p className="text-gray-400">{d.score}</p>
              {d.note && (
                <p className="text-[10px] text-yellow-600 mt-0.5">{d.note}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
