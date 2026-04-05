import Link from 'next/link';
import { profile } from '@/data/personality';
import { monthlyRhythms2026, yearlyRhythm, rhythmLabels } from '@/data/rhythm';

export default function Home() {
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const rhythm = monthlyRhythms2026.find((r) => r.month === currentMonth);
  const rhythmInfo = rhythm ? rhythmLabels[rhythm.label] : null;

  return (
    <div className="space-y-4">
      {/* プロフィールサマリー */}
      <div className="card text-center">
        <p className="text-2xl mb-1">🐯</p>
        <h2 className="text-lg font-bold text-gray-700">{profile.name}</h2>
        <p className="text-sm text-gray-500">
          {profile.classification60} / {profile.classification3}
        </p>
        <div className="mt-2 flex justify-center gap-3 text-xs">
          <span className="bg-pink-100 text-pink-500 px-2 py-1 rounded-full">
            レール: {profile.rail}
          </span>
          <span className="bg-lavender-100 text-lavender-400 px-2 py-1 rounded-full">
            エネルギー: {profile.energy.score}/{profile.energy.total}
          </span>
        </div>
      </div>

      {/* 今月のリズム */}
      {rhythm && (
        <Link href="/rhythm" className="block">
          <div className="card bg-gradient-to-br from-pink-50 to-lavender-50 border border-pink-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">
                  {currentMonth}月のリズム
                </p>
                <p className="text-2xl font-bold text-gray-700">
                  {rhythmInfo?.emoji} {rhythm.label}
                </p>
                {rhythm.note && (
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full mt-1 inline-block">
                    {rhythm.note}
                  </span>
                )}
              </div>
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
            <div className="mt-2 text-xs text-gray-500">
              年リズム: {yearlyRhythm.label}（{yearlyRhythm.description}）
            </div>
          </div>
        </Link>
      )}

      {/* クイックリンク */}
      <div className="grid grid-cols-2 gap-3">
        <Link href="/diagnosis" className="card hover:shadow-md transition-shadow text-center">
          <span className="text-3xl block mb-2">🔍</span>
          <p className="text-sm font-semibold text-gray-700">診断結果</p>
          <p className="text-xs text-gray-400 mt-1">わたしの個性を見る</p>
        </Link>
        <Link href="/chat" className="card hover:shadow-md transition-shadow text-center">
          <span className="text-3xl block mb-2">💬</span>
          <p className="text-sm font-semibold text-gray-700">AI相談</p>
          <p className="text-xs text-gray-400 mt-1">悩みを相談する</p>
        </Link>
        <Link href="/rhythm" className="card hover:shadow-md transition-shadow text-center">
          <span className="text-3xl block mb-2">📊</span>
          <p className="text-sm font-semibold text-gray-700">リズム</p>
          <p className="text-xs text-gray-400 mt-1">運気の流れを見る</p>
        </Link>
        <Link href="/diary" className="card hover:shadow-md transition-shadow text-center">
          <span className="text-3xl block mb-2">📝</span>
          <p className="text-sm font-semibold text-gray-700">日記</p>
          <p className="text-xs text-gray-400 mt-1">気づきを記録する</p>
        </Link>
      </div>
    </div>
  );
}
