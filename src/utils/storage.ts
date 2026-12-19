import type { StudentProgress } from '../types';

const STORAGE_KEY = 'ceriamu_kelas2_progress_v1';

function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultProgress(): StudentProgress {
  return {
    studentName: 'Aisyah',
    studentClass: '2A SD Muhammadiyah',
    completedLessons: [],
    memorizedItems: [],
    quizBestScores: {},
    totalStars: 0,
    streakDays: 1,
    lastActiveDate: todayIso(),
    lastVisited: null,
  };
}

export function loadProgress(): StudentProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const today = todayIso();
    let streak = typeof parsed.streakDays === 'number' && parsed.streakDays > 0 ? parsed.streakDays : 1;
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const prev = new Date(`${parsed.lastActiveDate}T00:00:00`);
      const curr = new Date(`${today}T00:00:00`);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streak += 1;
      } else if (diffDays > 1) {
        streak = 1;
      }
    }

    return {
      studentName: typeof parsed.studentName === 'string' && parsed.studentName.trim() ? parsed.studentName : 'Aisyah',
      studentClass: typeof parsed.studentClass === 'string' && parsed.studentClass.trim() ? parsed.studentClass : '2A SD Muhammadiyah',
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      memorizedItems: Array.isArray(parsed.memorizedItems) ? parsed.memorizedItems : [],
      quizBestScores: parsed.quizBestScores && typeof parsed.quizBestScores === 'object' ? parsed.quizBestScores : {},
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
      streakDays: streak,
      lastActiveDate: today,
      lastVisited: parsed.lastVisited ?? null,
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted webviews
  }
}

export function clearProgress(): StudentProgress {
  const fresh = createDefaultProgress();
  saveProgress(fresh);
  return fresh;
}
