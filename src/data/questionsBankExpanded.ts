import { Question } from '../types/school';

export const EXPANDED_QUESTIONS: Question[] = [
  // Matematika qo'shimcha (1-11 sinflar)
  {
    id: 'mat-exp-1',
    semanticKey: 'mat-sonlar-rim-1',
    subjectId: 'matematika',
    topicId: 'mat-sonlar',
    grades: [3, 4, 5, 6],
    difficulty: 'oson',
    prompt: 'Rim raqamlari bilan yozilgan XXIV soni o‘nlik sanoq sistemasida nimaga teng?',
    options: ['26', '24', '14', '34'],
    correctIndex: 1,
    explanation: {
      summary: 'X = 10, IV = 4 bo‘lgani uchun XXIV = 10 + 10 + 4 = 24.',
      steps: [
        { title: '1. Rim raqamlari qiymati', content: 'X = 10, V = 5, I = 1. Kichik raqam kattasidan oldin kelsa ayriladi: IV = 5 − 1 = 4.' },
        { title: '2. Yig‘indi', content: '10 + 10 + 4 = 24.' },
      ],
    },
  },
  {
    id: 'mat-exp-2',
    semanticKey: 'mat-amallar-bolish-qoldiq-1',
    subjectId: 'matematika',
    topicId: 'mat-amallar',
    grades: [3, 4, 5],
    difficulty: 'orta',
    prompt: '73 sonini 8 ga bo‘lganda bo‘linma va qoldiq nechaga teng bo‘ladi?',
    options: ['Bo‘linma 8, qoldiq 9', 'Bo‘linma 9, qoldiq 1', 'Bo‘linma 9, qoldiq 2', 'Bo‘linma 7, qoldiq 17'],
    correctIndex: 1,
    explanation: {
      summary: '73 = 8 × 9 + 1. Qoldiq doimo bo‘luvchidan kichik bo‘ladi (1 < 8).',
      formulaOrRule: 'a = b · q + r,   0 ≤ r < b',
      steps: [
        { title: '1. Eng yaqin ko‘paytma', content: '8 × 9 = 72.' },
        { title: '2. Qoldiqni topish', content: '73 − 72 = 1.' },
      ],
    },
  },
  {
    id: 'mat-exp-3',
    semanticKey: 'mat-foizlar-nisbat-1',
    subjectId: 'matematika',
    topicId: 'mat-foizlar',
    grades: [6, 7, 8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Sinfdagi 30 nafar o‘quvchidan 18 nafari sport to‘garagiga qatnashadi. O‘quvchilarning necha foizi to‘garakka qatnashmaydi?',
    options: ['60%', '40%', '45%', '30%'],
    correctIndex: 1,
    explanation: {
      summary: 'Qatnashmaydiganlar soni 30 − 18 = 12 nafar, bu esa (12 / 30) × 100% = 40%.',
      steps: [
        { title: '1. Qatnashmaydiganlar soni', content: '30 − 18 = 12 nafar.' },
        { title: '2. Foizni hisoblash', content: '(12 / 30) × 100% = 0,4 × 100% = 40%.' },
      ],
    },
  },

  // Algebra
  {
    id: 'alg-exp-1',
    semanticKey: 'alg-kopaytirish-farq-1',
    subjectId: 'algebra',
    topicId: 'alg-kopaytirish',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: '49² − 39² ifodaning qiymatini qulay usul bilan hisoblang.',
    options: ['880', '88', '100', '780'],
    correctIndex: 0,
    explanation: {
      summary: 'Kvadratlar ayirmasi formulasini qo‘llaymiz: (49 − 39)(49 + 39) = 10 × 88 = 880.',
      formulaOrRule: 'a² − b² = (a − b)(a + b)',
      steps: [
        { title: '1. Ko‘paytuvchilarga ajratish', content: '(49 − 39) × (49 + 39).' },
        { title: '2. Hisoblash', content: '10 × 88 = 880.' },
      ],
    },
  },
  {
    id: 'alg-exp-2',
    semanticKey: 'alg-progressiya-geom-1',
    subjectId: 'algebra',
    topicId: 'alg-progressiya',
    grades: [9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Geometrik progressiyada b₁ = 3, maxraj q = 2 bo‘lsa, dastlabki 4 ta hadining yig‘indisi (S₄) nechaga teng?',
    options: ['45', '48', '30', '24'],
    correctIndex: 0,
    explanation: {
      summary: 'Hadlar: 3, 6, 12, 24. Yig‘indi: 3 + 6 + 12 + 24 = 45.',
      formulaOrRule: 'Sₙ = b₁ · (qⁿ − 1) / (q − 1)',
      steps: [
        { title: '1. Formuladan foydalanish', content: 'S₄ = 3 · (2⁴ − 1) / (2 − 1) = 3 · (16 − 1) / 1 = 45.' },
      ],
    },
  },

  // Geometriya
  {
    id: 'geo-exp-1',
    semanticKey: 'geo-romb-diagonallar-1',
    subjectId: 'geometriya',
    topicId: 'geo-turtburchak',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Diagonallari 12 sm va 16 sm bo‘lgan rombning yuzini toping.',
    options: ['192 sm²', '96 sm²', '48 sm²', '56 sm²'],
    correctIndex: 1,
    explanation: {
      summary: 'Rombning yuzi uning diagonallari ko‘paytmasining yarmiga teng.',
      formulaOrRule: 'S = (d₁ · d₂) / 2',
      steps: [
        { title: '1. Hisoblash', content: 'S = (12 × 16) / 2 = 192 / 2 = 96 sm².' },
      ],
    },
  },

  // Ona tili & Adabiyot
  {
    id: 'ona-exp-1',
    semanticKey: 'ona-morfologiya-olmosh-1',
    subjectId: 'ona-tili',
    topicId: 'ona-morfologiya',
    grades: [5, 6, 7, 8],
    difficulty: 'orta',
    prompt: 'Qaysi qatorda faqat kishilik olmoshlari berilgan?',
    options: ['Bu, shu, o‘sha', 'Men, sen, ular', 'Kim, nima, qayer', 'Hamma, barcha, har kim'],
    correctIndex: 1,
    explanation: {
      summary: 'Kishilik olmoshlari 3 ta shaxsning birlik va ko‘plik shakllaridir: men, sen, u, biz, siz, ular.',
      steps: [
        { title: '1. Olmosh turlari', content: 'Bu, shu, o‘sha — ko‘rsatish; kim, nima — so‘roq; hamma, barcha — belgilash olmoshi.' },
      ],
    },
  },
  {
    id: 'ada-exp-1',
    semanticKey: 'ada-bobur-asar-1',
    subjectId: 'adabiyot',
    topicId: 'ada-mumtoz',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Zahiriddin Muhammad Boburning jahon adabiyotida mashhur memuar (esdalik) asari qaysi?',
    options: ['Kutadg‘u bilig', 'Boburnoma', 'Devoni lug‘otit turk', 'Shajarayi turk'],
    correctIndex: 1,
    explanation: {
      summary: '"Boburnoma" eski o‘zbek (chig‘atoy) tilida yozilgan tarixiy-memuar va adabiy durdona asardir.',
      steps: [
        { title: '1. Asar mazmuni', content: 'Unda XV asr oxiri – XVI asr boshlaridagi Movarounnahr, Afg‘oniston va Hindiston tarixi, tabiati va madaniyati tasvirlangan.' },
      ],
    },
  },
  {
    id: 'ada-exp-2',
    semanticKey: 'ada-nazariya-tashbeh-1',
    subjectId: 'adabiyot',
    topicId: 'ada-nazariya',
    grades: [8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Ikki narsa yoki hodisani o‘xshash belgisiga ko‘ra qiyoslashga asoslangan badiiy san’at qanday nomlanadi?',
    options: ['Tazod', 'Tashbeh', 'Mubolag‘a', 'Tajnis'],
    correctIndex: 1,
    explanation: {
      summary: 'Tashbeh (o‘xshatish) — biror narsani ikkinchisiga o‘xshatib tasvirlash san’atidir.',
      steps: [
        { title: '1. Badiiy san’atlar', content: 'Tazod — zid qo‘yish; Mubolag‘a — bo‘rttirish; Tajnis — shakldosh so‘zlardan foydalanish.' },
      ],
    },
  },

  // Ingliz & Rus tillari
  {
    id: 'eng-exp-1',
    semanticKey: 'eng-modal-must-1',
    subjectId: 'ingliz-tili',
    topicId: 'eng-grammar',
    grades: [5, 6, 7, 8, 9],
    difficulty: 'orta',
    prompt: 'To‘g‘ri modal fe’lni tanlang: "Students _____ obey school rules."',
    options: ['must', 'cans', 'may to', 'must to'],
    correctIndex: 0,
    explanation: {
      summary: 'Modal fe’l "must" qat’iy majburiyatni bildiradi va undan keyin "to" yuklamasisiz fe’l keladi.',
      formulaOrRule: 'Subject + must + V₁ (bare infinitive)',
      steps: [
        { title: '1. Grammatik qoida', content: '"must" va "can" modal fe’llaridan keyin "to" qo‘yilmaydi.' },
      ],
    },
  },
  {
    id: 'rus-exp-1',
    semanticKey: 'rus-chislo-koplik-1',
    subjectId: 'rus-tili',
    topicId: 'rus-fonetika',
    grades: [2, 3, 4, 5, 6],
    difficulty: 'oson',
    prompt: '"Книга" (kitob) so‘zining ko‘plik (множественное число) shakli qaysi?',
    options: ['книгы', 'книги', 'книгов', 'книга'],
    correctIndex: 1,
    explanation: {
      summary: 'Rus tili imlo qoidasiga ko‘ra г, к, х harflaridan keyin "ы" emas, "и" yoziladi: книги.',
      formulaOrRule: 'г, к, х + и  (ы yozilmaydi!)',
      steps: [
        { title: '1. Orfografiya qoidasi', content: 'Ж, ш, щ, ч, г, к, х undoshlaridan keyin doimo "и" yoziladi.' },
      ],
    },
  },

  // Tabiiy fanlar, Tarbiya, Huquq, Iqtisodiyot, Astronomiya
  {
    id: 'tab-exp-1',
    semanticKey: 'tab-tirik-qon-1',
    subjectId: 'tabiiy-fanlar',
    topicId: 'tab-tirik',
    grades: [2, 3, 4, 5, 6],
    difficulty: 'orta',
    prompt: 'O‘simliklar tuproqdan suv va mineral moddalarni qaysi a’zosi orqali shimib oladi?',
    options: ['Barg', 'Gul', 'Ildiz', 'Meva'],
    correctIndex: 2,
    explanation: {
      summary: 'Ildiz o‘simlikni tuproqqa mustahkamlaydi hamda suv va unda erigan mineral tuzlarni so‘rib oladi.',
      steps: [
        { title: '1. A’zolar vazifasi', content: 'Ildiz — suv va minerallarni so‘rish; Poya — o‘tkazish; Barg — fotosintez.' },
      ],
    },
  },
  {
    id: 'tar-exp-1',
    semanticKey: 'tar-ekologiya-madaniyat-1',
    subjectId: 'tarbiya',
    topicId: 'tar-axloq',
    grades: [1, 2, 3, 4, 5, 6, 7],
    difficulty: 'oson',
    prompt: 'Jamoat joylarida va tabiat qo‘ynida o‘zini tutish madaniyatiga qaysi amal kiradi?',
    options: ['Chiqindilarni maxsus qutiga tashlash', 'Daraxt shoxlarini sindirish', 'Baland ovozda shovqin solish', 'Suvni isrof qilish'],
    correctIndex: 0,
    explanation: {
      summary: 'Atrof-muhitni toza saqlash va chiqindilarni maxsus qutilarga tashlash ekologik va fuqarolik madaniyatining belgisidir.',
      steps: [
        { title: '1. Madaniyat qoidasi', content: 'Tozalik va tabiatni asrash har bir insonning burchidir.' },
      ],
    },
  },
  {
    id: 'huq-exp-1',
    semanticKey: 'huq-bola-huquqi-1',
    subjectId: 'huquq-asoslari',
    topicId: 'huq-fuqaro',
    grades: [8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'BMTning "Bola huquqlari to‘g‘risida"gi Konvensiyasiga ko‘ra, necha yoshgacha bo‘lgan shaxs bola hisoblanadi?',
    options: ['14 yoshgacha', '16 yoshgacha', '18 yoshgacha', '21 yoshgacha'],
    correctIndex: 2,
    explanation: {
      summary: 'Konvensiyaning 1-moddasiga ko‘ra, agar milliy qonunchilikda voyaga yetish ertaroq belgilanmagan bo‘lsa, 18 yoshga to‘lmagan har bir inson bola hisoblanadi.',
      steps: [
        { title: '1. Xalqaro me’yor', content: 'O‘zbekiston qonunchiligida ham 18 yosh to‘liq muomala layoqati (voyaga yetish) yoshi sanaladi.' },
      ],
    },
  },
  {
    id: 'iqt-exp-1',
    semanticKey: 'iqt-byudjet-defitsit-1',
    subjectId: 'iqtisodiyot',
    topicId: 'iqt-moliya',
    grades: [9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Davlat byudjetining xarajatlari uning daromadlaridan ortib ketishi holati qanday ataladi?',
    options: ['Byudjet profitsiti', 'Byudjet taqchilligi (defitsit)', 'Byudjet balansi', 'Kapitalizatsiya'],
    correctIndex: 1,
    explanation: {
      summary: 'Xarajatlar > Daromadlar bo‘lsa — byudjet taqchilligi (defitsit); Daromadlar > Xarajatlar bo‘lsa — profitsit deyiladi.',
      steps: [
        { title: '1. Byudjet holatlari', content: 'Daromad = Xarajat (muvozanat); Daromad > Xarajat (profitsit); Daromad < Xarajat (defitsit).' },
      ],
    },
  },
  {
    id: 'ast-exp-1',
    semanticKey: 'ast-quyosh-tartib-1',
    subjectId: 'astronomiya',
    topicId: 'ast-quyosh',
    grades: [10, 11],
    difficulty: 'oson',
    prompt: 'Quyoshga eng yaqin joylashgan sayyora qaysi?',
    options: ['Venera', 'Merkuriy', 'Mars', 'Yer'],
    correctIndex: 1,
    explanation: {
      summary: 'Sayyoralar Quyoshdan uzoqlashish tartibida: Merkuriy, Venera, Yer, Mars, Yupiter, Saturn, Uran, Neptun.',
      steps: [
        { title: '1. Tartib', content: 'Merkuriy Quyosh atrofini atigi 88 Yer kunida aylanib chiqadi.' },
      ],
    },
  },
  {
    id: 'geg-exp-1',
    semanticKey: 'geg-okean-tinch-1',
    subjectId: 'geografiya',
    topicId: 'geg-materik',
    grades: [5, 6, 7, 8, 9],
    difficulty: 'oson',
    prompt: 'Yer yuzidagi eng katta va eng chuqur okean qaysi?',
    options: ['Atlantika okeani', 'Hind okeani', 'Tinch okeani', 'Shimoliy Muz okeani'],
    correctIndex: 2,
    explanation: {
      summary: 'Tinch okeani dunyo okeani maydonining qariyb yarmini egallaydi va unda eng chuqur Mariana botig‘i (11 022 m) joylashgan.',
      steps: [
        { title: '1. Dalil', content: 'Tinch okeani maydoni ~178,7 mln km².' },
      ],
    },
  },
  {
    id: 'ozt-exp-1',
    semanticKey: 'ozt-xonlik-jadid-1',
    subjectId: 'ozbekiston-tarixi',
    topicId: 'ozt-xonlik',
    grades: [8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Turkistonda jadidchilik harakatining asoschilaridan biri, "Padarkush" dramasining muallifi kim?',
    options: ['Munavvarqori Abdurashidxonov', 'Mahmudxo‘ja Behbudiy', 'Abdulla Avloniy', 'Abdurauf Fitrat'],
    correctIndex: 1,
    explanation: {
      summary: 'Mahmudxo‘ja Behbudiy 1911-yilda o‘zbek dramaturgiyasining ilk namunasi — "Padarkush" pyesasini yozgan.',
      steps: [
        { title: '1. Tarixiy ahamiyati', content: 'Asarda ilmsizlik va jaholatning ayanchli oqibatlari ochib berilib, yangi usul maktablarining zarurligi targ‘ib qilingan.' },
      ],
    },
  },
  {
    id: 'jht-exp-1',
    semanticKey: 'jht-voqea-bmt-1',
    subjectId: 'jahon-tarixi',
    topicId: 'jht-voqealar',
    grades: [9, 10, 11],
    difficulty: 'orta',
    prompt: 'Birlashgan Millatlar Tashkiloti (BMT) qaysi yili tashkil etilgan?',
    options: ['1918-yil', '1945-yil', '1950-yil', '1991-yil'],
    correctIndex: 1,
    explanation: {
      summary: 'BMT Ikkinchi jahon urushidan so‘ng 1945-yil 24-oktabrda xalqaro tinchlik va xavfsizlikni ta’minlash maqsadida tuzilgan.',
      steps: [
        { title: '1. O‘zbekiston va BMT', content: 'O‘zbekiston 1992-yil 2-martda BMTning teng huquqli a’zosiga aylangan.' },
      ],
    },
  },
  {
    id: 'inf-exp-1',
    semanticKey: 'inf-algoritm-tsikl-1',
    subjectId: 'informatika',
    topicId: 'inf-algoritm',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Dasturlashda ma’lum bir shart bajarilgunga qadar amallarni qayta-qayta bajaruvchi tuzilma nima deb ataladi?',
    options: ['Chiziqli tuzilma', 'Takrorlanuvchi (tsikl) tuzilma', 'O‘zgaruvchi', 'Massiv'],
    correctIndex: 1,
    explanation: {
      summary: 'Takrorlanuvchi (tsikl / loop) algoritm bir xil harakatlarni belgilangan shart asosida takrorlaydi (masalan, for, while).',
      steps: [
        { title: '1. Algoritm turlari', content: 'Chiziqli (ketma-ket), tarmoqlanuvchi (if/else), takrorlanuvchi (for/while).' },
      ],
    },
  },
  {
    id: 'kim-exp-1',
    semanticKey: 'kim-molekula-valentlik-1',
    subjectId: 'kimyo',
    topicId: 'kim-molekula',
    grades: [7, 8, 9],
    difficulty: 'orta',
    prompt: 'CO₂ (karbonat angidrid) molekulasida uglerodning valentligi nechaga teng?',
    options: ['II', 'III', 'IV', 'I'],
    correctIndex: 2,
    explanation: {
      summary: 'Kislorodning valentligi doimo II. 2 ta kislorod atomining umumiy valentligi 2 × 2 = 4 bo‘lgani uchun 1 ta uglerod atomi IV valentli.',
      formulaOrRule: 'Valentlik(C) × 1 = Valentlik(O) × 2  ⇒  4',
      steps: [
        { title: '1. O‘zgarmas valentlik', content: 'Kislorod (O) = II valentli.' },
        { title: '2. Hisoblash', content: '2 × 2 / 1 = IV.' },
      ],
    },
  },
  {
    id: 'fiz-exp-1',
    semanticKey: 'fiz-kuch-ogirlik-1',
    subjectId: 'fizika',
    topicId: 'fiz-kuch',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Massasi 5 kg bo‘lgan jismga Yer tomonidan ta’sir etuvchi og‘irlik kuchini toping (g ≈ 10 N/kg).',
    options: ['5 N', '50 N', '0,5 N', '15 N'],
    correctIndex: 1,
    explanation: {
      summary: 'Og‘irlik kuchi F_og = m · g formula orqali topiladi: 5 kg × 10 N/kg = 50 N.',
      formulaOrRule: 'F = m · g',
      steps: [
        { title: '1. Berilgan', content: 'm = 5 kg, g = 10 N/kg.' },
        { title: '2. Hisoblash', content: 'F = 5 × 10 = 50 N.' },
      ],
    },
  },
];
