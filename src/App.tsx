import { useEffect, useState } from 'react';
import { HafalanView } from './components/HafalanView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProgressView } from './components/ProgressView';
import { QuizView } from './components/QuizView';
import { SubjectView } from './components/SubjectView';
import { ALL_SUBJECTS } from './data/hafalan';
import type { AppView, StudentProgress } from './types';
import { stopSpeech } from './utils/speech';
import { clearProgress, loadProgress, saveProgress } from './utils/storage';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(ALL_SUBJECTS[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    ALL_SUBJECTS[0].lessons[0].id
  );
  const [quizTarget, setQuizTarget] = useState<string | 'campuran'>('campuran');
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigate = (nextView: AppView) => {
    stopSpeech();
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubject = (subjectId: string, lessonId?: string) => {
    const subj = ALL_SUBJECTS.find((s) => s.id === subjectId) ?? ALL_SUBJECTS[0];
    const targetLessonId = lessonId ?? subj.lessons[0]?.id ?? null;
    stopSpeech();
    setSelectedSubjectId(subj.id);
    setSelectedLessonId(targetLessonId);
    if (targetLessonId) {
      setProgress((prev) => ({
        ...prev,
        lastVisited: { subjectId: subj.id, lessonId: targetLessonId },
      }));
    }
    setView('subjects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLesson = (subjectId: string, lessonId: string) => {
    stopSpeech();
    setSelectedSubjectId(subjectId);
    setSelectedLessonId(lessonId);
    setProgress((prev) => ({
      ...prev,
      lastVisited: { subjectId, lessonId },
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      const totalStars = exists
        ? Math.max(0, prev.totalStars - 10)
        : prev.totalStars + 10;
      return { ...prev, completedLessons, totalStars };
    });
  };

  const handleToggleMemorized = (itemId: string) => {
    setProgress((prev) => {
      const exists = prev.memorizedItems.includes(itemId);
      const memorizedItems = exists
        ? prev.memorizedItems.filter((id) => id !== itemId)
        : [...prev.memorizedItems, itemId];
      const totalStars = exists
        ? Math.max(0, prev.totalStars - 15)
        : prev.totalStars + 15;
      return { ...prev, memorizedItems, totalStars };
    });
  };

  const handleStartQuiz = (target: string | 'campuran') => {
    stopSpeech();
    setQuizTarget(target);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishQuiz = (
    target: string | 'campuran',
    scorePercent: number,
    starsEarned: number
  ) => {
    setProgress((prev) => {
      const prevBest = prev.quizBestScores[target] ?? 0;
      const nextBest = Math.max(prevBest, scorePercent);
      return {
        ...prev,
        quizBestScores: { ...prev.quizBestScores, [target]: nextBest },
        totalStars: prev.totalStars + starsEarned,
      };
    });
  };

  const handleUpdateProfile = (studentName: string, studentClass: string) => {
    setProgress((prev) => ({ ...prev, studentName, studentClass }));
  };

  const handleResetProgress = () => {
    const fresh = clearProgress();
    setProgress(fresh);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9F7] text-[#142921]">
      <Header
        activeView={view}
        totalStars={progress.totalStars}
        onNavigate={navigate}
        onStartQuickQuiz={() => handleStartQuiz('campuran')}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-5 sm:pt-7 pb-26 md:pb-12">
        {view === 'home' && (
          <HomeView
            progress={progress}
            onOpenSubject={handleOpenSubject}
            onStartQuiz={handleStartQuiz}
            onOpenHafalan={() => navigate('hafalan')}
          />
        )}

        {view === 'subjects' && (
          <SubjectView
            selectedSubjectId={selectedSubjectId}
            selectedLessonId={selectedLessonId}
            progress={progress}
            onSelectSubject={(id) => handleOpenSubject(id)}
            onSelectLesson={handleSelectLesson}
            onToggleLessonComplete={handleToggleLessonComplete}
            onStartQuiz={handleStartQuiz}
            onBackHome={() => navigate('home')}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            quizTarget={quizTarget}
            onFinishQuiz={handleFinishQuiz}
            onChangeTarget={setQuizTarget}
            onBackHome={() => navigate('home')}
          />
        )}

        {view === 'hafalan' && (
          <HafalanView progress={progress} onToggleMemorized={handleToggleMemorized} />
        )}

        {view === 'progress' && (
          <ProgressView
            progress={progress}
            onUpdateProfile={handleUpdateProfile}
            onResetProgress={handleResetProgress}
            onOpenSubject={(id) => handleOpenSubject(id)}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#DCE6E0] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between text-xs text-[#4D665C]">
          <span>CeriaMu Kelas 2 · Aplikasi Belajar Siswa SD Muhammadiyah</span>
          <span>Progres tersimpan otomatis di perangkat ini</span>
        </div>
      </footer>
    </div>
  );
}
