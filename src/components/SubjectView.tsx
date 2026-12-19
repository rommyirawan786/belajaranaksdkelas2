import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  PlayCircle,
  RotateCw,
  Volume2,
} from 'lucide-react';
import { ALL_SUBJECTS } from '../data/hafalan';
import type { Lesson, StudentProgress, Subject, VocabCard } from '../types';
import { speakText } from '../utils/speech';
import { SubjectIcon } from './Icons';
import { MiniLabRenderer } from './MiniLabs';

interface SubjectViewProps {
  selectedSubjectId: string;
  selectedLessonId: string | null;
  progress: StudentProgress;
  onSelectSubject: (subjectId: string) => void;
  onSelectLesson: (subjectId: string, lessonId: string) => void;
  onToggleLessonComplete: (lessonId: string) => void;
  onStartQuiz: (subjectId: string) => void;
  onBackHome: () => void;
}

function FlipVocabCard({ card }: { card: VocabCard }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="rounded-2xl bg-[#F6F9F7] border border-[#DCE6E0] p-4 flex flex-col justify-between min-h-[156px]">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="text-left flex-1 flex flex-col justify-center items-center text-center w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4A] rounded-xl py-2"
      >
        {!flipped ? (
          <>
            {card.arabic && (
              <div className="font-arabic text-4xl sm:text-3xl text-[#0F6B4A] leading-snug mb-1">
                {card.arabic}
              </div>
            )}
            <div className="font-display font-bold text-2xl sm:text-xl text-[#142921]">{card.front}</div>
            {card.pronunciation && (
              <div className="text-sm sm:text-xs text-[#4D665C] mt-1">Dibaca: {card.pronunciation}</div>
            )}
            <span className="mt-3 text-xs sm:text-[11px] font-medium text-[#0F6B4A] inline-flex items-center gap-1">
              <RotateCw className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
              Ketuk lihat arti
            </span>
          </>
        ) : (
          <>
            <div className="text-sm sm:text-xs font-medium text-[#4D665C]">Arti dalam Bahasa Indonesia</div>
            <div className="font-display font-bold text-2xl text-[#0F6B4A] mt-1">{card.back}</div>
            {card.example && (
              <div className="text-sm sm:text-xs text-[#4D665C] mt-2 italic">“{card.example}”</div>
            )}
          </>
        )}
      </button>

      {card.lang && (
        <div className="pt-2 mt-2 border-t border-[#E4ECE8] flex justify-center">
          <button
            type="button"
            onClick={() =>
              speakText(card.arabic || card.front, card.lang ?? 'id-ID')
            }
            className="min-h-[42px] px-3.5 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#0F6B4A] text-sm sm:text-xs font-medium text-[#0F6B4A] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            <span>Dengar</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function SubjectView({
  selectedSubjectId,
  selectedLessonId,
  progress,
  onSelectSubject,
  onSelectLesson,
  onToggleLessonComplete,
  onStartQuiz,
  onBackHome,
}: SubjectViewProps) {
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const subject: Subject =
    ALL_SUBJECTS.find((s) => s.id === selectedSubjectId) ?? ALL_SUBJECTS[0];

  const lessonIndex = selectedLessonId
    ? Math.max(
        0,
        subject.lessons.findIndex((l) => l.id === selectedLessonId)
      )
    : 0;
  const lesson: Lesson = subject.lessons[lessonIndex] ?? subject.lessons[0];
  const isCompleted = progress.completedLessons.includes(lesson.id);
  const nextLesson = subject.lessons[lessonIndex + 1];

  const handleListen = (text: string, lang: 'id-ID' | 'en-US' | 'ar-SA' = 'id-ID') => {
    const ok = speakText(text, lang);
    if (!ok) {
      setSpeechNotice('Suara bacaan belum tersedia di peramban ini.');
      setTimeout(() => setSpeechNotice(null), 3000);
    }
  };

  return (
    <div className="space-y-6 animate-view-enter">
      {/* Top Subject Horizontal Switcher */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[44px] min-w-[44px] rounded-xl bg-white border border-[#DCE6E0] hover:border-[#0F6B4A] flex items-center justify-center text-[#142921] shrink-0 cursor-pointer"
          aria-label="Kembali ke Beranda"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mb-1 flex-1">
          {ALL_SUBJECTS.map((item) => {
            const active = item.id === subject.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSubject(item.id)}
                className={`min-h-[44px] px-3.5 rounded-xl border text-base sm:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F6B4A] text-white border-[#0F6B4A]'
                    : 'bg-white text-[#142921] border-[#DCE6E0] hover:border-[#0F6B4A]'
                }`}
              >
                <SubjectIcon iconKey={item.iconKey} className="w-4 h-4 shrink-0" />
                <span>{item.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {speechNotice && (
        <div className="rounded-xl bg-[#FCF4DF] border border-[#E7C97B] px-4 py-3 text-base sm:text-sm text-[#6E4703]">
          {speechNotice}
        </div>
      )}

      {/* Main 2-column layout (Lesson List Sidebar on desktop + Reading/Lab Stage) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar: Lessons in this Subject */}
        <aside className="lg:col-span-4 rounded-2xl bg-white border border-[#DCE6E0] p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-3">
            <span
              className={`w-11 h-11 rounded-xl ${subject.softBgClass} ${subject.accentTextClass} flex items-center justify-center shrink-0`}
            >
              <SubjectIcon iconKey={subject.iconKey} className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="text-sm sm:text-xs font-medium text-[#4D665C]">{subject.categoryLabel}</div>
              <h2 className="font-display font-bold text-xl text-[#142921] truncate">
                {subject.name}
              </h2>
            </div>
          </div>

          <div className="space-y-2">
            {subject.lessons.map((l, idx) => {
              const active = l.id === lesson.id;
              const done = progress.completedLessons.includes(l.id);
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onSelectLesson(subject.id, l.id)}
                  className={`w-full text-left rounded-xl p-3.5 border transition-colors min-h-[56px] flex items-start gap-3 cursor-pointer ${
                    active
                      ? 'bg-[#E6F2EC] border-[#0F6B4A]'
                      : 'bg-[#F9FBFA] border-transparent hover:border-[#DCE6E0]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-sm sm:text-xs font-bold tabular-nums mt-0.5 ${
                      done
                        ? 'bg-[#0F6B4A] text-white'
                        : active
                          ? 'bg-white text-[#0F6B4A] border border-[#0F6B4A]'
                          : 'bg-[#E8EFEC] text-[#4D665C]'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold text-base sm:text-sm text-[#142921] leading-snug">
                      {l.title}
                    </div>
                    <div className="text-sm sm:text-xs text-[#4D665C] mt-0.5 tabular-nums">
                      {l.durationMinutes} menit
                      {done ? ' · Selesai' : ''}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onStartQuiz(subject.id)}
            className="w-full min-h-[48px] px-4 rounded-xl bg-[#0F6B4A] hover:bg-[#0B5238] text-white text-base sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Kuis {subject.shortName} ({subject.quiz.length} soal)</span>
          </button>
        </aside>

        {/* Active Lesson Content Stage */}
        <article className="lg:col-span-8 rounded-2xl bg-white border border-[#DCE6E0] p-5 sm:p-8 space-y-6">
          <div className="border-b border-[#EDF2EF] pb-5">
            <div className="text-sm sm:text-xs font-medium text-[#0F6B4A] tabular-nums">
              {subject.name} · Pelajaran {lessonIndex + 1} dari {subject.lessons.length} ·{' '}
              {lesson.durationMinutes} menit
            </div>
            <h1 className="mt-2 font-display font-bold text-[28px] sm:text-3xl text-[#142921] leading-tight">
              {lesson.title}
            </h1>
            <p className="mt-2 text-base text-[#4D665C] leading-relaxed">
              {lesson.summary}
            </p>
          </div>

          {/* Learning Points */}
          <div className="space-y-4">
            {lesson.points.map((point, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#F6F9F7] border border-[#E5ECE8] p-4 sm:p-5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-lg text-[#142921]">
                    {point.heading}
                  </h3>
                  {point.speechText && (
                    <button
                      type="button"
                      onClick={() => handleListen(point.speechText!, point.speechLang)}
                      className="min-h-[42px] px-3.5 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#0F6B4A] text-[#0F6B4A] text-sm sm:text-xs font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Dengar</span>
                    </button>
                  )}
                </div>

                {point.arabic && (
                  <div className="py-2 text-right font-arabic text-3xl text-[#0F6B4A]">
                    {point.arabic}
                  </div>
                )}
                {point.latin && (
                  <div className="text-base sm:text-sm font-semibold text-[#8F5E04]">{point.latin}</div>
                )}
                <p className="text-base sm:text-[15px] text-[#142921]/90 leading-relaxed">
                  {point.body}
                </p>
              </div>
            ))}
          </div>

          {/* Embedded Interactive Mini-Lab */}
          {lesson.miniLab && (
            <div className="pt-1">
              <MiniLabRenderer type={lesson.miniLab} />
            </div>
          )}

          {/* Vocabulary Flip Cards */}
          {lesson.vocabCards && lesson.vocabCards.length > 0 && (
            <div className="space-y-3">
              <div>
                <h3 className="font-display font-semibold text-xl sm:text-lg text-[#142921]">
                  Kartu Kosakata Interaktif
                </h3>
                <p className="text-base sm:text-sm text-[#4D665C]">
                  Ketuk kartu untuk membalik dan melihat artinya.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {lesson.vocabCards.map((card, i) => (
                  <FlipVocabCard key={`${lesson.id}-${i}`} card={card} />
                ))}
              </div>
            </div>
          )}

          {/* Study Tip */}
          {lesson.tip && (
            <div className="rounded-2xl bg-[#FCF4DF] border border-[#EFE0B4] p-4 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-[#8F5E04] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm sm:text-xs font-semibold text-[#8F5E04]">Tips Belajar</div>
                <p className="text-base sm:text-sm text-[#4F3708] mt-0.5 leading-relaxed">{lesson.tip}</p>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-5 border-t border-[#EDF2EF] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleLessonComplete(lesson.id)}
              className={`min-h-[48px] px-5 rounded-xl text-base sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-[#E6F2EC] text-[#0F6B4A] border border-[#0F6B4A]'
                  : 'bg-[#0F6B4A] hover:bg-[#0B5238] text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{isCompleted ? 'Sudah Selesai' : 'Tandai Selesai (+10 Bintang)'}</span>
            </button>

            {nextLesson ? (
              <button
                type="button"
                onClick={() => onSelectLesson(subject.id, nextLesson.id)}
                className="min-h-[48px] px-5 rounded-xl bg-white hover:bg-[#F6F9F7] border border-[#DCE6E0] text-[#142921] text-base sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Lanjut Materi Berikutnya</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onStartQuiz(subject.id)}
                className="min-h-[48px] px-5 rounded-xl bg-[#D99B16] hover:bg-[#C28A10] text-white text-base sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 shrink-0" />
                <span>Coba Kuis Pelajaran Ini</span>
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
