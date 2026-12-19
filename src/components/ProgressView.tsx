import { useState } from 'react';
import { Award, Check, Edit3, RotateCcw, Star } from 'lucide-react';
import { ACHIEVEMENT_BADGES, ALL_SUBJECTS, HAFALAN_ITEMS } from '../data/hafalan';
import type { StudentProgress } from '../types';
import { SubjectIcon } from './Icons';

interface ProgressViewProps {
  progress: StudentProgress;
  onUpdateProfile: (name: string, className: string) => void;
  onResetProgress: () => void;
  onOpenSubject: (subjectId: string) => void;
}

export function ProgressView({
  progress,
  onUpdateProfile,
  onResetProgress,
  onOpenSubject,
}: ProgressViewProps) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(progress.studentName);
  const [draftClass, setDraftClass] = useState(progress.studentClass);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const totalLessons = ALL_SUBJECTS.reduce((sum, s) => sum + s.lessons.length, 0);
  const overallPct =
    totalLessons > 0 ? Math.round((progress.completedLessons.length / totalLessons) * 100) : 0;

  const badgeStats = {
    completedCount: progress.completedLessons.length,
    memorizedCount: progress.memorizedItems.length,
    totalStars: progress.totalStars,
    quizCount: Object.keys(progress.quizBestScores).length,
    bestQuizScore: Math.max(0, ...Object.values(progress.quizBestScores)),
    muhammadiyahDone: progress.completedLessons.some((id) => id.startsWith('km-')),
    mathScore: progress.quizBestScores['matematika'] ?? 0,
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = draftName.trim() || 'Aisyah';
    const cleanClass = draftClass.trim() || '2A SD Muhammadiyah';
    onUpdateProfile(cleanName, cleanClass);
    setEditing(false);
  };

  return (
    <div className="space-y-8 animate-view-enter">
      {/* Profile & Overall Summary */}
      <section className="rounded-3xl bg-white border border-[#DCE6E0] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {!editing ? (
            <div>
              <div className="text-sm sm:text-xs font-medium text-[#0F6B4A]">Rapor Belajar Siswa</div>
              <h1 className="mt-1 font-display font-bold text-[28px] sm:text-3xl text-[#142921]">
                {progress.studentName}
              </h1>
              <p className="text-base sm:text-sm text-[#4D665C] mt-0.5">{progress.studentClass}</p>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="flex flex-col sm:flex-row gap-3 w-full max-w-xl">
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Nama siswa"
                className="flex-1 min-h-[46px] px-3.5 rounded-xl border border-[#DCE6E0] text-base sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4A]"
              />
              <input
                type="text"
                value={draftClass}
                onChange={(e) => setDraftClass(e.target.value)}
                placeholder="Kelas"
                className="flex-1 min-h-[46px] px-3.5 rounded-xl border border-[#DCE6E0] text-base sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4A]"
              />
              <button
                type="submit"
                className="min-h-[46px] px-5 rounded-xl bg-[#0F6B4A] text-white text-base sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <Check className="w-4 h-4" />
                <span>Simpan</span>
              </button>
            </form>
          )}

          {!editing && (
            <button
              type="button"
              onClick={() => {
                setDraftName(progress.studentName);
                setDraftClass(progress.studentClass);
                setEditing(true);
              }}
              className="min-h-[46px] px-4 rounded-xl bg-[#F6F9F7] border border-[#DCE6E0] hover:border-[#0F6B4A] text-base sm:text-sm font-medium text-[#142921] inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Edit3 className="w-4 h-4 text-[#0F6B4A]" />
              <span>Ubah Nama</span>
            </button>
          )}
        </div>

        <div className="mt-6 pt-6 border-t border-[#EDF2EF] grid grid-cols-2 sm:grid-cols-4 gap-5 tabular-nums">
          <div>
            <div className="text-sm sm:text-xs text-[#4D665C]">Kemajuan Total</div>
            <div className="mt-1 font-display font-bold text-3xl sm:text-2xl text-[#0F6B4A]">{overallPct}%</div>
          </div>
          <div>
            <div className="text-sm sm:text-xs text-[#4D665C]">Bintang</div>
            <div className="mt-1 font-display font-bold text-3xl sm:text-2xl text-[#8F5E04] flex items-center gap-1">
              <Star className="w-5 h-5 fill-[#D99B16] text-[#D99B16]" />
              <span>{progress.totalStars}</span>
            </div>
          </div>
          <div>
            <div className="text-sm sm:text-xs text-[#4D665C]">Hafalan</div>
            <div className="mt-1 font-display font-bold text-3xl sm:text-2xl text-[#142921]">
              {progress.memorizedItems.length} / {HAFALAN_ITEMS.length}
            </div>
          </div>
          <div>
            <div className="text-sm sm:text-xs text-[#4D665C]">Hari Berturut-turut</div>
            <div className="mt-1 font-display font-bold text-3xl sm:text-2xl text-[#142921]">
              {progress.streakDays} hari
            </div>
          </div>
        </div>
      </section>

      {/* Lencana Prestasi */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl text-[#142921]">Lencana Prestasi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = badge.check(badgeStats);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 flex items-start gap-4 ${
                  unlocked
                    ? 'bg-[#FCF4DF] border-[#E7C97B]'
                    : 'bg-white border-[#DCE6E0]'
                }`}
              >
                <span
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    unlocked
                      ? 'bg-[#D99B16] text-white'
                      : 'bg-[#F0F4F2] text-[#8FA199]'
                  }`}
                >
                  <Award className="w-6 h-6" />
                </span>
                <div>
                  <div className="font-display font-bold text-lg sm:text-base text-[#142921]">
                    {badge.title}
                  </div>
                  <p className="text-sm sm:text-xs text-[#4D665C] mt-0.5 leading-relaxed">
                    {badge.description}
                  </p>
                  <div
                    className={`text-sm sm:text-xs font-semibold mt-2 ${
                      unlocked ? 'text-[#8F5E04]' : 'text-[#6A7F76]'
                    }`}
                  >
                    {unlocked ? 'Terbuka' : badge.requirementText}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Per-Subject Breakdown */}
      <section className="rounded-2xl bg-white border border-[#DCE6E0] p-5 sm:p-6 space-y-4">
        <h2 className="font-display font-bold text-xl text-[#142921]">
          Perkembangan per Pelajaran
        </h2>
        <div className="divide-y divide-[#EDF2EF]">
          {ALL_SUBJECTS.map((subj) => {
            const done = subj.lessons.filter((l) =>
              progress.completedLessons.includes(l.id)
            ).length;
            const total = subj.lessons.length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            const score = progress.quizBestScores[subj.id];

            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onOpenSubject(subj.id)}
                className="w-full py-3.5 first:pt-1 last:pb-1 flex items-center gap-4 text-left hover:bg-[#F9FBFA] rounded-lg px-2 transition-colors cursor-pointer"
              >
                <span
                  className={`w-9 h-9 rounded-lg ${subj.softBgClass} ${subj.accentTextClass} flex items-center justify-center shrink-0`}
                >
                  <SubjectIcon iconKey={subj.iconKey} className="w-4 h-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-base sm:text-sm">
                    <span className="font-semibold text-[#142921] truncate">{subj.name}</span>
                    <span className="text-sm sm:text-xs text-[#4D665C] tabular-nums shrink-0">
                      {done}/{total} materi
                      {score !== undefined ? ` · Kuis ${score}` : ''}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#E8EFEC] mt-2 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: subj.accentHex }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Reset Progress Action (with safe in-app modal confirmation) */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="min-h-[46px] px-4 rounded-xl bg-white border border-[#DCE6E0] hover:border-[#B9382C] text-base sm:text-sm font-medium text-[#7D2118] inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Ulangi Semua Progres</span>
        </button>
      </div>

      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white border border-[#DCE6E0] p-6 space-y-4 shadow-xl">
            <h3 id="reset-dialog-title" className="font-display font-bold text-xl text-[#142921]">
              Ulangi Progres Belajar?
            </h3>
            <p className="text-base sm:text-sm text-[#4D665C] leading-relaxed">
              Semua materi selesai, nilai kuis, hafalan, dan bintang akan dikembalikan ke awal.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[46px] px-4 rounded-xl bg-[#F6F9F7] border border-[#DCE6E0] text-base sm:text-sm font-medium text-[#142921] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmResetOpen(false);
                }}
                className="min-h-[46px] px-4 rounded-xl bg-[#B9382C] hover:bg-[#9B2C22] text-base sm:text-sm font-semibold text-white cursor-pointer"
              >
                Ya, Ulangi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
