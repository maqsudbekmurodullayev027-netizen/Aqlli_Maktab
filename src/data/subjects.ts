import { IQCategory, Subject, Topic } from '../types/school';

export const SUBJECT_CATEGORIES: { id: string; label: string }[] = [
  { id: 'all', label: 'Barcha fanlar' },
  { id: 'aniq', label: 'Aniq fanlar' },
  { id: 'tabiiy', label: 'Tabiiy fanlar' },
  { id: 'tillar', label: 'Tillar va adabiyot' },
  { id: 'gumanitar', label: 'Tarix va geografiya' },
  { id: 'ijtimoiy', label: 'Ijtimoiy fanlar' },
  { id: 'iq', label: 'Mantiq va IQ' },
];

export const SUBJECTS: Subject[] = [
  {
    id: 'matematika',
    name: 'Matematika',
    category: 'aniq',
    description: 'Sonlar, arifmetik amallar, kasrlar, foizlar va mantiqiy-amaliy masalalar.',
    accentHex: '#2563EB',
    iconName: 'Calculator',
    minGrade: 1,
    maxGrade: 11,
  },
  {
    id: 'algebra',
    name: 'Algebra',
    category: 'aniq',
    description: 'Algebraik ifodalar, tenglamalar, tengsizliklar, funksiyalar va progressiyalar.',
    accentHex: '#4F46E5',
    iconName: 'Sigma',
    minGrade: 7,
    maxGrade: 11,
  },
  {
    id: 'geometriya',
    name: 'Geometriya',
    category: 'aniq',
    description: 'Planimetriya, uchburchaklar, aylanalar, yuzalar va stereometriya asoslari.',
    accentHex: '#0284C7',
    iconName: 'Triangle',
    minGrade: 7,
    maxGrade: 11,
  },
  {
    id: 'ona-tili',
    name: 'Ona tili',
    category: 'tillar',
    description: 'Fonetika, leksikologiya, morfologiya, sintaksis va imlo qoidalari.',
    accentHex: '#0D9488',
    iconName: 'BookOpen',
    minGrade: 1,
    maxGrade: 11,
  },
  {
    id: 'adabiyot',
    name: 'Adabiyot',
    category: 'tillar',
    description: 'O‘zbek va jahon mumtoz adabiyoti, adabiy turlar va she’riyat nazariyasi.',
    accentHex: '#7C3AED',
    iconName: 'Feather',
    minGrade: 5,
    maxGrade: 11,
  },
  {
    id: 'ingliz-tili',
    name: 'Ingliz tili',
    category: 'tillar',
    description: 'Grammar, tenses, modal verbs, vocabulary va gap qurilishi tahlili.',
    accentHex: '#2563EB',
    iconName: 'Languages',
    minGrade: 1,
    maxGrade: 11,
  },
  {
    id: 'rus-tili',
    name: 'Rus tili',
    category: 'tillar',
    description: 'Grammatika, kelishiklar, fe’l zamonlari, orfografiya va nutq madaniyati.',
    accentHex: '#6366F1',
    iconName: 'MessageSquareText',
    minGrade: 2,
    maxGrade: 11,
  },
  {
    id: 'ozbekiston-tarixi',
    name: 'O‘zbekiston tarixi',
    category: 'gumanitar',
    description: 'Qadimgi davlatchilik, Temuriylar davri, xonliklar va mustaqillik tarixi.',
    accentHex: '#B45309',
    iconName: 'Landmark',
    minGrade: 5,
    maxGrade: 11,
  },
  {
    id: 'jahon-tarixi',
    name: 'Jahon tarixi',
    category: 'gumanitar',
    description: 'Qadimgi sivilizatsiyalar, O‘rta asrlar, Uyg‘onish va yangi davr tarixi.',
    accentHex: '#C2410C',
    iconName: 'ScrollText',
    minGrade: 5,
    maxGrade: 11,
  },
  {
    id: 'geografiya',
    name: 'Geografiya',
    category: 'gumanitar',
    description: 'Materiklar, iqlim mintaqalari, O‘zbekiston tabiati va iqtisodiy geografiya.',
    accentHex: '#059669',
    iconName: 'Globe2',
    minGrade: 5,
    maxGrade: 11,
  },
  {
    id: 'biologiya',
    name: 'Biologiya',
    category: 'tabiiy',
    description: 'Hujayra tuzilishi, botanika, zoologiya, anatomiya, genetika va ekologiya.',
    accentHex: '#16A34A',
    iconName: 'Dna',
    minGrade: 5,
    maxGrade: 11,
  },
  {
    id: 'kimyo',
    name: 'Kimyo',
    category: 'tabiiy',
    description: 'Atom va molekula, davriy jadval, reaksiyalar, kislota va asoslar.',
    accentHex: '#0891B2',
    iconName: 'FlaskConical',
    minGrade: 7,
    maxGrade: 11,
  },
  {
    id: 'fizika',
    name: 'Fizika',
    category: 'tabiiy',
    description: 'Mexanika, harakat, kuch, energiya, issiqlik, elektr va optika qonunlari.',
    accentHex: '#4338CA',
    iconName: 'Atom',
    minGrade: 6,
    maxGrade: 11,
  },
  {
    id: 'informatika',
    name: 'Informatika',
    category: 'aniq',
    description: 'Sanoq sistemalari, algoritmlar, dasturlash asoslari va axborot xavfsizligi.',
    accentHex: '#1D4ED8',
    iconName: 'Cpu',
    minGrade: 5,
    maxGrade: 11,
  },
  {
    id: 'tabiiy-fanlar',
    name: 'Tabiiy fanlar',
    category: 'tabiiy',
    description: 'Atrof-muhit, tabiat hodisalari, moddalar xossasi va ekologik muvozanat.',
    accentHex: '#15803D',
    iconName: 'Leaf',
    minGrade: 1,
    maxGrade: 6,
  },
  {
    id: 'tarbiya',
    name: 'Tarbiya',
    category: 'ijtimoiy',
    description: 'Axloqiy qadriyatlar, mas’uliyat, jamoaviylik, vatanparvarlik va madaniyat.',
    accentHex: '#9333EA',
    iconName: 'HeartHandshake',
    minGrade: 1,
    maxGrade: 11,
  },
  {
    id: 'huquq-asoslari',
    name: 'Huquq asoslari',
    category: 'ijtimoiy',
    description: 'Konstitutsiya, inson huquqlari, fuqarolik, mehnat va oila huquqi asoslari.',
    accentHex: '#334155',
    iconName: 'Scale',
    minGrade: 8,
    maxGrade: 11,
  },
  {
    id: 'iqtisodiyot',
    name: 'Iqtisodiy bilim asoslari',
    category: 'ijtimoiy',
    description: 'Talab va taklif, bozor mexanizmi, byudjet, pul muomalasi va tadbirkorlik.',
    accentHex: '#0F766E',
    iconName: 'TrendingUp',
    minGrade: 8,
    maxGrade: 11,
  },
  {
    id: 'astronomiya',
    name: 'Astronomiya',
    category: 'tabiiy',
    description: 'Quyosh tizimi, sayyoralar harakati, yulduzlar evolyutsiyasi va Koinot.',
    accentHex: '#312E81',
    iconName: 'Orbit',
    minGrade: 10,
    maxGrade: 11,
  },
  {
    id: 'iq-mantiq',
    name: 'Mantiq va IQ',
    category: 'iq',
    description: 'Sonlar va shakllar ketma-ketligi, fazoviy fikrlash, analogiya va boshqotirmalar.',
    accentHex: '#6D28D9',
    iconName: 'Brain',
    minGrade: 1,
    maxGrade: 11,
    isIQ: true,
  },
];

export const INITIAL_TOPICS: Topic[] = [
  // Matematika
  { id: 'mat-sonlar', subjectId: 'matematika', name: 'Sonlar', minGrade: 1, maxGrade: 11, description: 'Natural, butun va ratsional sonlar xossalari' },
  { id: 'mat-amallar', subjectId: 'matematika', name: 'Amallar', minGrade: 1, maxGrade: 11, description: 'Qo‘shish, ayirish, ko‘paytirish va bo‘lish tartibi' },
  { id: 'mat-kasrlar', subjectId: 'matematika', name: 'Kasrlar', minGrade: 4, maxGrade: 11, description: 'Oddiy va o‘nli kasrlar ustida amallar' },
  { id: 'mat-foizlar', subjectId: 'matematika', name: 'Foizlar', minGrade: 5, maxGrade: 11, description: 'Foiz topish va nisbat masalalari' },
  { id: 'mat-tenglamalar', subjectId: 'matematika', name: 'Tenglamalar', minGrade: 3, maxGrade: 11, description: 'Chiziqli va matnli tenglama tuzish' },
  { id: 'mat-ifodalar', subjectId: 'matematika', name: 'Algebraik ifodalar', minGrade: 6, maxGrade: 11, description: 'Qavslarni ochish va ifodalarni soddalashtirish' },
  { id: 'mat-funksiyalar', subjectId: 'matematika', name: 'Funksiyalar', minGrade: 7, maxGrade: 11, description: 'Chiziqli va kvadratik bog‘lanishlar' },
  { id: 'mat-geom-asos', subjectId: 'matematika', name: 'Geometriya asoslari', minGrade: 2, maxGrade: 11, description: 'Perimetr, yuza va burchak o‘lchovlari' },
  { id: 'mat-murakkab', subjectId: 'matematika', name: 'Murakkab matematik masalalar', minGrade: 5, maxGrade: 11, description: 'Harakat, ish va aralashma masalalari' },

  // Algebra
  { id: 'alg-kopaytirish', subjectId: 'algebra', name: 'Qisqa ko‘paytirish formulalari', minGrade: 7, maxGrade: 11, description: 'Ko‘phadlarni ko‘paytuvchilarga ajratish' },
  { id: 'alg-tenglama', subjectId: 'algebra', name: 'Kvadrat va ratsional tenglamalar', minGrade: 8, maxGrade: 11, description: 'Diskriminant, Viyet teoremasi va tizimlar' },
  { id: 'alg-funksiyalar', subjectId: 'algebra', name: 'Funksiyalar va grafiklar', minGrade: 7, maxGrade: 11, description: 'Aniqlanish sohasi, qiymatlar to‘plami va monotonlik' },
  { id: 'alg-progressiya', subjectId: 'algebra', name: 'Arifmetik va geometrik progressiya', minGrade: 9, maxGrade: 11, description: 'Ketma-ketlik hadlari va yig‘indisi' },
  { id: 'alg-logarifm', subjectId: 'algebra', name: 'Logarifm va ko‘rsatkichli tenglamalar', minGrade: 10, maxGrade: 11, description: 'Logarifm xossalari va asosiy ayniyatlar' },

  // Geometriya
  { id: 'geo-burchak', subjectId: 'geometriya', name: 'Burchaklar va parallel to‘g‘ri chiziqlar', minGrade: 7, maxGrade: 11, description: 'Qo‘shni, vertikal va ichki almashinuvchi burchaklar' },
  { id: 'geo-uchburchak', subjectId: 'geometriya', name: 'Uchburchaklar va Pifagor teoremasi', minGrade: 7, maxGrade: 11, description: 'To‘g‘ri burchakli uchburchak, mediana va burchak yig‘indisi' },
  { id: 'geo-turtburchak', subjectId: 'geometriya', name: 'To‘rtburchaklar va yuzalar', minGrade: 8, maxGrade: 11, description: 'Parallelogramm, romb, trapetsiya va kvadrat yuzasi' },
  { id: 'geo-aylana', subjectId: 'geometriya', name: 'Aylana va doira', minGrade: 7, maxGrade: 11, description: 'Markaziy va ichki chizilgan burchaklar, aylana uzunligi' },
  { id: 'geo-stereo', subjectId: 'geometriya', name: 'Stereometriya asoslari', minGrade: 10, maxGrade: 11, description: 'Prizma, piramida, silindr va shar hajmi' },

  // Ona tili
  { id: 'ona-fonetika', subjectId: 'ona-tili', name: 'Fonetika va imlo', minGrade: 1, maxGrade: 11, description: 'Unli va undosh tovushlar, bo‘g‘in va imlo qoidalari' },
  { id: 'ona-leksika', subjectId: 'ona-tili', name: 'Leksikologiya', minGrade: 3, maxGrade: 11, description: 'Sinonim, antonim, omonim va iboralar' },
  { id: 'ona-morfologiya', subjectId: 'ona-tili', name: 'So‘z turkumlari', minGrade: 4, maxGrade: 11, description: 'Ot, sifat, son, olmosh, fe’l va yordamchi so‘zlar' },
  { id: 'ona-sintaksis', subjectId: 'ona-tili', name: 'Sintaksis va tinish belgilari', minGrade: 7, maxGrade: 11, description: 'Gap bo‘laklari, qo‘shma gaplar va punktuatsiya' },

  // Adabiyot
  { id: 'ada-xalq', subjectId: 'adabiyot', name: 'Xalq og‘zaki ijodi', minGrade: 5, maxGrade: 11, description: 'Maqol, topishmoq, ertak va dostonlar' },
  { id: 'ada-mumtoz', subjectId: 'adabiyot', name: 'O‘zbek mumtoz adabiyoti', minGrade: 6, maxGrade: 11, description: 'Alisher Navoiy, Bobur va Mashrab ijodi' },
  { id: 'ada-zamonaviy', subjectId: 'adabiyot', name: 'XX asr va zamonaviy adabiyot', minGrade: 7, maxGrade: 11, description: 'Abdulla Qodiriy, Cho‘lpon, Oybek, Erkin Vohidov' },
  { id: 'ada-nazariya', subjectId: 'adabiyot', name: 'Adabiyot nazariyasi', minGrade: 8, maxGrade: 11, description: 'Aruz vazni, badiiy san’atlar va janrlar' },

  // Ingliz tili
  { id: 'eng-tenses', subjectId: 'ingliz-tili', name: 'Verb Tenses (Zamonlar)', minGrade: 3, maxGrade: 11, description: 'Present, Past, Future va Perfect zamonlari' },
  { id: 'eng-grammar', subjectId: 'ingliz-tili', name: 'Articles, Prepositions & Modals', minGrade: 1, maxGrade: 11, description: 'Artikl, predlog va modal fe’llarni to‘g‘ri qo‘llash' },
  { id: 'eng-vocab', subjectId: 'ingliz-tili', name: 'Vocabulary & Collocations', minGrade: 1, maxGrade: 11, description: 'So‘z boyligi, sinonimlar va frazeologik fe’llar' },
  { id: 'eng-clauses', subjectId: 'ingliz-tili', name: 'Conditionals & Passive Voice', minGrade: 7, maxGrade: 11, description: 'Majhul nisbat va shart ergash gaplar' },

  // Rus tili
  { id: 'rus-fonetika', subjectId: 'rus-tili', name: 'Fonetika, rod va ko‘plik', minGrade: 2, maxGrade: 11, description: 'Muzhskoy, zhenskiy, sredniy rod va ko‘plik shakllari' },
  { id: 'rus-padej', subjectId: 'rus-tili', name: 'Kelishiklar (Padeji)', minGrade: 5, maxGrade: 11, description: 'Oltita kelishik savollari va qo‘shimchalari' },
  { id: 'rus-glagol', subjectId: 'rus-tili', name: 'Fe’l zamonlari va tuslanishi', minGrade: 4, maxGrade: 11, description: 'Hozirgi, o‘tgan va kelasi zamon shakllari' },

  // O'zbekiston tarixi
  { id: 'ozt-qadimgi', subjectId: 'ozbekiston-tarixi', name: 'Qadimgi davr va ilk davlatlar', minGrade: 5, maxGrade: 11, description: 'Baqtriya, So‘g‘d, Xorazm va Kushon davlati' },
  { id: 'ozt-temur', subjectId: 'ozbekiston-tarixi', name: 'Amir Temur va Temuriylar davri', minGrade: 7, maxGrade: 11, description: 'Markazlashgan davlat, ilm-fan va madaniyat' },
  { id: 'ozt-xonlik', subjectId: 'ozbekiston-tarixi', name: 'Xonliklar va jadidchilik davri', minGrade: 8, maxGrade: 11, description: 'Buxoro, Xiva, Qo‘qon xonliklari va ma’rifatparvarlik' },
  { id: 'ozt-mustaqil', subjectId: 'ozbekiston-tarixi', name: 'Yangi davr va Mustaqillik', minGrade: 9, maxGrade: 11, description: 'Mustaqil O‘zbekistonning taraqqiyot bosqichlari' },

  // Jahon tarixi
  { id: 'jht-qadimgi', subjectId: 'jahon-tarixi', name: 'Qadimgi dunyo', minGrade: 5, maxGrade: 11, description: 'Misr, Mesopotamiya, Yunoniston va Rim' },
  { id: 'jht-orta', subjectId: 'jahon-tarixi', name: 'O‘rta asrlar', minGrade: 6, maxGrade: 11, description: 'Buyuk geografik kashfiyotlar va Uyg‘onish davri' },
  { id: 'jht-shaxslar', subjectId: 'jahon-tarixi', name: 'Buyuk tarixiy shaxslar', minGrade: 5, maxGrade: 11, description: 'Jahon tarixida iz qoldirgan hukmdorlar va olimlar' },
  { id: 'jht-voqealar', subjectId: 'jahon-tarixi', name: 'Muhim tarixiy voqealar', minGrade: 7, maxGrade: 11, description: 'Sanoat inqilobi va XX asr xalqaro voqealari' },

  // Geografiya
  { id: 'geg-plan', subjectId: 'geografiya', name: 'Yer tuzilishi va xaritalar', minGrade: 5, maxGrade: 11, description: 'Masshtab, azimut, meridian va paralellar' },
  { id: 'geg-materik', subjectId: 'geografiya', name: 'Materiklar va okeanlar', minGrade: 6, maxGrade: 11, description: 'Eng baland cho‘qqilar, daryolar va iqlim' },
  { id: 'geg-ozb', subjectId: 'geografiya', name: 'O‘zbekiston geografiyasi', minGrade: 7, maxGrade: 11, description: 'Relyef, daryolar, foydali qazilmalar va viloyatlar' },

  // Biologiya
  { id: 'bio-hujayra', subjectId: 'biologiya', name: 'Hujayra', minGrade: 5, maxGrade: 11, description: 'Hujayra organoidlari, yadro va mitoz/meyoz' },
  { id: 'bio-osimlik', subjectId: 'biologiya', name: 'O‘simliklar', minGrade: 5, maxGrade: 11, description: 'Fotosintez, ildiz, poya va gulli o‘simliklar' },
  { id: 'bio-hayvon', subjectId: 'biologiya', name: 'Hayvonlar', minGrade: 6, maxGrade: 11, description: 'Umurtqasizlar va umurtqalilar sistematikasi' },
  { id: 'bio-inson', subjectId: 'biologiya', name: 'Inson organizmi', minGrade: 8, maxGrade: 11, description: 'Qon aylanish, nafas olish va asab tizimi' },
  { id: 'bio-genetika', subjectId: 'biologiya', name: 'Genetika', minGrade: 9, maxGrade: 11, description: 'DNK, irsiyat va Mendel qonunlari' },
  { id: 'bio-ekologiya', subjectId: 'biologiya', name: 'Ekologiya', minGrade: 6, maxGrade: 11, description: 'Ekotizim, oziq zanjiri va biosfera' },
  { id: 'bio-evolyutsiya', subjectId: 'biologiya', name: 'Evolyutsiya', minGrade: 10, maxGrade: 11, description: 'Tabiiy tanlanish va turlar kelib chiqishi' },

  // Kimyo
  { id: 'kim-atom', subjectId: 'kimyo', name: 'Atom', minGrade: 7, maxGrade: 11, description: 'Proton, neytron, elektron va atom tuzilishi' },
  { id: 'kim-molekula', subjectId: 'kimyo', name: 'Molekula', minGrade: 7, maxGrade: 11, description: 'Valentlik, molyar massa va kimyoviy bog‘lanish' },
  { id: 'kim-element', subjectId: 'kimyo', name: 'Kimyoviy elementlar', minGrade: 7, maxGrade: 11, description: 'Element belgilari va xossalari' },
  { id: 'kim-jadval', subjectId: 'kimyo', name: 'Davriy jadval', minGrade: 8, maxGrade: 11, description: 'Mendeleyev davriy qonuni, davr va guruhlar' },
  { id: 'kim-reaksiya', subjectId: 'kimyo', name: 'Reaksiyalar', minGrade: 7, maxGrade: 11, description: 'Kimyoviy tenglamalarni tenglashtirish va turlari' },
  { id: 'kim-kislota', subjectId: 'kimyo', name: 'Kislota va asoslar', minGrade: 8, maxGrade: 11, description: 'pH muhit, indikatorlar va neytrallanish' },

  // Fizika
  { id: 'fiz-mexanika', subjectId: 'fizika', name: 'Mexanika', minGrade: 6, maxGrade: 11, description: 'Zichlik, bosim va oddiy mexanizmlar' },
  { id: 'fiz-harakat', subjectId: 'fizika', name: 'Harakat', minGrade: 7, maxGrade: 11, description: 'Tezlik, tezlanish va to‘g‘ri chiziqli harakat' },
  { id: 'fiz-kuch', subjectId: 'fizika', name: 'Kuch', minGrade: 7, maxGrade: 11, description: 'Nyuton qonunlari, og‘irlik va ishqalanish kuchi' },
  { id: 'fiz-energiya', subjectId: 'fizika', name: 'Energiya', minGrade: 7, maxGrade: 11, description: 'Kinetik, potensial energiya va mexanik ish' },
  { id: 'fiz-issiqlik', subjectId: 'fizika', name: 'Issiqlik', minGrade: 8, maxGrade: 11, description: 'Issiqlik miqdori, termodinamika va agregat holatlar' },
  { id: 'fiz-elektr', subjectId: 'fizika', name: 'Elektr', minGrade: 8, maxGrade: 11, description: 'Om qonuni, tok kuchi, kuchlanish va qarshilik' },
  { id: 'fiz-optika', subjectId: 'fizika', name: 'Optika', minGrade: 8, maxGrade: 11, description: 'Yorug‘likning qaytishi, sinishi va linzalar' },

  // Informatika
  { id: 'inf-sanoq', subjectId: 'informatika', name: 'Sanoq sistemalari va axborot', minGrade: 5, maxGrade: 11, description: 'Ikkilik sanoq tizimi, bit va bayt o‘lchovlari' },
  { id: 'inf-algoritm', subjectId: 'informatika', name: 'Algoritm va dasturlash', minGrade: 6, maxGrade: 11, description: 'Tarmoqlanish, takrorlanish va mantiqiy amallar' },
  { id: 'inf-tarmoq', subjectId: 'informatika', name: 'Kompyuter tarmoqlari va xavfsizlik', minGrade: 5, maxGrade: 11, description: 'Internet protokollari, apparat ta’minoti va kiberxavfsizlik' },

  // Tabiiy fanlar
  { id: 'tab-tabiat', subjectId: 'tabiiy-fanlar', name: 'Tabiat hodisalari va ob-havo', minGrade: 1, maxGrade: 6, description: 'Suvning aylanishi, fasllar va tabiat hodisalari' },
  { id: 'tab-modda', subjectId: 'tabiiy-fanlar', name: 'Moddalar va energiya', minGrade: 1, maxGrade: 6, description: 'Qattiq, suyuq, gaz holatlar va magnit xossalari' },
  { id: 'tab-tirik', subjectId: 'tabiiy-fanlar', name: 'Tirik tabiat', minGrade: 1, maxGrade: 6, description: 'O‘simliklar, hayvonlar va inson salomatligi' },

  // Tarbiya
  { id: 'tar-axloq', subjectId: 'tarbiya', name: 'Axloq va odob qoidalari', minGrade: 1, maxGrade: 11, description: 'Halollik, hurmat, muomala madaniyati' },
  { id: 'tar-maqsad', subjectId: 'tarbiya', name: 'Ma’naviy kamolot va fuqarolik', minGrade: 5, maxGrade: 11, description: 'Vaqtni boshqarish, mas’uliyat va bag‘rikenglik' },

  // Huquq asoslari
  { id: 'huq-konst', subjectId: 'huquq-asoslari', name: 'Konstitutsiya va davlat tuzumi', minGrade: 8, maxGrade: 11, description: 'Konstitutsiyaviy huquqlar, hokimiyat tarmoqlari' },
  { id: 'huq-fuqaro', subjectId: 'huquq-asoslari', name: 'Fuqarolik va mehnat huquqi', minGrade: 8, maxGrade: 11, description: 'Voyaga yetmaganlar huquqlari va majburiyatlari' },

  // Iqtisodiy bilim asoslari
  { id: 'iqt-bozor', subjectId: 'iqtisodiyot', name: 'Bozor, talab va taklif', minGrade: 8, maxGrade: 11, description: 'Narx shakllanishi, raqobat va iste’molchi tanlovi' },
  { id: 'iqt-moliya', subjectId: 'iqtisodiyot', name: 'Byudjet, soliqlar va tadbirkorlik', minGrade: 8, maxGrade: 11, description: 'Oilaviy byudjet, inflyatsiya va foyda' },

  // Astronomiya
  { id: 'ast-quyosh', subjectId: 'astronomiya', name: 'Quyosh tizimi sayyoralari', minGrade: 10, maxGrade: 11, description: 'Sayyoralar tartibi, Kepler qonunlari va yo‘ldoshlar' },
  { id: 'ast-yulduz', subjectId: 'astronomiya', name: 'Yulduzlar va Koinot', minGrade: 10, maxGrade: 11, description: 'Yorug‘lik yili, galaktikalar va Quyosh energiyasi' },

  // Mantiq va IQ (11 ta bo'lim)
  { id: 'iq-sonlar', subjectId: 'iq-mantiq', name: 'Sonlar ketma-ketligi', minGrade: 1, maxGrade: 11, description: 'Arifmetik, geometrik va aralash son qatorlari' },
  { id: 'iq-shakllar', subjectId: 'iq-mantiq', name: 'Shakllar ketma-ketligi', minGrade: 1, maxGrade: 11, description: 'Geometrik shakllar burilishi va o‘zgarish qonuniyati' },
  { id: 'iq-topishmoq', subjectId: 'iq-mantiq', name: 'Mantiqiy topishmoqlar', minGrade: 1, maxGrade: 11, description: 'So‘z va mantiqiy fikrlashga asoslangan topishmoqlar' },
  { id: 'iq-analogiya', subjectId: 'iq-mantiq', name: 'Analogiyalar', minGrade: 1, maxGrade: 11, description: 'Juftliklar orasidagi ma’noviy o‘xshashlikni topish' },
  { id: 'iq-ortiqcha', subjectId: 'iq-mantiq', name: 'Ortib qolgan elementni topish', minGrade: 1, maxGrade: 11, description: 'Umumiy xossadan chetga chiqqan elementni aniqlash' },
  { id: 'iq-qonuniyat', subjectId: 'iq-mantiq', name: 'Qonuniyatni aniqlash', minGrade: 1, maxGrade: 11, description: 'Jadval va matritsalardagi yashirin qoida' },
  { id: 'iq-fazoviy', subjectId: 'iq-mantiq', name: 'Fazoviy fikrlash', minGrade: 3, maxGrade: 11, description: 'Kub yoyilmasi, ko‘zgu aksi va 3D tasavvur' },
  { id: 'iq-matmantiq', subjectId: 'iq-mantiq', name: 'Matematik mantiq', minGrade: 3, maxGrade: 11, description: 'Tarozi, yosh va shartli mantiq masalalari' },
  { id: 'iq-vaziyat', subjectId: 'iq-mantiq', name: 'Muammoli vaziyatlar', minGrade: 4, maxGrade: 11, description: 'Optimal qaror qabul qilish va strategiya' },
  { id: 'iq-diqqat', subjectId: 'iq-mantiq', name: 'Diqqat va kuzatuvchanlik', minGrade: 1, maxGrade: 11, description: 'Nozik farqlar, shifrlash va naqsh tahlili' },
  { id: 'iq-murakkab', subjectId: 'iq-mantiq', name: 'Murakkab boshqotirmalar', minGrade: 6, maxGrade: 11, description: 'Rostgo‘ylar va yolg‘onchilar, kombinator mantiq' },
];

export const IQ_CATEGORIES: { id: IQCategory; topicId: string; title: string; subtitle: string }[] = [
  { id: 'sonlar-ketma-ketligi', topicId: 'iq-sonlar', title: 'Sonlar ketma-ketligi', subtitle: 'Qonuniyat asosida keyingi sonni toping' },
  { id: 'shakllar-ketma-ketligi', topicId: 'iq-shakllar', title: 'Shakllar ketma-ketligi', subtitle: 'Vizual shakl va burilishlar mantig‘i' },
  { id: 'mantiqiy-topishmoqlar', topicId: 'iq-topishmoq', title: 'Mantiqiy topishmoqlar', subtitle: 'Zukkolik va noodatiy fikrlash sinovi' },
  { id: 'analogiyalar', topicId: 'iq-analogiya', title: 'Analogiyalar', subtitle: 'Tushunchalar orasidagi bog‘liqlikni aniqlang' },
  { id: 'ortiqcha-element', topicId: 'iq-ortiqcha', title: 'Ortib qolgan element', subtitle: 'Guruhga mos kelmaydigan ortiqcha element' },
  { id: 'qonuniyat', topicId: 'iq-qonuniyat', title: 'Qonuniyatni aniqlash', subtitle: 'Matritsa va jadval ichidagi yashirin qoida' },
  { id: 'fazoviy-fikrlash', topicId: 'iq-fazoviy', title: 'Fazoviy fikrlash', subtitle: 'Kub yoyilmasi va fazoviy tasavvur' },
  { id: 'matematik-mantiq', topicId: 'iq-matmantiq', title: 'Matematik mantiq', subtitle: 'Hisob-kitob va mantiqiy xulosa uyg‘unligi' },
  { id: 'muammoli-vaziyatlar', topicId: 'iq-vaziyat', title: 'Muammoli vaziyatlar', subtitle: 'Optimal yechim va strategik tahlil' },
  { id: 'diqqat-kuzatuvchanlik', topicId: 'iq-diqqat', title: 'Diqqat va kuzatuvchanlik', subtitle: 'Shifrlar, belgilar va aniqlik mashqlari' },
  { id: 'murakkab-boshqotirmalar', topicId: 'iq-murakkab', title: 'Murakkab boshqotirmalar', subtitle: 'Chuqur deduksiya va olimpiada mantig‘i' },
];
