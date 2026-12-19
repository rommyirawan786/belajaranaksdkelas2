import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, PlayCircle, Sparkles } from 'lucide-react';
import { ALL_SUBJECTS, HERO_IMAGE, SUBJECT_COVER_IMAGES } from '../data/hafalan';
import type { StudentProgress, Subject, SubjectCategory } from '../types';
import { SubjectIcon } from './Icons';

interface HomeViewProps {
  progress: StudentProgress;
  onOpenSubject: (subjectId: string, lessonId?: string) => void;
  onStartQuiz: (subjectId: string | 'campuran') => void;
  onOpenHafalan: () => void;
}

const FILTER_TABS: { id: 'all' | SubjectCategory; label: string }[] = [
  { id: 'all', label: 'Semua (10)' },
  { id: 'islami', label: 'Keislaman' },
  { id: 'umum', label: 'Umum' },
  { id: 'bahasa_seni', label: 'Bahasa & Seni' },
];

export function HomeView({
  progress,
  onOpenSubject,
  onStartQuiz,
  onOpenHafalan,
}: HomeViewProps) {
  const [filter, setFilter] = useState<'all' | SubjectCategory>('all');
  const [heroError, setHeroError] = useState(false);

  const totalLessons = ALL_SUBJECTS.reduce((sum, s) => sum + s.lessons.length, 0);
  const quizScores = Object.values(progress.quizBestScores);
  const avgQuizScore =
    quizScores.length > 0
      ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
      : 0;

  const filteredSubjects =
    filter === 'all' ? ALL_SUBJECTS : ALL_SUBJECTS.filter((s) => s.category === filter);

  const lastVisitedSubject: Subject | undefined = progress.lastVisited
    ? ALL_SUBJECTS.find((s) => s.id === progress.lastVisited?.subjectId)
    : undefined;
  const lastVisitedLesson = lastVisitedSubject?.lessons.find(
    (l) => l.id === progress.lastVisited?.lessonId
  );

  return (
    <div className="space-y-8 md:space-y-10 animate-view-enter">
      {/* Hero Banner with Generated Illustration */}
      <section className="relative overflow-hidden rounded-3xl bg-[#E8F3EE] border border-[#DCE6E0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[260px] md:min-h-[320px]">
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center relative z-10">
            <p className="text-sm sm:text-base font-semibold text-[#0F6B4A]">
              Assalamu’alaikum, {progress.studentName} · {progress.studentClass}
            </p>
            <h1 className="mt-2 font-display font-bold text-[34px] sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#142921]">
              Belajar Seru Setiap Hari di Kelas 2
            </h1>
            <p className="mt-3 text-base text-[#4D665C] max-w-lg leading-relaxed">
              Semua pelajaran SD Muhammadiyah lengkap dengan materi bergambar, suara bacaan, hafalan doa, dan kuis interaktif.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  lastVisitedSubject && lastVisitedLesson
                    ? onOpenSubject(lastVisitedSubject.id, lastVisitedLesson.id)
                    : onOpenSubject('al-islam')
                }
                className="min-h-[48px] px-6 rounded-xl bg-[#0F6B4A] hover:bg-[#0B5238] active:scale-[0.98] text-white text-base sm:text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{lastVisitedLesson ? 'Lanjutkan Belajar' : 'Mulai Belajar'}</span>
              </button>
              <button
                type="button"
                onClick={() => onStartQuiz('campuran')}
                className="min-h-[48px] px-5 rounded-xl bg-white hover:bg-[#F6F9F7] border border-[#DCE6E0] text-[#142921] text-base sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-[#0F6B4A] shrink-0" />
                <span>Kuis Harian</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[220px] lg:min-h-full">
            {!heroError ? (
              <img
                src={HERO_IMAGE}
                alt="Siswa SD Muhammadiyah kelas 2 belajar bersama dengan buku dan tablet"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="w-full h-full object-cover object-right lg:object-center"
              />
            ) : (
              <div className="w-full h-full bg-[#DCECE4] flex items-center justify-center p-8">
                <Sparkles className="w-16 h-16 text-[#0F6B4A]" />
              </div>
            )}
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#E8F3EE] to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* Clean Unboxed Progress Summary Strip */}
      <section
        aria-label="Ringkasan belajar"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-1 sm:px-2 py-2 border-b border-[#DCE6E0] pb-6"
      >
        <div>
          <div className="text-sm sm:text-xs font-medium text-[#4D665C]">Materi Selesai</div>
          <div className="mt-1 font-display font-bold text-3xl text-[#142921] tabular-nums">
            {progress.completedLessons.length}
            <span className="text-lg sm:text-base font-medium text-[#4D665C]"> / {totalLessons}</span>
          </div>
        </div>
        <div>
          <div className="text-sm sm:text-xs font-medium text-[#4D665C]">Bintang Terkumpul</div>
          <div className="mt-1 font-display font-bold text-3xl text-[#8F5E04] tabular-nums">
            {progress.totalStars}
          </div>
        </div>
        <div>
          <div className="text-sm sm:text-xs font-medium text-[#4D665C]">Hafalan Kuasai</div>
          <div className="mt-1 font-display font-bold text-3xl text-[#0F6B4A] tabular-nums">
            {progress.memorizedItems.length}
            <span className="text-lg sm:text-base font-medium text-[#4D665C]"> bacaan</span>
          </div>
        </div>
        <div>
          <div className="text-sm sm:text-xs font-medium text-[#4D665C]">Rata-rata Kuis</div>
          <div className="mt-1 font-display font-bold text-3xl text-[#142921] tabular-nums">
            {quizScores.length > 0 ? `${avgQuizScore}` : '—'}
            {quizScores.length > 0 && (
              <span className="text-lg sm:text-base font-medium text-[#4D665C]"> / 100</span>
            )}
          </div>
        </div>
      </section>

      {/* Quick Resume + Hafalan Shortcut Row */}
      {lastVisitedSubject && lastVisitedLesson && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onOpenSubject(lastVisitedSubject.id, lastVisitedLesson.id)}
            className="text-left rounded-2xl bg-white border border-[#DCE6E0] hover:border-[#0F6B4A] p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-sm sm:text-xs font-medium text-[#0F6B4A]">
                Terakhir Dipelajari · {lastVisitedSubject.shortName}
              </div>
              <div className="mt-1 font-display font-semibold text-lg text-[#142921] truncate">
                {lastVisitedLesson.title}
              </div>
            </div>
            <span className="w-10 h-10 rounded-xl bg-[#E6F2EC] text-[#0F6B4A] flex items-center justify-center shrink-0">
              <ArrowRight className="w-5 h-5" />
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenHafalan}
            className="text-left rounded-2xl bg-white border border-[#DCE6E0] hover:border-[#D99B16] p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-sm sm:text-xs font-medium text-[#8F5E04]">
                Pembiasaan Pagi · Juz Amma & Doa
              </div>
              <div className="mt-1 font-display font-semibold text-lg text-[#142921] truncate">
                QS. Al-Ikhlas, Al-Falaq, An-Nas & Janji Pelajar
              </div>
            </div>
            <span className="w-10 h-10 rounded-xl bg-[#FCF4DF] text-[#8F5E04] flex items-center justify-center shrink-0">
              <ArrowRight className="w-5 h-5" />
            </span>
          </button>
        </section>
      )}

      {/* All 10 Subjects Section */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-[26px] sm:text-3xl text-[#142921]">
              Pilih Mata Pelajaran
            </h2>
            <p className="text-base sm:text-sm text-[#4D665C] mt-1">
              Lengkap 10 pelajaran Kurikulum SD Muhammadiyah Kelas 2.
            </p>
          </div>

          {/* Interactive Filter Segmented Controls */}
          <div
            className="flex items-center gap-1 p-1 bg-[#EBF1EE] rounded-xl overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filter kategori pelajaran"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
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

        {/* Responsive Grid: 1 col phone -> 2 col tablet -> 3 col laptop -> 4 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredSubjects.map((subject) => {
            const doneCount = subject.lessons.filter((l) =>
              progress.completedLessons.includes(l.id)
            ).length;
            const total = subject.lessons.length;
            const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
            const bestScore = progress.quizBestScores[subject.id];
            const coverSrc = SUBJECT_COVER_IMAGES[subject.coverGroup];

            return (
              <article
                key={subject.id}
                onClick={() => onOpenSubject(subject.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenSubject(subject.id);
                  }
                }}
                className="group rounded-2xl bg-white border border-[#DCE6E0] hover:border-[#0F6B4A] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4A]"
              >
                <div className="relative aspect-[16/10] bg-[#E8F3EE] overflow-hidden">
                  <img
                    src={coverSrc}
                    alt={`Ilustrasi mata pelajaran ${subject.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className={`absolute top-3 left-3 w-10 h-10 rounded-xl ${subject.softBgClass} ${subject.accentTextClass} flex items-center justify-center shadow-sm`}
                  >
                    <SubjectIcon iconKey={subject.iconKey} className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <div className="text-sm sm:text-xs text-[#4D665C] font-medium">
                    {subject.categoryLabel} · {total} materi
                    {bestScore !== undefined ? ` · Kuis ${bestScore}` : ''}
                  </div>
                  <h3 className="mt-1.5 font-display font-bold text-xl sm:text-lg text-[#142921] group-hover:text-[#0F6B4A] transition-colors">
                    {subject.name}
                  </h3>
                  <p className="mt-1 text-base sm:text-sm text-[#4D665C] leading-relaxed line-clamp-2 flex-1">
                    {subject.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#EDF2EF] space-y-1.5">
                    <div className="flex items-center justify-between text-sm sm:text-xs font-medium tabular-nums">
                      <span className="text-[#4D665C] flex items-center gap-1">
                        {doneCount === total && total > 0 && (
                          <CheckCircle2 className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#0F6B4A]" />
                        )}
                        {doneCount} / {total} selesai
                      </span>
                      <span className="text-[#0F6B4A]">{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#E8EFEC] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: subject.accentHex }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
