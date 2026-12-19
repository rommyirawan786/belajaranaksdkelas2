import { useState } from 'react';
import { CheckCircle2, Volume2 } from 'lucide-react';
import { HAFALAN_ITEMS } from '../data/hafalan';
import type { StudentProgress } from '../types';
import { speakText } from '../utils/speech';
import { MultiplicationTableLab } from './MiniLabs';

interface HafalanViewProps {
  progress: StudentProgress;
  onToggleMemorized: (itemId: string) => void;
}

type HafalanTab = 'surah' | 'doa' | 'janji' | 'perkalian';

const TABS: { id: HafalanTab; label: string }[] = [
  { id: 'surah', label: 'Surah Pendek' },
  { id: 'doa', label: 'Doa Harian' },
  { id: 'janji', label: 'Janji Pelajar' },
  { id: 'perkalian', label: 'Tabel Perkalian' },
];

export function HafalanView({ progress, onToggleMemorized }: HafalanViewProps) {
  const [activeTab, setActiveTab] = useState<HafalanTab>('surah');

  const items = HAFALAN_ITEMS.filter((i) => i.type === activeTab);

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-sm sm:text-xs font-medium text-[#0F6B4A]">
            Pembiasaan Harian · {progress.memorizedItems.length} / {HAFALAN_ITEMS.length} Hafal
          </div>
          <h1 className="mt-1 font-display font-bold text-[28px] sm:text-3xl text-[#142921]">
            Hafalan & Latihan Cepat
          </h1>
          <p className="text-base sm:text-sm text-[#4D665C] mt-1">
            Murajaah Juz Amma, doa sehari-hari, Janji Pelajar Muhammadiyah, dan perkalian 1–5.
          </p>
        </div>

        <div
          className="flex items-center gap-1 p-1 bg-[#EBF1EE] rounded-xl overflow-x-auto max-w-full"
          role="tablist"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] px-3.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0F6B4A] shadow-sm'
                    : 'text-[#4D665C] hover:text-[#142921]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'perkalian' ? (
        <div className="rounded-2xl bg-white border border-[#DCE6E0] p-5 sm:p-6">
          <h2 className="font-display font-bold text-2xl sm:text-xl text-[#142921] mb-1">
            Tabel Perkalian Dasar 1–5
          </h2>
          <p className="text-base sm:text-sm text-[#4D665C] mb-5">
            Pilih angka di bawah ini untuk latihan hafalan perkalian kelas 2.
          </p>
          <MultiplicationTableLab />
        </div>
      ) : (
        <div className="space-y-5">
          {items.map((item) => {
            const memorized = progress.memorizedItems.includes(item.id);
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-[#DCE6E0] p-5 sm:p-7 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EDF2EF] pb-4">
                  <div>
                    <div className="text-sm sm:text-xs font-medium text-[#4D665C]">{item.subtitle}</div>
                    <h2 className="mt-0.5 font-display font-bold text-2xl text-[#142921]">
                      {item.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakText(item.speechText, item.speechLang)}
                      className="min-h-[44px] px-4 rounded-xl bg-[#F6F9F7] border border-[#DCE6E0] hover:border-[#0F6B4A] text-base sm:text-sm font-medium text-[#0F6B4A] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Dengar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleMemorized(item.id)}
                      className={`min-h-[44px] px-4 rounded-xl text-base sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        memorized
                          ? 'bg-[#E6F2EC] text-[#0F6B4A] border border-[#0F6B4A]'
                          : 'bg-[#0F6B4A] hover:bg-[#0B5238] text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{memorized ? 'Sudah Hafal' : 'Tandai Hafal'}</span>
                    </button>
                  </div>
                </div>

                {item.verses ? (
                  <div className="divide-y divide-[#EDF2EF]">
                    {item.verses.map((v, i) => (
                      <div key={i} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                        {v.arabic && (
                          <div className="font-arabic text-3xl text-[#142921] text-right">
                            {v.arabic}
                          </div>
                        )}
                        <div className="text-base font-semibold text-[#0F6B4A]">
                          {v.latin}
                        </div>
                        <div className="text-base sm:text-sm text-[#4D665C]">{v.translation}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {item.arabic && (
                      <div className="font-arabic text-4xl text-[#142921] text-right leading-loose">
                        {item.arabic}
                      </div>
                    )}
                    {item.latin && (
                      <div className="text-lg sm:text-base font-semibold text-[#0F6B4A]">{item.latin}</div>
                    )}
                    <p className="text-base text-[#4D665C] leading-relaxed">
                      Artinya: “{item.translation}”
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
