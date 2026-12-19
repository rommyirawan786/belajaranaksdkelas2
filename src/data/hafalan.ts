import { CORE_SUBJECTS } from './curriculumCore';
import { EXTRA_SUBJECTS } from './curriculumExtra';
import type { HafalanItem, Subject } from '../types';
import heroImg from '../assets/images/hero_belajar_muhammadiyah_longpants_1797671562905.jpg';
import islamiImg from '../assets/images/subj_islami_kemuh_1797640297321.jpg';
import mathImg from '../assets/images/subj_matematika_sains_1797640298443.jpg';
import langImg from '../assets/images/subj_bahasa_dunia_1797640298885.jpg';
import artsImg from '../assets/images/subj_seni_pjok_1797640298578.jpg';

export const ALL_SUBJECTS: Subject[] = [...CORE_SUBJECTS, ...EXTRA_SUBJECTS];

export const HAFALAN_ITEMS: HafalanItem[] = [
  {
    id: 'haf-ikhlas',
    type: 'surah',
    title: 'QS. Al-Ikhlas',
    subtitle: '4 Ayat · Makkiyah',
    translation: 'Menegaskan bahwa Allah Swt. Maha Esa dan tempat bergantung segala sesuatu.',
    verses: [
      {
        arabic: 'قُلْ هُوَ اللّٰهُ أَحَدٌ',
        latin: 'Qul huwallāhu aḥad',
        translation: 'Katakanlah: Dialah Allah, Yang Maha Esa.',
      },
      {
        arabic: 'اَللّٰهُ الصَّمَدُ',
        latin: 'Allāhuṣ-ṣamad',
        translation: 'Allah tempat meminta segala sesuatu.',
      },
      {
        arabic: 'لَمْ يَلِدْ وَلَمْ يُوْلَدْ',
        latin: 'Lam yalid wa lam yūlad',
        translation: 'Allah tidak beranak dan tidak pula diperanakkan.',
      },
      {
        arabic: 'وَلَمْ يَكُنْ لَّهُ كُفُوًا أَحَدٌ',
        latin: 'Wa lam yakul lahū kufuwan aḥad',
        translation: 'Dan tidak ada sesuatu pun yang setara dengan Dia.',
      },
    ],
    speechText: 'قل هو الله أحد. الله الصمد. لم يلد ولم يولد. ولم يكن له كفوا أحد',
    speechLang: 'ar-SA',
  },
  {
    id: 'haf-falaq',
    type: 'surah',
    title: 'QS. Al-Falaq',
    subtitle: '5 Ayat · Makkiyah',
    translation: 'Berlindung kepada Allah Swt. Tuhan yang menguasai waktu subuh.',
    verses: [
      {
        arabic: 'قُلْ أَعُوْذُ بِرَبِّ الْفَلَقِ',
        latin: 'Qul a‘ūżu birabbil-falaq',
        translation: 'Katakanlah: Aku berlindung kepada Tuhan yang menguasai subuh.',
      },
      {
        arabic: 'مِنْ شَرِّ مَا خَلَقَ',
        latin: 'Min syarri mā khalaq',
        translation: 'Dari kejahatan makhluk yang Dia ciptakan.',
      },
      {
        arabic: 'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ',
        latin: 'Wa min syarri gāsiqin iżā waqab',
        translation: 'Dan dari kejahatan malam apabila telah gelap gulita.',
      },
      {
        arabic: 'وَمِنْ شَرِّ النَّفّٰثٰتِ فِي الْعُقَدِ',
        latin: 'Wa min syarrin-naffāṡāti fil-‘uqad',
        translation: 'Dan dari kejahatan perempuan-perempuan penyihir yang meniup buhul.',
      },
      {
        arabic: 'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
        latin: 'Wa min syarri ḥāsidin iżā ḥasad',
        translation: 'Dan dari kejahatan orang yang dengki apabila ia dengki.',
      },
    ],
    speechText: 'قل أعوذ برب الفلق. من شر ما خلق. ومن شر غاسق إذا وقب. ومن شر النفاثات في العقد. ومن شر حاسد إذا حسد',
    speechLang: 'ar-SA',
  },
  {
    id: 'haf-annas',
    type: 'surah',
    title: 'QS. An-Nas',
    subtitle: '6 Ayat · Makkiyah',
    translation: 'Memohon perlindungan kepada Allah dari bisikan keburukan.',
    verses: [
      {
        arabic: 'قُلْ أَعُوْذُ بِرَبِّ النَّاسِ',
        latin: 'Qul a‘ūżu birabbin-nās',
        translation: 'Katakanlah: Aku berlindung kepada Tuhannya manusia.',
      },
      {
        arabic: 'مَلِكِ النَّاسِ',
        latin: 'Malikin-nās',
        translation: 'Raja manusia.',
      },
      {
        arabic: 'إِلٰهِ النَّاسِ',
        latin: 'Ilāhin-nās',
        translation: 'Sembahan manusia.',
      },
      {
        arabic: 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
        latin: 'Min syarril-waswāsil-khannās',
        translation: 'Dari kejahatan bisikan setan yang biasa bersembunyi.',
      },
      {
        arabic: 'الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ',
        latin: 'Allażī yuwaswisu fī ṣudūrin-nās',
        translation: 'Yang membisikkan kejahatan ke dalam dada manusia.',
      },
      {
        arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ',
        latin: 'Minal-jinnati wan-nās',
        translation: 'Dari golongan jin dan manusia.',
      },
    ],
    speechText: 'قل أعوذ برب الناس. ملك الناس. إله الناس. من شر الوسواس الخناس. الذي يوسوس في صدور الناس. من الجنة والناس',
    speechLang: 'ar-SA',
  },
  {
    id: 'doa-belajar',
    type: 'doa',
    title: 'Doa Sebelum Belajar',
    subtitle: 'Dibaca setiap memulai pelajaran',
    arabic: 'رَبِّ زِدْنِيْ عِلْمًا وَارْزُقْنِيْ فَهْمًا',
    latin: 'Rabbī zidnī ‘ilman warzuqnī fahmā',
    translation: 'Ya Tuhanku, tambahkanlah ilmu kepadaku dan berilah aku pemahaman yang baik.',
    speechText: 'رب زدني علما وارزقني فهما',
    speechLang: 'ar-SA',
  },
  {
    id: 'doa-ortu',
    type: 'doa',
    title: 'Doa untuk Kedua Orang Tua',
    subtitle: 'Dibaca sesudah salat lima waktu',
    arabic: 'رَبِّ اغْفِرْ لِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا',
    latin: 'Rabbighfirlī wa liwālidayya warḥamhumā kamā rabbayānī ṣaghīrā',
    translation: 'Ya Allah, ampunilah dosaku dan dosa kedua orang tuaku. Sayangilah mereka seperti mereka menyayangiku sewaktu kecil.',
    speechText: 'رب اغفر لي ولوالدي وارحمهما كما ربياني صغيرا',
    speechLang: 'ar-SA',
  },
  {
    id: 'doa-makan',
    type: 'doa',
    title: 'Doa Sebelum Makan',
    subtitle: 'Adab makan bersama keluarga',
    arabic: 'اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ',
    latin: 'Allāhumma bārik lanā fīmā razaqtanā wa qinā ‘ażāban-nār',
    translation: 'Ya Allah, berkahilah rezeki yang telah Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka.',
    speechText: 'اللهم بارك لنا فيما رزقتنا وقنا عذاب النار',
    speechLang: 'ar-SA',
  },
  {
    id: 'doa-tidur',
    type: 'doa',
    title: 'Doa Sebelum Tidur',
    subtitle: 'Dibaca sebelum tidur malam',
    arabic: 'بِسْمِكَ اللّٰهُمَّ أَحْيَا وَبِسْمِكَ أَمُوْتُ',
    latin: 'Bismikallāhumma aḥyā wa bismika amūt',
    translation: 'Dengan nama-Mu ya Allah aku hidup dan dengan nama-Mu aku mati.',
    speechText: 'باسمك اللهم أحيا وباسمك أموت',
    speechLang: 'ar-SA',
  },
  {
    id: 'janji-pelajar',
    type: 'janji',
    title: 'Janji Pelajar Muhammadiyah',
    subtitle: 'Ikrar kebanggaan siswa SD Muhammadiyah',
    translation: 'Lima janji mulia yang diamalkan pelajar Muhammadiyah di rumah dan di sekolah.',
    verses: [
      { latin: '1. Berjuang menegakkan ajaran Islam.', translation: 'Rajin salat, mengaji, dan berbuat baik setiap hari.' },
      { latin: '2. Hormat dan patuh terhadap orang tua dan guru.', translation: 'Berkata sopan dan mendengarkan nasihat.' },
      { latin: '3. Bersungguh-sungguh dalam menuntut ilmu.', translation: 'Belajar dengan tekun, jujur, dan semangat.' },
      { latin: '4. Bekerja keras, mandiri, dan berprestasi.', translation: 'Tidak mudah menyerah dan gemar mencoba.' },
      { latin: '5. Rela berkorban dan menolong sesama.', translation: 'Suka berbagi dengan teman yang membutuhkan.' },
    ],
    speechText: 'Janji Pelajar Muhammadiyah. Satu, berjuang menegakkan ajaran Islam. Dua, hormat dan patuh terhadap orang tua dan guru. Tiga, bersungguh-sungguh dalam menuntut ilmu. Empat, bekerja keras, mandiri, dan berprestasi. Lima, rela berkorban dan menolong sesama.',
    speechLang: 'id-ID',
  },
];

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  requirementText: string;
  check: (stats: {
    completedCount: number;
    memorizedCount: number;
    totalStars: number;
    quizCount: number;
    bestQuizScore: number;
    muhammadiyahDone: boolean;
    mathScore: number;
  }) => boolean;
}

export const ACHIEVEMENT_BADGES: BadgeDef[] = [
  {
    id: 'langkah-pertama',
    title: 'Langkah Pertama',
    description: 'Menyelesaikan 1 materi pelajaran pertamamu.',
    requirementText: 'Selesaikan 1 materi',
    check: (s) => s.completedCount >= 1,
  },
  {
    id: 'kader-cilik',
    title: 'Kader Cilik',
    description: 'Belajar sejarah dan lambang Muhammadiyah.',
    requirementText: 'Selesaikan 1 materi Kemuhammadiyahan',
    check: (s) => s.muhammadiyahDone,
  },
  {
    id: 'penghafal-cilik',
    title: 'Penghafal Cilik',
    description: 'Berhasil menghafal minimal 2 surah atau doa harian.',
    requirementText: 'Hafal 2 bacaan',
    check: (s) => s.memorizedCount >= 2,
  },
  {
    id: 'jago-hitung',
    title: 'Jago Hitung',
    description: 'Meraih nilai kuis Matematika minimal 80.',
    requirementText: 'Skor Matematika ≥ 80',
    check: (s) => s.mathScore >= 80,
  },
  {
    id: 'bintang-kuis',
    title: 'Bintang Kuis',
    description: 'Menyelesaikan kuis di minimal 3 mata pelajaran.',
    requirementText: 'Ikuti 3 kuis berbeda',
    check: (s) => s.quizCount >= 3,
  },
  {
    id: 'pembelajar-hebat',
    title: 'Pembelajar Hebat',
    description: 'Mengumpulkan 100 bintang belajar!',
    requirementText: 'Kumpulkan 100 bintang',
    check: (s) => s.totalStars >= 100,
  },
];

export const SUBJECT_COVER_IMAGES: Record<Subject['coverGroup'], string> = {
  islami: islamiImg,
  math: mathImg,
  lang: langImg,
  arts: artsImg,
};

export const HERO_IMAGE = heroImg;
