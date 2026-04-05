'use client';

import { useState } from 'react';
import { profile, essenceDetail } from '@/data/personality';
import { abilities, abilityExplanations } from '@/data/ability';
import AbilityRadarChart from '@/components/diagnosis/AbilityRadarChart';

const tabs = ['本質', '対人関係', 'ライフスタイル', '仕事', '能力'] as const;
type Tab = (typeof tabs)[number];

export default function DiagnosisPage() {
  const [activeTab, setActiveTab] = useState<Tab>('本質');

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-700">診断結果</h2>

      {/* タブ */}
      <div className="flex gap-1 overflow-x-auto pb-1 -mx-1 px-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'bg-pink-400 text-white'
                : 'bg-white text-gray-500 hover:bg-pink-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* コンテンツ */}
      {activeTab === '本質' && (
        <div className="space-y-3">
          <div className="card">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">🐯</span>
              <div>
                <h3 className="font-bold text-gray-700">
                  {profile.classification60}
                </h3>
                <p className="text-xs text-gray-500">
                  3分類: {profile.classification3} / 12分類:{' '}
                  {profile.classification12}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {profile.essenceDescription}
            </p>
          </div>

          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">
              一言でいうと「{profile.personalityKeyword}」
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {essenceDetail.personality}
            </p>
          </div>

          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">表面・意思・希望</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full">
                    表面: {profile.surface.character}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {profile.surface.description}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs bg-lavender-100 text-lavender-400 px-2 py-0.5 rounded-full">
                    意思: {profile.will.character}（{profile.will.percentage}）
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {profile.will.description}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs bg-mint-100 text-green-600 px-2 py-0.5 rounded-full">
                    希望: {profile.hope.character}（{profile.hope.percentage}）
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {profile.hope.description}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">特徴まとめ</h3>
            <ul className="space-y-1.5">
              {profile.featureSummary.map((f, i) => (
                <li key={i} className="text-xs text-gray-600 flex gap-2">
                  <span className="text-pink-400 shrink-0">◇</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeTab === '対人関係' && (
        <div className="space-y-3">
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-1">対人関係の強み</h3>
            <p className="text-xs text-pink-500 mb-2">
              {essenceDetail.relations.keyword}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {essenceDetail.relations.description}
            </p>
          </div>
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">立ち位置</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {essenceDetail.relations.position}
            </p>
          </div>
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">
              得意なコミュニケーション
            </h3>
            <ul className="space-y-1.5">
              {essenceDetail.relations.communication.map((c, i) => (
                <li key={i} className="text-sm text-gray-600 flex gap-2">
                  <span className="text-lavender-400 shrink-0">■</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">仕事での役割</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {essenceDetail.relations.workRole}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'ライフスタイル' && (
        <div className="space-y-3">
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-1">
              {essenceDetail.lifestyle.rail}
            </h3>
            <p className="text-xs text-pink-500 mb-3">
              キーワード: {essenceDetail.lifestyle.keywords}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {essenceDetail.lifestyle.description}
            </p>
          </div>
        </div>
      )}

      {activeTab === '仕事' && (
        <div className="space-y-3">
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">
              あなたは「{essenceDetail.career.type}」
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {essenceDetail.career.description}
            </p>
          </div>
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">適性</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {essenceDetail.career.aptitude}
            </p>
          </div>
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-2">向いている職業</h3>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {essenceDetail.career.suitableWork}
            </p>
          </div>
        </div>
      )}

      {activeTab === '能力' && (
        <div className="space-y-3">
          <div className="card">
            <h3 className="font-bold text-gray-700 mb-3">能力グラフ</h3>
            <AbilityRadarChart data={abilities} />
          </div>
          <div className="card">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full">
                秀でている能力
              </span>
              <h3 className="font-bold text-gray-700">
                {abilityExplanations.primary.name}
              </h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {abilityExplanations.primary.description}
            </p>
          </div>
          <div className="card">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs bg-lavender-100 text-lavender-400 px-2 py-0.5 rounded-full">
                潜在的な能力
              </span>
              <h3 className="font-bold text-gray-700">
                {abilityExplanations.potential.name}
              </h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {abilityExplanations.potential.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
