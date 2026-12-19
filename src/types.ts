export type SubjectCategory = 'islami' | 'umum' | 'bahasa_seni';

export type MiniLabType =
  | 'clock'
  | 'place_value'
  | 'multiplication'
  | 'wudu_steps'
  | 'lambang_mu'
  | 'pancasila_symbols';

export interface VocabCard {
  front: string;
  arabic?: string;
  pronunciation?: string;
  back: string;
  example?: string;
  lang?: 'id-ID' | 'en-US' | 'ar-SA';
}

export interface LessonPoint {
  heading: string;
  body: string;
  arabic?: string;
  latin?: string;
  speechText?: string;
  speechLang?: 'id-ID' | 'en-US' | 'ar-SA';
}

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  points: LessonPoint[];
  vocabCards?: VocabCard[];
  miniLab?: MiniLabType;
  tip?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  arabicPrompt?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  category: SubjectCategory;
  categoryLabel: string;
  description: string;
  accentHex: string;
  softBgClass: string;
  accentTextClass: string;
  iconKey:
    | 'book-open'
    | 'sun'
    | 'shield'
    | 'pen-tool'
    | 'calculator'
    | 'globe'
    | 'languages'
    | 'palette'
    | 'heart-pulse'
    | 'compass';
  coverGroup: 'islami' | 'math' | 'lang' | 'arts';
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface HafalanItem {
  id: string;
  type: 'surah' | 'doa' | 'janji';
  title: string;
  subtitle: string;
  arabic?: string;
  latin?: string;
  translation: string;
  verses?: { arabic?: string; latin: string; translation: string }[];
  speechText: string;
  speechLang: 'ar-SA' | 'id-ID';
}

export interface StudentProgress {
  studentName: string;
  studentClass: string;
  completedLessons: string[];
  memorizedItems: string[];
  quizBestScores: Record<string, number>; // subjectId or 'campuran' -> best percentage (0-100)
  totalStars: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  lastVisited: { subjectId: string; lessonId: string } | null;
}

export type AppView = 'home' | 'subjects' | 'quiz' | 'hafalan' | 'progress';
