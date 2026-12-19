import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ALL_SUBJECTS } from '../data/hafalan';
import type { QuizQuestion } from '../types';

interface QuizViewProps {
  quizTarget: string | 'campuran';
  onFinishQuiz: (target: string | 'campuran', scorePercent: number, starsEarned: number) => void;
  onChangeTarget: (target: string | 'campuran') => void;
  onBackHome: () => void;
}

interface TaggedQuestion extends QuizQuestion {
  subjectName: string;
}

function buildQuestions(target: string | 'campuran'): TaggedQuestion[] {
  if (target === 'campuran') {
    const pool: TaggedQuestion[] = ALL_SUBJECTS.flatMap((s) =>
      s.quiz.slice(0, 1).map((q) => ({ ...q, subjectName: s.shortName }))
    );
    return pool.slice(0, 8);
  }
  const subj = ALL_SUBJECTS.find((s) => s.id === target);
  if (!subj) return [];
  return subj.quiz.map((q) => ({ ...q, subjectName: subj.name }));
}

export function QuizView({
  quizTarget,
  onFinishQuiz,
  onChangeTarget,
  onBackHome,
}: QuizViewProps) {
  const [attemptSeed, setAttemptSeed] = useState(0);
  const questions = useMemo(() => buildQuestions(quizTarget), [quizTarget, attemptSeed]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const subject = ALL_SUBJECTS.find((s) => s.id === quizTarget);
  const quizTitle = quizTarget === 'campuran' ? 'Kuis Campuran Harian' : `Kuis ${subject?.name ?? ''}`;
  const current = questions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === current.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const scorePercent = Math.round((correctCount / questions.length) * 100);
      const starsEarned = scorePercent >= 80 ? 25 : scorePercent >= 60 ? 15 : 10;
      onFinishQuiz(quizTarget, scorePercent, starsEarned);
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setAttemptSeed((s) => s + 1);
    setCurrentIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const switchTarget = (next: string | 'campuran') => {
    onChangeTarget(next);
    setCurrentIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (!current && !finished) {
    return (
      <div className="rounded-2xl bg-white border border-[#DCE6E0] p-8 text-center">
        <p className="text-[#4D665C]">Soal kuis belum tersedia untuk pilihan ini.</p>
      </div>
    );
  }

  const finalScore = finished ? Math.round((correctCount / questions.length) * 100) : 0;
  const starCount = finalScore >= 85 ? 3 : finalScore >= 60 ? 2 : 1;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-view-enter">
      {/* Header & Subject Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-white border border-[#DCE6E0] hover:border-[#0F6B4A] flex items-center justify-center text-[#142921] cursor-pointer shrink-0"
            aria-label="Kembali ke Beranda"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="text-sm sm:text-xs font-medium text-[#0F6B4A]">Latihan Soal Interaktif</div>
            <h1 className="font-display font-bold text-2xl text-[#142921]">
              {quizTitle}
            </h1>
          </div>
        </div>

        <select
          value={quizTarget}
          onChange={(e) => switchTarget(e.target.value)}
          aria-label="Pilih mata pelajaran kuis"
          className="min-h-[46px] px-3.5 rounded-xl bg-white border border-[#DCE6E0] text-base sm:text-sm font-medium text-[#142921] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4A] cursor-pointer"
        >
          <option value="campuran">Kuis Campuran (8 Soal)</option>
          {ALL_SUBJECTS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.quiz.length} Soal)
            </option>
          ))}
        </select>
      </div>

      {!finished ? (
        <div className="rounded-3xl bg-white border border-[#DCE6E0] p-5 sm:p-8 space-y-6">
          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm sm:text-xs font-medium text-[#4D665C] tabular-nums">
              <span>
                Soal {currentIdx + 1} dari {questions.length} · {current.subjectName}
              </span>
              <span>Benar: {correctCount}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#E8EFEC] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F6B4A] transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-[22px] sm:text-2xl text-[#142921] leading-snug">
              {current.question}
            </h2>
            {current.arabicPrompt && (
              <div className="rounded-2xl bg-[#F6F9F7] border border-[#DCE6E0] py-4 px-5 text-center font-arabic text-4xl text-[#0F6B4A]">
                {current.arabicPrompt}
              </div>
            )}
          </div>

          {/* Options (large thumb-friendly >= 56px) */}
          <div className="space-y-3">
            {current.options.map((option, idx) => {
              const isChosen = selectedOption === idx;
              const isCorrect = idx === current.correctIndex;
              const answered = selectedOption !== null;

              let styleClass =
                'bg-white border-[#DCE6E0] text-[#142921] hover:border-[#0F6B4A] hover:bg-[#F6F9F7]';
              if (answered) {
                if (isCorrect) {
                  styleClass = 'bg-[#E6F2EC] border-[#0F6B4A] text-[#0B5238]';
                } else if (isChosen && !isCorrect) {
                  styleClass = 'bg-[#FBECEB] border-[#B9382C] text-[#7D2118]';
                } else {
                  styleClass = 'bg-[#F8FAF9] border-[#E4ECE8] text-[#4D665C]';
                }
              }

              const letter = String.fromCharCode(65 + idx);
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full min-h-[56px] p-4 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${styleClass} ${
                    answered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-white/90 border border-current/15 font-display font-bold text-base sm:text-sm flex items-center justify-center shrink-0">
                      {letter}
                    </span>
                    <span className="text-base font-medium leading-snug">{option}</span>
                  </div>
                  {answered && isCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="hidden sm:inline">Benar</span>
                    </span>
                  )}
                  {answered && isChosen && !isCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
                      <XCircle className="w-5 h-5" />
                      <span className="hidden sm:inline">Belum tepat</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {selectedOption !== null && (
            <div
              className={`rounded-2xl p-4 sm:p-5 border space-y-1.5 ${
                selectedOption === current.correctIndex
                  ? 'bg-[#E6F2EC] border-[#0F6B4A]/30'
                  : 'bg-[#FCF4DF] border-[#E7C97B]'
              }`}
            >
              <div className="font-display font-bold text-lg sm:text-base text-[#142921]">
                {selectedOption === current.correctIndex
                  ? 'Hebat! Jawabanmu Benar'
                  : 'Tetap Semangat! Ini Penjelasannya'}
              </div>
              <p className="text-base sm:text-sm text-[#142921]/90 leading-relaxed">{current.explanation}</p>
              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[48px] px-6 rounded-xl bg-[#0F6B4A] hover:bg-[#0B5238] text-white text-base sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{currentIdx + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Hasil'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Completion Summary Card */
        <div className="rounded-3xl bg-white border border-[#DCE6E0] p-6 sm:p-10 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#FCF4DF] text-[#D99B16] mx-auto flex items-center justify-center">
            <Trophy className="w-8 h-8" />
          </div>

          <div>
            <div className="text-base sm:text-sm font-medium text-[#0F6B4A]">Kuis Selesai!</div>
            <h2 className="mt-1 font-display font-bold text-3xl sm:text-4xl text-[#142921] tabular-nums">
              Nilai {finalScore} / 100
            </h2>
            <p className="mt-2 text-base text-[#4D665C] tabular-nums">
              Kamu menjawab benar {correctCount} dari {questions.length} soal.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2" aria-label={`${starCount} dari 3 bintang`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-10 h-10 ${
                  n <= starCount
                    ? 'fill-[#D99B16] text-[#D99B16]'
                    : 'fill-[#E8EFEC] text-[#DCE6E0]'
                }`}
              />
            ))}
          </div>

          <p className="text-base sm:text-sm font-medium text-[#142921] max-w-md mx-auto">
            {finalScore >= 80
              ? 'MasyaAllah, luar biasa! Pertahankan semangat belajarmu ya.'
              : finalScore >= 60
                ? 'Bagus sekali! Ulangi sekali lagi supaya makin mahir.'
                : 'Tidak apa-apa, ayo baca lagi materinya lalu coba kembali!'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="w-full sm:w-auto min-h-[48px] px-6 rounded-xl bg-[#0F6B4A] hover:bg-[#0B5238] text-white text-base sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="w-full sm:w-auto min-h-[48px] px-6 rounded-xl bg-white hover:bg-[#F6F9F7] border border-[#DCE6E0] text-[#142921] text-base sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
