import { Question } from '../types/school';

export const EXTRA_QUESTIONS: Question[] = [
  // Matematika (turli sinflar va mavzular)
  {
    id: 'mat-ex-1',
    semanticKey: 'mat-sonlar-juft-toq-1',
    subjectId: 'matematika',
    topicId: 'mat-sonlar',
    grades: [1, 2, 3],
    difficulty: 'oson',
    prompt: 'Quyidagi sonlardan qaysi biri eng katta ikki xonali juft son?',
    options: ['99', '98', '96', '100'],
    correctIndex: 1,
    explanation: {
      summary: 'Eng katta ikki xonali son 99 (toq), undan oldingi juft son esa 98.',
      steps: [
        { title: '1. Ikki xonali sonlar', content: '10 dan 99 gacha bo‘lgan sonlar ikki xonali; 100 uch xonali.' },
        { title: '2. Juftlik sharti', content: 'Juft son 0, 2, 4, 6, 8 raqami bilan tugaydi. Demak, eng kattasi 98.' },
      ],
    },
  },
  {
    id: 'mat-ex-2',
    semanticKey: 'mat-funksiyalar-chiziqli-1',
    subjectId: 'matematika',
    topicId: 'mat-funksiyalar',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'y = 3x − 4 chiziqli funksiyada x = 5 bo‘lganda y ning qiymatini toping.',
    options: ['11', '19', '15', '9'],
    correctIndex: 0,
    explanation: {
      summary: 'x o‘rniga 5 qo‘yib hisoblaymiz: 3 × 5 − 4 = 11.',
      formulaOrRule: 'y(5) = 3(5) − 4',
      steps: [
        { title: '1. Qiymatni qo‘yish', content: 'y = 3 · 5 − 4 = 15 − 4 = 11.' },
      ],
    },
  },
  {
    id: 'mat-ex-3',
    semanticKey: 'mat-kasrlar-onli-1',
    subjectId: 'matematika',
    topicId: 'mat-kasrlar',
    grades: [5, 6, 7],
    difficulty: 'qiyin',
    prompt: '0,75 o‘nli kasrni qisqarmas oddiy kasr ko‘rinishida yozing.',
    options: ['7/5', '3/4', '15/20', '4/5'],
    correctIndex: 1,
    explanation: {
      summary: '0,75 = 75/100. Surat va maxrajni 25 ga qisqartirsak, 3/4 hosil bo‘ladi.',
      steps: [
        { title: '1. Oddiy kasrga o‘tkazish', content: '0,75 = 75/100.' },
        { title: '2. Qisqartirish', content: 'EKUB(75, 100) = 25. (75 ÷ 25) / (100 ÷ 25) = 3/4.' },
      ],
    },
  },

  // Geometriya qo'shimcha
  {
    id: 'geo-ex-1',
    semanticKey: 'geo-qoshni-burchak-1',
    subjectId: 'geometriya',
    topicId: 'geo-burchak',
    grades: [7, 8, 9],
    difficulty: 'oson',
    prompt: 'Qo‘shni burchaklardan biri 125° ga teng. Ikkinchi qo‘shni burchakni toping.',
    options: ['55°', '65°', '45°', '35°'],
    correctIndex: 0,
    explanation: {
      summary: 'Qo‘shni burchaklarning yig‘indisi har doim 180° ga teng.',
      formulaOrRule: 'α + β = 180°',
      steps: [
        { title: '1. Hisoblash', content: '180° − 125° = 55°.' },
      ],
    },
  },

  // Fizika Issiqlik
  {
    id: 'fiz-ex-1',
    semanticKey: 'fiz-issiqlik-q-1',
    subjectId: 'fizika',
    topicId: 'fiz-issiqlik',
    grades: [8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Massasi 2 kg bo‘lgan suvni (c = 4200 J/(kg·°C)) 20 °C dan 70 °C gacha isitish uchun qancha issiqlik miqdori kerak?',
    options: ['420 kJ', '210 kJ', '840 kJ', '42 kJ'],
    correctIndex: 0,
    explanation: {
      summary: 'Issiqlik miqdori Q = c·m·Δt formulasi bilan hisoblanadi: 4200 × 2 × 50 = 420 000 J = 420 kJ.',
      formulaOrRule: 'Q = c · m · (t₂ − t₁)',
      steps: [
        { title: '1. Harorat o‘zgarishi', content: 'Δt = 70°C − 20°C = 50°C.' },
        { title: '2. Hisoblash', content: 'Q = 4200 · 2 · 50 = 420 000 J = 420 kJ.' },
      ],
    },
  },

  // Kimyo Elementlar
  {
    id: 'kim-ex-1',
    semanticKey: 'kim-element-belgi-1',
    subjectId: 'kimyo',
    topicId: 'kim-element',
    grades: [7, 8, 9],
    difficulty: 'oson',
    prompt: 'Temir kimyoviy elementining xalqaro kimyoviy belgisi qaysi?',
    options: ['Te', 'Fe', 'Cu', 'Ag'],
    correctIndex: 1,
    explanation: {
      summary: 'Temirning lotincha nomi "Ferrum" bo‘lgani uchun kimyoviy belgisi Fe dir.',
      steps: [
        { title: '1. Belgilar ma’nosi', content: 'Fe — Temir (Ferrum), Cu — Mis (Cuprum), Ag — Kumush (Argentum).' },
      ],
    },
  },

  // Biologiya Hayvonlar va Evolyutsiya
  {
    id: 'bio-ex-1',
    semanticKey: 'bio-hayvon-sutemizuvchi-1',
    subjectId: 'biologiya',
    topicId: 'bio-hayvon',
    grades: [6, 7, 8],
    difficulty: 'oson',
    prompt: 'Quyidagi hayvonlardan qaysi biri sutemizuvchilar sinfiga kiradi?',
    options: ['Timsoh', 'Delfin', 'Pingvin', 'Akula'],
    correctIndex: 1,
    explanation: {
      summary: 'Delfin suvda yashasa ham, o‘pka bilan nafas oladi va bolasini sut bilan boqadi — u sutemizuvchi.',
      steps: [
        { title: '1. Sinflar tahlili', content: 'Timsoh — sudralib yuruvchi, Pingvin — qush, Akula — tog‘ayli baliq, Delfin — sutemizuvchi.' },
      ],
    },
  },
  {
    id: 'bio-ex-2',
    semanticKey: 'bio-evolyutsiya-darvin-1',
    subjectId: 'biologiya',
    topicId: 'bio-evolyutsiya',
    grades: [10, 11],
    difficulty: 'orta',
    prompt: 'Charlz Darvin ta’limotiga ko‘ra evolyutsiyaning asosiy harakatlantiruvchi kuchi nima?',
    options: ['Iqlimning bir xilligi', 'Tabiiy tanlanish', 'Sun’iy urchitish', 'Organlar mashq qilmasligi'],
    correctIndex: 1,
    explanation: {
      summary: 'Darvin nazariyasiga ko‘ra irsiy o‘zgaruvchanlik va yashash uchun kurash natijasida tabiiy tanlanish ro‘y beradi.',
      steps: [
        { title: '1. Evolyutsiya omillari', content: 'Muhitga eng yaxshi moslashgan individlar omon qoladi va nasl qoldiradi — bu tabiiy tanlanishdir.' },
      ],
    },
  },

  // Ona tili boshlang'ich
  {
    id: 'ona-ex-1',
    semanticKey: 'ona-fonetika-bogin-1',
    subjectId: 'ona-tili',
    topicId: 'ona-fonetika',
    grades: [1, 2, 3, 4],
    difficulty: 'oson',
    prompt: '"Maktabimiz" so‘zi nechta bo‘g‘indan iborat?',
    options: ['3 ta', '4 ta', '5 ta', '2 ta'],
    correctIndex: 1,
    explanation: {
      summary: 'So‘zda nechta unli tovush bo‘lsa, shuncha bo‘g‘in bo‘ladi: mak-ta-bi-miz (4 ta unli: a, a, i, i).',
      formulaOrRule: 'Bo‘g‘inlar soni = Unli tovushlar soni',
      steps: [
        { title: '1. Bo‘g‘inlarga ajratish', content: 'mak - ta - bi - miz (4 ta bo‘g‘in).' },
      ],
    },
  },

  // Ingliz tili boshlang'ich
  {
    id: 'eng-ex-1',
    semanticKey: 'eng-vocab-colors-1',
    subjectId: 'ingliz-tili',
    topicId: 'eng-vocab',
    grades: [1, 2, 3],
    difficulty: 'oson',
    prompt: 'Ingliz tilida "yashil" rangi qanday aytiladi?',
    options: ['Blue', 'Yellow', 'Green', 'Red'],
    correctIndex: 2,
    explanation: {
      summary: 'Green — yashil; Blue — ko‘k; Yellow — sariq; Red — qizil.',
      steps: [
        { title: '1. Lug‘at tahlili', content: 'Green = yashil rang.' },
      ],
    },
  },

  // Geografiya Plan va xarita
  {
    id: 'geg-ex-1',
    semanticKey: 'geg-plan-kompas-1',
    subjectId: 'geografiya',
    topicId: 'geg-plan',
    grades: [5, 6, 7],
    difficulty: 'oson',
    prompt: 'Ufqning shimoliy yo‘nalishidan soat strelkasi bo‘ylab o‘lchanadigan burchak nima deb ataladi?',
    options: ['Masshtab', 'Azimut', 'Meridian', 'Parallel'],
    correctIndex: 1,
    explanation: {
      summary: 'Azimut — shimol yo‘nalishidan (0°) soat strelkasi bo‘ylab obyektgacha o‘lchanadigan gorizontal burchak.',
      steps: [
        { title: '1. Yo‘nalish burchaklari', content: 'Shimol — 0°, Sharq — 90°, Janub — 180°, G‘arb — 270°.' },
      ],
    },
  },

  // Informatika tarmoq
  {
    id: 'inf-ex-1',
    semanticKey: 'inf-tarmoq-http-1',
    subjectId: 'informatika',
    topicId: 'inf-tarmoq',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Veb-brauzer va server o‘rtasida ma’lumotlarni shifrlangan (xavfsiz) tarzda uzatuvchi protokol qaysi?',
    options: ['HTTP', 'HTTPS', 'FTP', 'SMTP'],
    correctIndex: 1,
    explanation: {
      summary: 'HTTPS (HyperText Transfer Protocol Secure) SSL/TLS shifrlash yordamida ma’lumotlar xavfsizligini ta’minlaydi.',
      steps: [
        { title: '1. Protokollar farqi', content: 'HTTP — shifrlanmagan; HTTPS — TLS/SSL bilan himoyalangan; SMTP — elektron pochta uchun.' },
      ],
    },
  },

  // O'zbekiston tarixi Qadimgi va Xonliklar
  {
    id: 'ozt-ex-1',
    semanticKey: 'ozt-qadimgi-avesto-1',
    subjectId: 'ozbekiston-tarixi',
    topicId: 'ozt-qadimgi',
    grades: [5, 6, 7, 8, 9],
    difficulty: 'orta',
    prompt: 'Zardushtiylik dinining muqaddas kitobi "Avesto" ning 2700 yilligi O‘zbekistonda qachon keng nishonlandi?',
    options: ['1995-yil', '2001-yil', '2006-yil', '1999-yil'],
    correctIndex: 1,
    explanation: {
      summary: 'YUNESKO qaroriga ko‘ra 2001-yilda Xorazmda "Avesto" yaratilganining 2700 yilligi xalqaro miqyosda nishonlangan.',
      steps: [
        { title: '1. Tarixiy ahamiyati', content: '"Avesto" Markaziy Osiyo xalqlarining eng qadimgi yozma yodgorliklaridan biridir.' },
      ],
    },
  },

  // Jahon tarixi Buyuk shaxslar
  {
    id: 'jht-ex-1',
    semanticKey: 'jht-shaxslar-iskandar-1',
    subjectId: 'jahon-tarixi',
    topicId: 'jht-shaxslar',
    grades: [5, 6, 7, 8, 9],
    difficulty: 'orta',
    prompt: 'Miloddan avvalgi IV asrda Sharqqa yurish qilib, ulkan saltanat barpo etgan makedoniyalik sarkarda kim?',
    options: ['Yuliy Sezar', 'Aleksandr Makedonskiy', 'Gannibal', 'Kir II'],
    correctIndex: 1,
    explanation: {
      summary: 'Aleksandr Makedonskiy (Sharqda Iskandar Zulqarnayn) miloddan avvalgi 334–323-yillarda Yunonistondan Hindistongacha cho‘zilgan imperiya tuzgan.',
      steps: [
        { title: '1. Tarixiy fakt', content: 'Mil. avv. 329–327-yillarda u Markaziy Osiyoda Spitamen boshchiligidagi qattiq qarshilikka duch kelgan.' },
      ],
    },
  },

  // Rus tili glagol
  {
    id: 'rus-ex-1',
    semanticKey: 'rus-glagol-zamon-1',
    subjectId: 'rus-tili',
    topicId: 'rus-glagol',
    grades: [4, 5, 6, 7, 8, 9],
    difficulty: 'orta',
    prompt: 'Qaysi gapda fe’l kelasi zamonda (будущее время) qo‘llangan?',
    options: ['Мы читаем книгу.', 'Вчера шёл дождь.', 'Завтра мы пойдём в музей.', 'Дети играют во дворе.'],
    correctIndex: 2,
    explanation: {
      summary: '"Завтра мы пойдём в музей" ("Ertaga biz muzeyga boramiz") gapida "пойдём" kelasi zamon fe’lidir.',
      steps: [
        { title: '1. Zamon tahlili', content: 'читаем / играют — hozirgi zamon; шёл — o‘tgan zamon; пойдём — kelasi zamon.' },
      ],
    },
  },
];
