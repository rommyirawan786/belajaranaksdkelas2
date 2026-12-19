import { Award, BookMarked, BookOpen, Home, PlayCircle, Star } from 'lucide-react';
import type { AppView } from '../types';
import { BrandEmblem } from './Icons';

interface HeaderProps {
  activeView: AppView;
  totalStars: number;
  onNavigate: (view: AppView) => void;
  onStartQuickQuiz: () => void;
}

const NAV_ITEMS: { id: Exclude<AppView, 'quiz'>; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Beranda', icon: Home },
  { id: 'subjects', label: 'Materi', icon: BookOpen },
  { id: 'hafalan', label: 'Hafalan', icon: BookMarked },
  { id: 'progress', label: 'Progres', icon: Award },
];

export function Header({ activeView, totalStars, onNavigate, onStartQuickQuiz }: HeaderProps) {
  return (
    <>
      {/* Desktop & Tablet Top Bar (strict 3-zone contract) */}
      <header className="sticky top-0 z-30 h-14 md:h-16 bg-white/95 backdrop-blur-md border-b border-[#DCE6E0]">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-6 lg:px-8 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-[#142921] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4A] rounded-lg min-h-[44px]"
          >
            <BrandEmblem className="w-7 h-7 shrink-0" />
            <span className="font-display font-bold text-xl md:text-lg tracking-tight whitespace-nowrap shrink-0">
              CeriaMu Kelas 2
            </span>
          </button>

          {/* Zone 2: Clean single-line navigation links (Tablet & Desktop) */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4A] rounded-md ${
                    isActive
                      ? 'text-[#0F6B4A]'
                      : 'text-[#4D665C] hover:text-[#142921]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#0F6B4A] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop/tablet) or compact stars indicator (mobile) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onStartQuickQuiz}
              className="hidden md:inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-[#0F6B4A] hover:bg-[#0B5238] active:scale-[0.98] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F6B4A]"
            >
              <PlayCircle className="w-4 h-4 shrink-0" />
              <span>Mulai Kuis</span>
            </button>

            {/* Mobile compact star counter opening Progress */}
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="md:hidden inline-flex items-center gap-1.5 min-h-[44px] px-2 text-base font-semibold text-[#142921] tabular-nums whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4A] rounded-lg"
              aria-label={`${totalStars} bintang terkumpul`}
            >
              <Star className="w-4.5 h-4.5 fill-[#D99B16] text-[#D99B16]" />
              <span>{totalStars}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb Navigation Bar (height 64px, safe-area aware) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE6E0] pb-safe"
        aria-label="Navigasi bawah"
      >
        <div className="grid grid-cols-5 items-center h-[68px] px-1">
          {NAV_ITEMS.slice(0, 2).map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? 'text-[#0F6B4A]' : 'text-[#4D665C]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} />
                <span className="text-xs font-medium leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Center Thumb Quiz Action */}
          <button
            type="button"
            onClick={onStartQuickQuiz}
            className="min-h-[48px] flex flex-col items-center justify-center gap-1 text-[#0F6B4A]"
            aria-label="Mulai Kuis Harian"
          >
            <span className="w-9 h-9 rounded-full bg-[#0F6B4A] text-white flex items-center justify-center active:scale-95 transition-transform">
              <PlayCircle className="w-5 h-5" strokeWidth={2.2} />
            </span>
            <span className="text-xs font-semibold leading-none whitespace-nowrap">Kuis</span>
          </button>

          {NAV_ITEMS.slice(2).map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? 'text-[#0F6B4A]' : 'text-[#4D665C]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} />
                <span className="text-xs font-medium leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
