import { Difficulty, Question } from '../types/school';

export const PART1_QUESTIONS: Question[] = [
  // ==================== MATEMATIKA ====================
  {
    id: 'mat-1',
    semanticKey: 'mat-sonlar-qoshish-1',
    subjectId: 'matematika',
    topicId: 'mat-sonlar',
    grades: [1, 2, 3],
    difficulty: 'oson',
    prompt: '48 va 37 sonlarining yig‘indisini toping.',
    options: ['75', '85', '84', '95'],
    correctIndex: 1,
    explanation: {
      summary: 'Ikki xonali sonlarni xona birliklari bo‘yicha qo‘shish natijasi 85 ga teng.',
      formulaOrRule: 'a + b = (o‘nliklar yig‘indisi) + (birliklar yig‘indisi)',
      steps: [
        { title: '1. Masala sharti', content: '48 va 37 sonlarini qo‘shish talab etiladi.' },
        { title: '2. Usul', content: 'Avval o‘nliklarni, so‘ng birliklarni qo‘shamiz: 48 = 40 + 8, 37 = 30 + 7.' },
        { title: '3. Hisoblash', content: '(40 + 30) + (8 + 7) = 70 + 15 = 85.' },
        { title: '4. Yakuniy javob', content: 'To‘g‘ri javob: 85 (B variant).' },
      ],
    },
  },
  {
    id: 'mat-2',
    semanticKey: 'mat-amallar-tartibi-1',
    subjectId: 'matematika',
    topicId: 'mat-amallar',
    grades: [2, 3, 4, 5],
    difficulty: 'oson',
    prompt: '12 + 8 × 4 ifodasining qiymatini hisoblang.',
    options: ['80', '44', '40', '52'],
    correctIndex: 1,
    explanation: {
      summary: 'Amallar bajarish tartibiga ko‘ra avval ko‘paytirish, keyin qo‘shish bajariladi.',
      formulaOrRule: 'Qavssiz ifodalarda avval × va ÷, so‘ng + va − bajariladi.',
      steps: [
        { title: '1. Masala sharti', content: '12 + 8 × 4 ifodasini hisoblash kerak.' },
        { title: '2. Qoida', content: 'Ko‘paytirish amali qo‘shishdan oldin bajariladi.' },
        { title: '3. Hisoblash', content: '8 × 4 = 32; so‘ng 12 + 32 = 44.' },
        { title: '4. Yakuniy javob', content: 'Natija: 44.' },
      ],
    },
  },
  {
    id: 'mat-3',
    semanticKey: 'mat-kasrlar-qoshish-1',
    subjectId: 'matematika',
    topicId: 'mat-kasrlar',
    grades: [4, 5, 6],
    difficulty: 'orta',
    prompt: '3/4 + 5/8 kasrlar yig‘indisini toping.',
    options: ['8/12', '11/8', '15/32', '9/8'],
    correctIndex: 1,
    explanation: {
      summary: 'Har xil maxrajli kasrlarni qo‘shish uchun umumiy maxraj (8) topiladi.',
      formulaOrRule: 'a/b + c/d = (a·k + c·m) / EKUK(b, d)',
      steps: [
        { title: '1. Masala sharti', content: '3/4 va 5/8 kasrlarini qo‘shish kerak.' },
        { title: '2. Umumiy maxraj', content: '4 va 8 sonlarining eng kichik umumiy karralisi — 8. Demak, 3/4 ning surat va maxrajini 2 ga ko‘paytiramiz.' },
        { title: '3. Hisoblash', content: '3/4 = 6/8. Endi 6/8 + 5/8 = (6 + 5)/8 = 11/8.' },
        { title: '4. Yakuniy javob', content: 'To‘g‘ri javob: 11/8.' },
      ],
    },
  },
  {
    id: 'mat-4',
    semanticKey: 'mat-foizlar-chegirma-1',
    subjectId: 'matematika',
    topicId: 'mat-foizlar',
    grades: [5, 6, 7, 8],
    difficulty: 'orta',
    prompt: 'Narxi 240 000 so‘m bo‘lgan kitobga 15% chegirma berildi. Kitobning yangi narxi qancha?',
    options: ['204 000 so‘m', '216 000 so‘m', '225 000 so‘m', '196 000 so‘m'],
    correctIndex: 0,
    explanation: {
      summary: '240 000 so‘mning 15% i 36 000 so‘mni tashkil etadi, ayirmasi 204 000 so‘m.',
      formulaOrRule: 'Yangi narx = Asl narx × (100% − Chegirma%) / 100%',
      steps: [
        { title: '1. Masala sharti', content: 'Asl narx = 240 000 so‘m, chegirma = 15%.' },
        { title: '2. Chegirma miqdori', content: '240 000 × 15 / 100 = 2 400 × 15 = 36 000 so‘m.' },
        { title: '3. Yangi narxni topish', content: '240 000 − 36 000 = 204 000 so‘m.' },
        { title: '4. Yakuniy javob', content: 'Kitobning chegirmali narxi: 204 000 so‘m.' },
      ],
    },
  },
  {
    id: 'mat-5',
    semanticKey: 'mat-tenglama-chiziqli-1',
    subjectId: 'matematika',
    topicId: 'mat-tenglamalar',
    grades: [3, 4, 5, 6],
    difficulty: 'oson',
    prompt: '5x − 13 = 32 tenglamani yeching.',
    options: ['x = 7', 'x = 8', 'x = 9', 'x = 11'],
    correctIndex: 2,
    explanation: {
      summary: 'Noma’lum x ni topish uchun 13 ni o‘ng tomonga o‘tkazib, 5 ga bo‘lamiz.',
      formulaOrRule: 'ax − b = c  ⇒  x = (c + b) / a',
      steps: [
        { title: '1. Masala sharti', content: '5x − 13 = 32 tenglamada x ning qiymatini topish.' },
        { title: '2. O‘zgarmas hadni o‘tkazish', content: '5x = 32 + 13 = 45.' },
        { title: '3. Bo‘lish amali', content: 'x = 45 / 5 = 9.' },
        { title: '4. Tekshirish va javob', content: '5 × 9 − 13 = 45 − 13 = 32. Javob: x = 9.' },
      ],
    },
  },
  {
    id: 'mat-6',
    semanticKey: 'mat-geom-asos-perimetr-1',
    subjectId: 'matematika',
    topicId: 'mat-geom-asos',
    grades: [2, 3, 4, 5],
    difficulty: 'oson',
    prompt: 'Bo‘yi 14 sm va eni 9 sm bo‘lgan to‘g‘ri to‘rtburchakning perimetrini toping.',
    options: ['46 sm', '126 sm', '23 sm', '52 sm'],
    correctIndex: 0,
    explanation: {
      summary: 'To‘g‘ri to‘rtburchak perimetri barcha tomonlari yig‘indisiga teng.',
      formulaOrRule: 'P = 2 × (a + b)',
      steps: [
        { title: '1. Berilgan', content: 'a = 14 sm, b = 9 sm.' },
        { title: '2. Formula', content: 'To‘g‘ri to‘rtburchak perimetri: P = 2 × (a + b).' },
        { title: '3. Hisoblash', content: 'P = 2 × (14 + 9) = 2 × 23 = 46 sm.' },
        { title: '4. Yakuniy javob', content: 'Perimetr: 46 sm.' },
      ],
    },
  },
  {
    id: 'mat-7',
    semanticKey: 'mat-murakkab-harakat-1',
    subjectId: 'matematika',
    topicId: 'mat-murakkab',
    grades: [5, 6, 7, 8, 9],
    difficulty: 'qiyin',
    prompt: 'Ikki shahardan bir vaqtda bir-biriga qarab ikki poyezd yo‘lga chiqdi. Ularning tezliklari 65 km/soat va 75 km/soat. Agar shaharlar orasidagi masofa 560 km bo‘lsa, ular necha soatdan keyin uchrashadi?',
    options: ['3 soat', '4 soat', '5 soat', '4,5 soat'],
    correctIndex: 1,
    explanation: {
      summary: 'Qarama-qarshi harakatda yaqinlashish tezligi tezliklar yig‘indisiga teng.',
      formulaOrRule: 't = S / (v₁ + v₂)',
      steps: [
        { title: '1. Berilgan', content: 'v₁ = 65 km/soat, v₂ = 75 km/soat, S = 560 km.' },
        { title: '2. Yaqinlashish tezligi', content: 'v_umumiy = 65 + 75 = 140 km/soat.' },
        { title: '3. Uchrashish vaqti', content: 't = 560 / 140 = 4 soat.' },
        { title: '4. Yakuniy javob', content: 'Poyezdlar 4 soatdan keyin uchrashadi.' },
      ],
    },
  },
  {
    id: 'mat-8',
    semanticKey: 'mat-ifoda-qavs-1',
    subjectId: 'matematika',
    topicId: 'mat-ifodalar',
    grades: [6, 7, 8, 9],
    difficulty: 'orta',
    prompt: '3(2a − 5) − 2(a − 4) ifodani soddalashtiring.',
    options: ['4a − 7', '4a − 23', '8a − 7', '4a + 7'],
    correctIndex: 0,
    explanation: {
      summary: 'Qavslarni ochib, o‘xshash hadlarni ixchamlaymiz.',
      formulaOrRule: 'k(a − b) = ka − kb; manfiy ishorada qavs ichidagi ishoralar almashadi.',
      steps: [
        { title: '1. Qavslarni ochish', content: '3(2a − 5) = 6a − 15;  −2(a − 4) = −2a + 8.' },
        { title: '2. O‘xshash hadlarni birlashtirish', content: '(6a − 2a) + (−15 + 8) = 4a − 7.' },
        { title: '3. Yakuniy javob', content: 'Soddalashtirilgan ifoda: 4a − 7.' },
      ],
    },
  },

  // ==================== ALGEBRA ====================
  {
    id: 'alg-1',
    semanticKey: 'alg-qisqa-kop-kvadrat-1',
    subjectId: 'algebra',
    topicId: 'alg-kopaytirish',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: '(3x − 2)² ifodani ko‘phad shaklida yozing.',
    options: ['9x² − 4', '9x² − 12x + 4', '9x² − 6x + 4', '3x² − 12x + 4'],
    correctIndex: 1,
    explanation: {
      summary: 'Ayirmaning kvadrati formulasidan foydalanamiz.',
      formulaOrRule: '(a − b)² = a² − 2ab + b²',
      steps: [
        { title: '1. Formula tanlash', content: 'Bu yerda a = 3x, b = 2.' },
        { title: '2. Qo‘llash', content: '(3x)² − 2·(3x)·2 + 2² = 9x² − 12x + 4.' },
        { title: '3. Yakuniy javob', content: '9x² − 12x + 4.' },
      ],
    },
  },
  {
    id: 'alg-2',
    semanticKey: 'alg-kvadrat-tenglama-viyet-1',
    subjectId: 'algebra',
    topicId: 'alg-tenglama',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'x² − 7x + 12 = 0 kvadrat tenglama ildizlari yig‘indisi va ko‘paytmasini toping.',
    options: ['Yig‘indisi −7, ko‘paytmasi 12', 'Yig‘indisi 7, ko‘paytmasi 12', 'Yig‘indisi 7, ko‘paytmasi −12', 'Yig‘indisi 12, ko‘paytmasi 7'],
    correctIndex: 1,
    explanation: {
      summary: 'Viyet teoremasiga ko‘ra keltirilgan kvadrat tenglama ildizlari x₁+x₂ = −p, x₁·x₂ = q.',
      formulaOrRule: 'x² + px + q = 0  ⇒  x₁ + x₂ = −p,  x₁ · x₂ = q',
      steps: [
        { title: '1. Koeffitsiyentlarni aniqlash', content: 'p = −7, q = 12. Diskriminant D = 49 − 48 = 1 > 0, ildizlar mavjud.' },
        { title: '2. Viyet teoremasi', content: 'x₁ + x₂ = −(−7) = 7;  x₁ · x₂ = 12.' },
        { title: '3. Tekshirish', content: 'Ildizlar 3 va 4: 3 + 4 = 7, 3 × 4 = 12.' },
      ],
    },
  },
  {
    id: 'alg-3',
    semanticKey: 'alg-progressiya-arifmetik-1',
    subjectId: 'algebra',
    topicId: 'alg-progressiya',
    grades: [9, 10, 11],
    difficulty: 'orta',
    prompt: 'Arifmetik progressiyaning birinchi hadi a₁ = 4, ayirmasi d = 3 bo‘lsa, 10-hadini (a₁₀) toping.',
    options: ['34', '31', '28', '37'],
    correctIndex: 1,
    explanation: {
      summary: 'Arifmetik progressiyaning n-hadi formulasi orqali hisoblanadi.',
      formulaOrRule: 'aₙ = a₁ + (n − 1) · d',
      steps: [
        { title: '1. Berilgan', content: 'a₁ = 4, d = 3, n = 10.' },
        { title: '2. Formulaga qo‘yish', content: 'a₁₀ = 4 + (10 − 1) · 3 = 4 + 9 · 3 = 4 + 27 = 31.' },
        { title: '3. Yakuniy javob', content: 'a₁₀ = 31.' },
      ],
    },
  },
  {
    id: 'alg-4',
    semanticKey: 'alg-logarifm-xossa-1',
    subjectId: 'algebra',
    topicId: 'alg-logarifm',
    grades: [10, 11],
    difficulty: 'qiyin',
    prompt: 'log₂(32) + log₃(27) ifodaning qiymatini hisoblang.',
    options: ['7', '8', '9', '6'],
    correctIndex: 1,
    explanation: {
      summary: 'Har bir logarifmni daraja ko‘rsatkichi sifatida hisoblab qo‘shamiz.',
      formulaOrRule: 'logₐ(aⁿ) = n',
      steps: [
        { title: '1. Birinchi qo‘shiluvchi', content: '32 = 2⁵ bo‘lgani uchun log₂(32) = 5.' },
        { title: '2. Ikkinchi qo‘shiluvchi', content: '27 = 3³ bo‘lgani uchun log₃(27) = 3.' },
        { title: '3. Yig‘indi', content: '5 + 3 = 8.' },
      ],
    },
  },
  {
    id: 'alg-5',
    semanticKey: 'alg-funksiya-aniqlanish-1',
    subjectId: 'algebra',
    topicId: 'alg-funksiyalar',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'y = 1 / (x − 5) funksiyaning aniqlanish sohasini toping.',
    options: ['x ≠ 0', 'x > 5', 'x ≠ 5', 'Barcha haqiqiy sonlar'],
    correctIndex: 2,
    explanation: {
      summary: 'Kasr maxraji nolga teng bo‘lishi mumkin emas.',
      formulaOrRule: 'f(x) = A / B(x)  ⇒  B(x) ≠ 0',
      steps: [
        { title: '1. Shart qo‘yish', content: 'Maxraj x − 5 ≠ 0 bo‘lishi shart.' },
        { title: '2. Yechish', content: 'x ≠ 5.' },
        { title: '3. Yakuniy javob', content: 'x ≠ 5 bo‘lgan barcha haqiqiy sonlar.' },
      ],
    },
  },

  // ==================== GEOMETRIYA ====================
  {
    id: 'geo-1',
    semanticKey: 'geo-uchburchak-burchak-1',
    subjectId: 'geometriya',
    topicId: 'geo-uchburchak',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Uchburchakning ikki burchagi 45° va 65° ga teng. Uchinchi burchagini toping.',
    options: ['70°', '80°', '60°', '75°'],
    correctIndex: 0,
    visual: {
      type: 'geometry-triangle',
      data: { angles: ['45°', '65°', '?'], type: 'acute' },
    },
    explanation: {
      summary: 'Har qanday uchburchakning ichki burchaklari yig‘indisi 180° ga teng.',
      formulaOrRule: 'α + β + γ = 180°',
      steps: [
        { title: '1. Berilgan', content: 'α = 45°, β = 65°.' },
        { title: '2. Hisoblash', content: 'γ = 180° − (45° + 65°) = 180° − 110° = 70°.' },
        { title: '3. Yakuniy javob', content: 'Uchinchi burchak 70° ga teng.' },
      ],
    },
  },
  {
    id: 'geo-2',
    semanticKey: 'geo-pifagor-1',
    subjectId: 'geometriya',
    topicId: 'geo-uchburchak',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'To‘g‘ri burchakli uchburchakning katetlari 6 sm va 8 sm. Gipotenuzani toping.',
    options: ['14 sm', '10 sm', '12 sm', '9 sm'],
    correctIndex: 1,
    visual: {
      type: 'geometry-triangle',
      data: { sides: ['6 sm', '8 sm', '?'], rightAngle: true },
    },
    explanation: {
      summary: 'Pifagor teoremasi: gipotenuza kvadrati katetlar kvadratlari yig‘indisiga teng.',
      formulaOrRule: 'c² = a² + b²',
      steps: [
        { title: '1. Berilgan', content: 'a = 6 sm, b = 8 sm.' },
        { title: '2. Pifagor teoremasi', content: 'c² = 6² + 8² = 36 + 64 = 100.' },
        { title: '3. Ildiz chiqarish', content: 'c = √100 = 10 sm.' },
      ],
    },
  },
  {
    id: 'geo-3',
    semanticKey: 'geo-aylana-uzunlik-1',
    subjectId: 'geometriya',
    topicId: 'geo-aylana',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Radiusi R = 5 sm bo‘lgan doiraning yuzasi necha sm² (π orqali ifodalang)?',
    options: ['10π sm²', '25π sm²', '5π sm²', '50π sm²'],
    correctIndex: 1,
    visual: {
      type: 'geometry-circle',
      data: { radius: '5 sm' },
    },
    explanation: {
      summary: 'Doira yuzasi π va radius kvadratining ko‘paytmasiga teng.',
      formulaOrRule: 'S = π · R²',
      steps: [
        { title: '1. Formula', content: 'S = π · R², bu yerda R = 5 sm.' },
        { title: '2. Hisoblash', content: 'S = π · 5² = 25π sm².' },
      ],
    },
  },
  {
    id: 'geo-4',
    semanticKey: 'geo-trapetsiya-yuza-1',
    subjectId: 'geometriya',
    topicId: 'geo-turtburchak',
    grades: [8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Asoslari 10 sm va 16 sm, balandligi 7 sm bo‘lgan trapetsiyaning yuzini toping.',
    options: ['91 sm²', '182 sm²', '84 sm²', '78 sm²'],
    correctIndex: 0,
    explanation: {
      summary: 'Trapetsiya yuzasi asoslari yarim yig‘indisi bilan balandlik ko‘paytmasiga teng.',
      formulaOrRule: 'S = ((a + b) / 2) · h',
      steps: [
        { title: '1. Berilgan', content: 'a = 10 sm, b = 16 sm, h = 7 sm.' },
        { title: '2. Hisoblash', content: 'S = ((10 + 16) / 2) · 7 = (26 / 2) · 7 = 13 · 7 = 91 sm².' },
      ],
    },
  },
  {
    id: 'geo-5',
    semanticKey: 'geo-stereo-kub-hajm-1',
    subjectId: 'geometriya',
    topicId: 'geo-stereo',
    grades: [10, 11],
    difficulty: 'oson',
    prompt: 'Qirrasi a = 4 sm bo‘lgan kubning hajmini va to‘la sirti yuzini toping.',
    options: ['V = 64 sm³, S = 96 sm²', 'V = 16 sm³, S = 64 sm²', 'V = 64 sm³, S = 64 sm²', 'V = 48 sm³, S = 96 sm²'],
    correctIndex: 0,
    explanation: {
      summary: 'Kubning hajmi a³, to‘la sirti 6 ta kvadrat yuzasidan iborat: 6a².',
      formulaOrRule: 'V = a³,  S_tola = 6a²',
      steps: [
        { title: '1. Hajm', content: 'V = 4³ = 4 × 4 × 4 = 64 sm³.' },
        { title: '2. To‘la sirt', content: 'S = 6 × 4² = 6 × 16 = 96 sm².' },
      ],
    },
  },

  // ==================== FIZIKA ====================
  {
    id: 'fiz-1',
    semanticKey: 'fiz-tezlik-1',
    subjectId: 'fizika',
    topicId: 'fiz-harakat',
    grades: [6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Avtomobil 2,5 soatda 150 km masofani bosib o‘tdi. Uning o‘rtacha tezligini toping.',
    options: ['50 km/soat', '60 km/soat', '75 km/soat', '65 km/soat'],
    correctIndex: 1,
    explanation: {
      summary: 'Tezlik bosib o‘tilgan masofaning sarflangan vaqtga nisbatiga teng.',
      formulaOrRule: 'v = S / t',
      steps: [
        { title: '1. Berilgan', content: 'S = 150 km, t = 2,5 soat.' },
        { title: '2. Fizik qonun', content: 'Tekis harakatda v = S / t.' },
        { title: '3. Hisoblash', content: 'v = 150 / 2,5 = 60 km/soat.' },
      ],
    },
  },
  {
    id: 'fiz-2',
    semanticKey: 'fiz-nyuton-2-1',
    subjectId: 'fizika',
    topicId: 'fiz-kuch',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Massasi 4 kg bo‘lgan jismga 20 N kuch ta’sir etmoqda. Jism oladigan tezlanishni toping.',
    options: ['80 m/s²', '5 m/s²', '0,2 m/s²', '16 m/s²'],
    correctIndex: 1,
    explanation: {
      summary: 'Nyutonning ikkinchi qonuniga ko‘ra tezlanish kuchning massaga nisbatiga teng.',
      formulaOrRule: 'F = m · a  ⇒  a = F / m',
      steps: [
        { title: '1. Fizik qonun', content: 'Nyutonning 2-qonuni: jism tezlanishi ta’sir etuvchi kuchga to‘g‘ri, massasiga teskari proporsional.' },
        { title: '2. Hisoblash', content: 'a = 20 N / 4 kg = 5 m/s².' },
      ],
    },
  },
  {
    id: 'fiz-3',
    semanticKey: 'fiz-om-qonuni-1',
    subjectId: 'fizika',
    topicId: 'fiz-elektr',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Zanjir uchlaridagi kuchlanish 12 V, o‘tkazgich qarshiligi 4 Om bo‘lsa, zanjirdan oqayotgan tok kuchini toping.',
    options: ['48 A', '3 A', '0,33 A', '8 A'],
    correctIndex: 1,
    explanation: {
      summary: 'Zanjirning bir qismi uchun Om qonuniga ko‘ra tok kuchi I = U / R.',
      formulaOrRule: 'I = U / R',
      steps: [
        { title: '1. Berilgan', content: 'U = 12 V, R = 4 Om.' },
        { title: '2. Om qonuni', content: 'I = 12 / 4 = 3 A (Amper).' },
      ],
    },
  },
  {
    id: 'fiz-4',
    semanticKey: 'fiz-kinetik-energiya-1',
    subjectId: 'fizika',
    topicId: 'fiz-energiya',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Massasi 2 kg bo‘lgan jism 6 m/s tezlik bilan harakatlanmoqda. Uning kinetik energiyasi qancha?',
    options: ['12 J', '72 J', '36 J', '18 J'],
    correctIndex: 2,
    explanation: {
      summary: 'Harakatlanayotgan jismning kinetik energiyasi massa va tezlik kvadratiga bog‘liq.',
      formulaOrRule: 'E_k = (m · v²) / 2',
      steps: [
        { title: '1. Berilgan', content: 'm = 2 kg, v = 6 m/s.' },
        { title: '2. Hisoblash', content: 'E_k = (2 · 6²) / 2 = (2 · 36) / 2 = 36 J (Joul).' },
      ],
    },
  },
  {
    id: 'fiz-5',
    semanticKey: 'fiz-zichlik-1',
    subjectId: 'fizika',
    topicId: 'fiz-mexanika',
    grades: [6, 7, 8, 9],
    difficulty: 'oson',
    prompt: 'Hajmi 2 m³ va massasi 5400 kg bo‘lgan alyuminiy bo‘lagining zichligini toping.',
    options: ['2700 kg/m³', '10800 kg/m³', '270 kg/m³', '1800 kg/m³'],
    correctIndex: 0,
    explanation: {
      summary: 'Modda zichligi massaning hajmga nisbatidir.',
      formulaOrRule: 'ρ = m / V',
      steps: [
        { title: '1. Berilgan', content: 'm = 5400 kg, V = 2 m³.' },
        { title: '2. Hisoblash', content: 'ρ = 5400 / 2 = 2700 kg/m³.' },
      ],
    },
  },
  {
    id: 'fiz-6',
    semanticKey: 'fiz-optika-qaytish-1',
    subjectId: 'fizika',
    topicId: 'fiz-optika',
    grades: [8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Yorug‘lik nuri yassi ko‘zguga 35° tushish burchagi bilan tushmoqda. Qaytish burchagi nechaga teng?',
    options: ['55°', '35°', '70°', '90°'],
    correctIndex: 1,
    explanation: {
      summary: 'Yorug‘lik qaytish qonuniga ko‘ra tushish burchagi qaytish burchagiga teng.',
      formulaOrRule: 'α = β',
      steps: [
        { title: '1. Fizik qonun', content: 'Tushayotgan nur, qaytgan nur va tushish nuqtasiga o‘tkazilgan perpendikulyar bir tekislikda yotadi hamda tushish burchagi qaytish burchagiga teng.' },
        { title: '2. Natija', content: 'β = α = 35°.' },
      ],
    },
  },

  // ==================== KIMYO ====================
  {
    id: 'kim-1',
    semanticKey: 'kim-atom-zaryad-1',
    subjectId: 'kimyo',
    topicId: 'kim-atom',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Atom yadrosi tarkibida qaysi zarrachalar bo‘ladi?',
    options: ['Faqat elektronlar', 'Proton va neytronlar', 'Elektron va protonlar', 'Faqat neytronlar'],
    correctIndex: 1,
    explanation: {
      summary: 'Atom yadrosi musbat zaryadli protonlar va zaryadsiz neytronlardan tashkil topgan.',
      formulaOrRule: 'Yadro = Z (proton) + N (neytron)',
      steps: [
        { title: '1. Atom tuzilishi', content: 'Markazda musbat zaryadli yadro, uning atrofida manfiy zaryadli elektronlar harakatlanadi.' },
        { title: '2. Yadro tarkibi', content: 'Yadro ichida proton (p⁺) va neytron (n⁰) nuklonlari joylashadi.' },
      ],
    },
  },
  {
    id: 'kim-2',
    semanticKey: 'kim-element-suv-1',
    subjectId: 'kimyo',
    topicId: 'kim-molekula',
    grades: [7, 8, 9],
    difficulty: 'oson',
    prompt: 'Suv (H₂O) molekulasining nisbiy molekulyar massasi (Mr) nechaga teng? (Ar(H)=1, Ar(O)=16)',
    options: ['17', '18', '34', '16'],
    correctIndex: 1,
    explanation: {
      summary: 'H₂O tarkibida 2 ta vodorod va 1 ta kislorod atomi bor.',
      formulaOrRule: 'Mr(H₂O) = 2·Ar(H) + Ar(O)',
      steps: [
        { title: '1. Atom massalari', content: 'Ar(H) = 1, Ar(O) = 16.' },
        { title: '2. Hisoblash', content: 'Mr(H₂O) = 2 × 1 + 16 = 18.' },
      ],
    },
  },
  {
    id: 'kim-3',
    semanticKey: 'kim-jadval-kislorod-1',
    subjectId: 'kimyo',
    topicId: 'kim-jadval',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'D.I. Mendeleyev davriy jadvalida kislorod (O) elementining tartib raqami nechaga teng?',
    options: ['6', '7', '8', '16'],
    correctIndex: 2,
    explanation: {
      summary: 'Kislorod davriy jadvalning 2-davr, VI A guruhida, 8-o‘rinda joylashgan.',
      formulaOrRule: 'Tartib raqam Z = yadro zaryadi = protonlar soni',
      steps: [
        { title: '1. Joylashuvi', content: '1-H, 2-He, 3-Li, 4-Be, 5-B, 6-C, 7-N, 8-O.' },
        { title: '2. Xulosa', content: 'Kislorodning tartib raqami 8, nisbiy atom massasi esa 16.' },
      ],
    },
  },
  {
    id: 'kim-4',
    semanticKey: 'kim-reaksiya-neytrallash-1',
    subjectId: 'kimyo',
    topicId: 'kim-reaksiya',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'NaOH + HCl → NaCl + H₂O reaksiyasi qanday reaksiya turiga kiradi?',
    options: ['Birikish', 'Parchalanish', 'Neytrallanish (almashinish)', 'O‘rin olish'],
    correctIndex: 2,
    explanation: {
      summary: 'Asos va kislota ta’sirlashib tuz hamda suv hosil qilishi neytrallanish reaksiyasidir.',
      formulaOrRule: 'Asos + Kislota → Tuz + Suv',
      steps: [
        { title: '1. Reagentlar tahlili', content: 'NaOH — kuchli asos (ishqor), HCl — xlorid kislota.' },
        { title: '2. Mahsulotlar', content: 'NaCl (osh tuzi) va H₂O (suv) hosil bo‘ladi.' },
        { title: '3. Reaksiya turi', content: 'Bu almashinish reaksiyasining xususiy ko‘rinishi — neytrallanish reaksiyasidir.' },
      ],
    },
  },
  {
    id: 'kim-5',
    semanticKey: 'kim-kislota-ph-1',
    subjectId: 'kimyo',
    topicId: 'kim-kislota',
    grades: [8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Lakmus indikatorining kislotali muhitdagi (pH < 7) rangi qanday o‘zgaradi?',
    options: ['Ko‘k rangga kiradi', 'Qizil rangga kiradi', 'Rangsiz bo‘ladi', 'Yashil rangga kiradi'],
    correctIndex: 1,
    explanation: {
      summary: 'Kislotali muhitda lakmus qizil rangga, ishqoriy muhitda esa ko‘k rangga kiradi.',
      formulaOrRule: 'pH < 7 (kislota) → qizil;  pH = 7 (neytral) → binafsha;  pH > 7 (ishqor) → ko‘k',
      steps: [
        { title: '1. Indikator xossasi', content: 'Lakmus muhitning vodorod ko‘rsatkichiga (pH) sezgir bo‘yoq modda.' },
        { title: '2. Kislota ta’siri', content: 'H⁺ ionlari ortishi natijasida lakmus qizil tus oladi.' },
      ],
    },
  },

  // ==================== BIOLOGIYA ====================
  {
    id: 'bio-1',
    semanticKey: 'bio-hujayra-mitoxondriya-1',
    subjectId: 'biologiya',
    topicId: 'bio-hujayra',
    grades: [5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Hujayraning qaysi organoidi "energiya stansiyasi" deb ataladi va ATF sintezlaydi?',
    options: ['Ribosoma', 'Mitoxondriya', 'Golji majmuasi', 'Lizosoma'],
    correctIndex: 1,
    explanation: {
      summary: 'Mitoxondriyalarda organik moddalar oksidlanib, hujayra uchun energiya manbai — ATF hosil bo‘ladi.',
      formulaOrRule: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATF (energiya)',
      steps: [
        { title: '1. Organoidlar vazifasi', content: 'Ribosoma oqsil sintezlaydi, lizosoma parchalaydi, Golji moddalarni tashiydi.' },
        { title: '2. Mitoxondriya roli', content: 'Hujayra nafas olishi va ATF sintezi aynan mitoxondriyada kechadi.' },
      ],
    },
  },
  {
    id: 'bio-2',
    semanticKey: 'bio-osimlik-fotosintez-1',
    subjectId: 'biologiya',
    topicId: 'bio-osimlik',
    grades: [5, 6, 7, 8, 9],
    difficulty: 'oson',
    prompt: 'Fotosintez jarayonida yashil o‘simliklar atmosferaga qaysi gazni ajratib chiqaradi?',
    options: ['Azot', 'Karbonat angidrid', 'Kislorod', 'Metan'],
    correctIndex: 2,
    explanation: {
      summary: 'Xloroplastlarda quyosh nuri ta’sirida suv va CO₂ dan glyukoza hamda erkin kislorod hosil bo‘ladi.',
      formulaOrRule: '6CO₂ + 6H₂O + yorug‘lik → C₆H₁₂O₆ + 6O₂↑',
      steps: [
        { title: '1. Jarayon mohiyati', content: 'O‘simlik barglaridagi xlorofill quyosh energiyasini yutadi.' },
        { title: '2. Natija', content: 'Karbonat angidrid yutilib, organik modda va tirik mavjudotlar nafas olishi uchun zarur kislorod ajraladi.' },
      ],
    },
  },
  {
    id: 'bio-3',
    semanticKey: 'bio-inson-qon-1',
    subjectId: 'biologiya',
    topicId: 'bio-inson',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Inson qonida kislorodni o‘pkadan to‘qimalarga tashuvchi oqsil qaysi?',
    options: ['Insulin', 'Gemoglobin', 'Fibrinogen', 'Keratin'],
    correctIndex: 1,
    explanation: {
      summary: 'Eritrotsitlar tarkibidagi temir saqlovchi gemoglobin kislorod bilan birikib oksigemoglobin hosil qiladi.',
      steps: [
        { title: '1. Qon hujayralari', content: 'Qizil qon tanachalari (eritrotsitlar) gaz almashinuvini ta’minlaydi.' },
        { title: '2. Mexanizm', content: 'Gemoglobin o‘pka alveolalarida kislorodni biriktirib, barcha hujayralarga yetkazadi.' },
      ],
    },
  },
  {
    id: 'bio-4',
    semanticKey: 'bio-genetika-dnk-1',
    subjectId: 'biologiya',
    topicId: 'bio-genetika',
    grades: [9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'DNK molekulasida komplementarlik qoidasiga ko‘ra Adenin (A) nukleotidiga qaysi azotli asos mos keladi?',
    options: ['Guanin (G)', 'Sitozin (C)', 'Timin (T)', 'Uratsil (U)'],
    correctIndex: 2,
    explanation: {
      summary: 'Chargaff qoidasiga ko‘ra DNK qo‘sh spiralida A=T va G≡C juftliklari hosil bo‘ladi.',
      formulaOrRule: 'DNK: A — T,  G — C  (RNK da T o‘rniga U bo‘ladi)',
      steps: [
        { title: '1. Komplementarlik', content: 'DNK ning ikki zanjiri vodorod bog‘lari orqali bog‘lanadi.' },
        { title: '2. Juftliklar', content: 'Adenin faqat Timin bilan (2 ta vodorod bog‘i), Guanin esa Sitozin bilan (3 ta bog‘) bog‘lanadi.' },
      ],
    },
  },
  {
    id: 'bio-5',
    semanticKey: 'bio-ekologiya-produtsent-1',
    subjectId: 'biologiya',
    topicId: 'bio-ekologiya',
    grades: [6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Oziq zanjirining birinchi bo‘g‘inini tashkil etuvchi organizmlar (masalan, yashil o‘simliklar) qanday nomlanadi?',
    options: ['Konsumentlar', 'Redutsentlar', 'Produtsentlar', 'Parazitlar'],
    correctIndex: 2,
    explanation: {
      summary: 'Anorganik moddalardan organik modda sintezlovchi organizmlar produtsentlar (ishlab chiqaruvchilar) deyiladi.',
      steps: [
        { title: '1. Ekotizim bo‘g‘inlari', content: 'Produtsentlar (o‘simliklar) → Konsumentlar (iste’molchilar) → Redutsentlar (parchalovchilar).' },
        { title: '2. Xulosa', content: 'Energiya oqimi avtotrof produtsentlardan boshlanadi.' },
      ],
    },
  },

  // ==================== INFORMATIKA ====================
  {
    id: 'inf-1',
    semanticKey: 'inf-bayt-bit-1',
    subjectId: 'informatika',
    topicId: 'inf-sanoq',
    grades: [5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: '1 bayt necha bitdan iborat?',
    options: ['4 bit', '8 bit', '16 bit', '1024 bit'],
    correctIndex: 1,
    explanation: {
      summary: 'Axborot o‘lchov birligida 1 bayt = 8 bit.',
      formulaOrRule: '1 bayt = 8 bit;  1 Kbayt = 1024 bayt',
      steps: [
        { title: '1. Asosiy tushuncha', content: 'Bit — eng kichik axborot birligi (0 yoki 1).' },
        { title: '2. Standart', content: '1 ta belgini kodlash uchun odatda 8 ta bit, ya’ni 1 bayt ishlatiladi.' },
      ],
    },
  },
  {
    id: 'inf-2',
    semanticKey: 'inf-ikkilik-sanoq-1',
    subjectId: 'informatika',
    topicId: 'inf-sanoq',
    grades: [6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'O‘nlik sanoq sistemasidagi 19 sonining ikkilik sanoq sistemasidagi ko‘rinishi qaysi?',
    options: ['10011', '10101', '11001', '10001'],
    correctIndex: 0,
    explanation: {
      summary: '19 ni ketma-ket 2 ga bo‘lib qoldiqlarni teskari tartibda yozamiz: 10011₂.',
      formulaOrRule: '19 = 1·2⁴ + 0·2³ + 0·2² + 1·2¹ + 1·2⁰',
      steps: [
        { title: '1. Bo‘lish bosqichlari', content: '19 ÷ 2 = 9 (qoldiq 1); 9 ÷ 2 = 4 (qoldiq 1); 4 ÷ 2 = 2 (qoldiq 0); 2 ÷ 2 = 1 (qoldiq 0); 1 ÷ 2 = 0 (qoldiq 1).' },
        { title: '2. Teskari yozish', content: 'Oxiridan boshiga qarab yozsak: 10011.' },
      ],
    },
  },
  {
    id: 'inf-3',
    semanticKey: 'inf-algoritm-xossa-1',
    subjectId: 'informatika',
    topicId: 'inf-algoritm',
    grades: [6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Algoritmning chekli qadamlardan iborat bo‘lib, albatta natijaga olib kelish xossasi nima deyiladi?',
    options: ['Diskretlik', 'Natijaviylik (cheklilik)', 'Ommaviylik', 'Tushunarlilik'],
    correctIndex: 1,
    explanation: {
      summary: 'Natijaviylik xossasi algoritmning chekli sondagi qadamdan keyin aniq natija bilan tugashini bildiradi.',
      steps: [
        { title: '1. Algoritm xossalari', content: 'Aniqlik, diskretlik (alohida qadamlar), natijaviylik, ommaviylik.' },
        { title: '2. Moslik', content: 'Chekli qadamda yakunlanib natija berishi — natijaviylik xossasidir.' },
      ],
    },
  },

  // ==================== TABIIY FANLAR (1-6) ====================
  {
    id: 'tab-1',
    semanticKey: 'tab-suv-agregat-1',
    subjectId: 'tabiiy-fanlar',
    topicId: 'tab-modda',
    grades: [1, 2, 3, 4, 5, 6],
    difficulty: 'oson',
    prompt: 'Suv normal atmosfera bosimida necha gradus Selsiy (°C) haroratda muzlaydi?',
    options: ['100 °C', '0 °C', '10 °C', '−10 °C'],
    correctIndex: 1,
    explanation: {
      summary: 'Toza suv 0 °C haroratda suyuq holatdan qattiq holatga (muzga) o‘tadi, 100 °C da esa qaynaydi.',
      steps: [
        { title: '1. Modda holatlari', content: 'Suv tabiatda uch holatda uchraydi: suyuq, qattiq (muz) va gaz (bug‘).' },
        { title: '2. Harorat nuqtasi', content: 'Muzlash harorati 0 °C, qaynash harorati 100 °C.' },
      ],
    },
  },
  {
    id: 'tab-2',
    semanticKey: 'tab-quyosh-energiya-1',
    subjectId: 'tabiiy-fanlar',
    topicId: 'tab-tabiat',
    grades: [1, 2, 3, 4, 5, 6],
    difficulty: 'oson',
    prompt: 'Yer yuzidagi barcha tirik organizmlar uchun asosiy issiqlik va yorug‘lik manbai nima?',
    options: ['Oy', 'Quyosh', 'Shamol', 'Okean'],
    correctIndex: 1,
    explanation: {
      summary: 'Quyosh Yerga yorug‘lik va issiqlik beruvchi eng yaqin yulduzdir.',
      steps: [
        { title: '1. Tabiatdagi ahamiyati', content: 'Quyosh nuri tufayli o‘simliklar o‘sadi, suv aylanadi va iqlim shakllanadi.' },
        { title: '2. Eslatma', content: 'Oy o‘zidan yorug‘lik chiqarmaydi, u Quyosh nurini aks ettiradi.' },
      ],
    },
  },
  {
    id: 'tab-3',
    semanticKey: 'tab-magnit-1',
    subjectId: 'tabiiy-fanlar',
    topicId: 'tab-modda',
    grades: [3, 4, 5, 6],
    difficulty: 'orta',
    prompt: 'Magnit qaysi materialdan yasalgan buyumni o‘ziga tortadi?',
    options: ['Yog‘och', 'Shisha', 'Temir', 'Plastmassa'],
    correctIndex: 2,
    explanation: {
      summary: 'Magnit temir, nikel va kobalt kabi ferromagnit metallarni o‘ziga tortadi.',
      steps: [
        { title: '1. Magnit xossasi', content: 'Yog‘och, shisha va plastmassa magnit maydoniga tortilmaydi.' },
        { title: '2. Xulosa', content: 'Temir mix yoki qisqichlar magnitga kuchli tortiladi.' },
      ],
    },
  },

  // ==================== ASTRONOMIYA ====================
  {
    id: 'ast-1',
    semanticKey: 'ast-quyosh-sayyora-1',
    subjectId: 'astronomiya',
    topicId: 'ast-quyosh',
    grades: [10, 11],
    difficulty: 'oson',
    prompt: 'Quyosh tizimidagi eng katta sayyora qaysi?',
    options: ['Saturn', 'Yupiter', 'Uran', 'Neptun'],
    correctIndex: 1,
    explanation: {
      summary: 'Yupiter Quyosh tizimidagi eng ulkan gaz giganti bo‘lib, massasi boshqa barcha sayyoralarning umumiy massasidan 2,5 barobar katta.',
      steps: [
        { title: '1. Sayyoralar tasnifi', content: 'Ichki tosh sayyoralar (Merkuriy, Venera, Yer, Mars) va tashqi gigant sayyoralar (Yupiter, Saturn, Uran, Neptun).' },
        { title: '2. O‘lchami', content: 'Yupiter diametri Yer diametridan qariyb 11 barobar katta.' },
      ],
    },
  },
  {
    id: 'ast-2',
    semanticKey: 'ast-yoruglik-yili-1',
    subjectId: 'astronomiya',
    topicId: 'ast-yulduz',
    grades: [10, 11],
    difficulty: 'orta',
    prompt: 'Astronomiyada "yorug‘lik yili" nimani o‘lchash birligi hisoblanadi?',
    options: ['Vaqtni', 'Masofani', 'Yorqinlikni', 'Tezlikni'],
    correctIndex: 1,
    explanation: {
      summary: 'Yorug‘lik yili — vakuumda yorug‘likning 1 yil davomida bosib o‘tadigan masofasi (~9,46 × 10¹² km).',
      formulaOrRule: '1 yorug‘lik yili = c · t_yil ≈ 9,46 trillion km',
      steps: [
        { title: '1. Tushuncha', content: 'Nomida "yil" so‘zi bo‘lsa ham, u vaqt emas, ulkan kosmik masofa birligidir.' },
        { title: '2. Qo‘llanilishi', content: 'Yulduzlar va galaktikalar orasidagi masofalarni o‘lchashda ishlatiladi.' },
      ],
    },
  },
];

// Deterministic hash helper for shuffling choices without repeating
function seededShuffle(items: string[], correctIdx: number, seed: number): { options: [string, string, string, string]; correctIndex: number } {
  const indexed = items.map((val, idx) => ({ val, isCorrect: idx === correctIdx }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.abs((seed * 9301 + 49297 + i * 7919) % (i + 1));
    const tmp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = tmp;
  }
  return {
    options: [indexed[0].val, indexed[1].val, indexed[2].val, indexed[3].val],
    correctIndex: indexed.findIndex((x) => x.isCorrect),
  };
}

/**
 * Generates fresh mathematical/physics/chemistry numeric questions with unique semantic keys
 * so students get genuinely new values without ever repeating identical solved problems.
 */
export function generateDynamicStemQuestions(
  subjectId: string,
  topicId: string | 'all',
  grade: number,
  difficulty: Difficulty | 'all',
  seenSemanticKeys: Set<string>,
  seedBase: number
): Question[] {
  const generated: Question[] = [];
  const diffList: Difficulty[] = difficulty === 'all' ? ['oson', 'orta', 'qiyin'] : [difficulty];

  if (subjectId === 'matematika') {
    for (let variant = 1; variant <= 6; variant++) {
      const s = seedBase + variant * 137;

      // 1. Arifmetika (1-4 sinf)
      if ((topicId === 'all' || topicId === 'mat-amallar' || topicId === 'mat-sonlar') && grade <= 5 && diffList.includes('oson')) {
        const a = 15 + ((s * 3) % 45);
        const b = 12 + ((s * 5) % 38);
        const c = 2 + (s % 5);
        const ans = a + b * c;
        const semKey = `dyn-mat-amal-${a}-${b}-${c}`;
        if (!seenSemanticKeys.has(semKey)) {
          const sh = seededShuffle(
            [`${ans}`, `${(a + b) * c}`, `${ans + 6}`, `${ans - 4}`],
            0,
            s
          );
          generated.push({
            id: `${semKey}-${variant}`,
            semanticKey: semKey,
            subjectId: 'matematika',
            topicId: 'mat-amallar',
            grades: [1, 2, 3, 4, 5],
            difficulty: 'oson',
            prompt: `${a} + ${b} × ${c} ifodasining qiymatini hisoblang.`,
            options: sh.options,
            correctIndex: sh.correctIndex,
            explanation: {
              summary: `Amallar tartibiga ko‘ra avval ko‘paytirish, so‘ng qo‘shish bajariladi. Javob: ${ans}.`,
              formulaOrRule: 'Avval ko‘paytirish (×), keyin qo‘shish (+)',
              steps: [
                { title: '1. Masala sharti', content: `${a} + ${b} × ${c} ifodani hisoblash.` },
                { title: '2. Ko‘paytirish bosqichi', content: `${b} × ${c} = ${b * c}.` },
                { title: '3. Qo‘shish bosqichi', content: `${a} + ${b * c} = ${ans}.` },
                { title: '4. Yakuniy javob', content: `${ans}.` },
              ],
            },
          });
        }
      }

      // 2. Foiz masalasi (5-11 sinf)
      if ((topicId === 'all' || topicId === 'mat-foizlar') && grade >= 5 && diffList.includes('orta')) {
        const base = (12 + (s % 25)) * 10;
        const pct = [10, 15, 20, 25, 30][s % 5];
        const part = (base * pct) / 100;
        const ans = base + part;
        const semKey = `dyn-mat-foiz-${base}-${pct}`;
        if (!seenSemanticKeys.has(semKey)) {
          const sh = seededShuffle(
            [`${ans}`, `${base - part}`, `${part}`, `${ans + 10}`],
            0,
            s
          );
          generated.push({
            id: `${semKey}-${variant}`,
            semanticKey: semKey,
            subjectId: 'matematika',
            topicId: 'mat-foizlar',
            grades: [5, 6, 7, 8, 9, 10, 11],
            difficulty: 'orta',
            prompt: `${base} sonini ${pct}% ga oshirsak, qanday son hosil bo‘ladi?`,
            options: sh.options,
            correctIndex: sh.correctIndex,
            explanation: {
              summary: `${base} sonining ${pct}% i ${part} ga teng, qo‘shilganda ${ans} hosil bo‘ladi.`,
              formulaOrRule: 'Yangi qiymat = Son + (Son × Foiz / 100)',
              steps: [
                { title: '1. Foizni topish', content: `${base} × ${pct} / 100 = ${part}.` },
                { title: '2. Oshirish amali', content: `${base} + ${part} = ${ans}.` },
                { title: '3. Yakuniy javob', content: `${ans}.` },
              ],
            },
          });
        }
      }

      // 3. Chiziqli tenglama (3-11 sinf)
      if ((topicId === 'all' || topicId === 'mat-tenglamalar') && grade >= 3 && diffList.includes('orta')) {
        const k = 2 + (s % 7);
        const xVal = 4 + ((s * 2) % 11);
        const b = 5 + (s % 15);
        const rhs = k * xVal + b;
        const semKey = `dyn-mat-teng-${k}-${xVal}-${b}`;
        if (!seenSemanticKeys.has(semKey)) {
          const sh = seededShuffle(
            [`x = ${xVal}`, `x = ${xVal + 2}`, `x = ${xVal - 1}`, `x = ${xVal + 4}`],
            0,
            s
          );
          generated.push({
            id: `${semKey}-${variant}`,
            semanticKey: semKey,
            subjectId: 'matematika',
            topicId: 'mat-tenglamalar',
            grades: [3, 4, 5, 6, 7, 8, 9, 10, 11],
            difficulty: 'orta',
            prompt: `${k}x + ${b} = ${rhs} tenglamaning ildizini toping.`,
            options: sh.options,
            correctIndex: sh.correctIndex,
            explanation: {
              summary: `${rhs} dan ${b} ayirib, ${k} ga bo‘lganda x = ${xVal} chiqadi.`,
              formulaOrRule: 'kx + b = c  ⇒  x = (c − b) / k',
              steps: [
                { title: '1. Noma’lum hadni ajratish', content: `${k}x = ${rhs} − ${b} = ${rhs - b}.` },
                { title: '2. Bo‘lish', content: `x = ${rhs - b} / ${k} = ${xVal}.` },
                { title: '3. Tekshirish', content: `${k} × ${xVal} + ${b} = ${rhs}.` },
              ],
            },
          });
        }
      }
    }
  }

  if (subjectId === 'algebra' && grade >= 7) {
    for (let variant = 1; variant <= 5; variant++) {
      const s = seedBase + variant * 193;
      if ((topicId === 'all' || topicId === 'alg-tenglama') && diffList.includes('orta')) {
        const r1 = 2 + (s % 6);
        const r2 = 3 + ((s * 3) % 7);
        const sum = r1 + r2;
        const prod = r1 * r2;
        const semKey = `dyn-alg-quad-${r1}-${r2}`;
        if (!seenSemanticKeys.has(semKey)) {
          const sh = seededShuffle(
            [`${r1} va ${r2}`, `${-r1} va ${-r2}`, `${r1 + 1} va ${r2 - 1}`, `${sum} va ${prod}`],
            0,
            s
          );
          generated.push({
            id: `${semKey}-${variant}`,
            semanticKey: semKey,
            subjectId: 'algebra',
            topicId: 'alg-tenglama',
            grades: [8, 9, 10, 11],
            difficulty: 'orta',
            prompt: `x² − ${sum}x + ${prod} = 0 kvadrat tenglamaning ildizlarini toping.`,
            options: sh.options,
            correctIndex: sh.correctIndex,
            explanation: {
              summary: `Viyet teoremasiga ko‘ra yig‘indisi ${sum}, ko‘paytmasi ${prod} bo‘lgan sonlar: ${r1} va ${r2}.`,
              formulaOrRule: 'x₁ + x₂ = −p,  x₁ · x₂ = q',
              steps: [
                { title: '1. Diskriminant', content: `D = (${sum})² − 4·1·${prod} = ${sum * sum - 4 * prod}.` },
                { title: '2. Ildizlarni topish', content: `x₁ = ${r1}, x₂ = ${r2}.` },
              ],
            },
          });
        }
      }
    }
  }

  if (subjectId === 'geometriya' && grade >= 7) {
    for (let variant = 1; variant <= 4; variant++) {
      const s = seedBase + variant * 211;
      if ((topicId === 'all' || topicId === 'geo-turtburchak') && diffList.includes('oson')) {
        const a = 6 + (s % 12);
        const b = 4 + ((s * 2) % 9);
        const area = a * b;
        const semKey = `dyn-geo-rect-${a}-${b}`;
        if (!seenSemanticKeys.has(semKey)) {
          const sh = seededShuffle(
            [`${area} sm²`, `${2 * (a + b)} sm²`, `${area + a} sm²`, `${Math.round(area / 2)} sm²`],
            0,
            s
          );
          generated.push({
            id: `${semKey}-${variant}`,
            semanticKey: semKey,
            subjectId: 'geometriya',
            topicId: 'geo-turtburchak',
            grades: [7, 8, 9, 10, 11],
            difficulty: 'oson',
            prompt: `Tomonlari ${a} sm va ${b} sm bo‘lgan to‘g‘ri to‘rtburchakning yuzini toping.`,
            options: sh.options,
            correctIndex: sh.correctIndex,
            visual: { type: 'geometry-rect', data: { width: `${a} sm`, height: `${b} sm` } },
            explanation: {
              summary: `To‘g‘ri to‘rtburchak yuzi uning bo‘yi va enining ko‘paytmasiga teng: ${area} sm².`,
              formulaOrRule: 'S = a · b',
              steps: [
                { title: '1. Berilgan', content: `a = ${a} sm, b = ${b} sm.` },
                { title: '2. Hisoblash', content: `S = ${a} × ${b} = ${area} sm².` },
              ],
            },
          });
        }
      }
    }
  }

  if (subjectId === 'fizika' && grade >= 6) {
    for (let variant = 1; variant <= 4; variant++) {
      const s = seedBase + variant * 179;
      if ((topicId === 'all' || topicId === 'fiz-harakat') && diffList.includes('oson')) {
        const v = 10 + (s % 15) * 5;
        const t = 2 + (s % 5);
        const dist = v * t;
        const semKey = `dyn-fiz-dist-${v}-${t}`;
        if (!seenSemanticKeys.has(semKey)) {
          const sh = seededShuffle(
            [`${dist} km`, `${Math.round(v / t)} km`, `${dist + v} km`, `${v + t} km`],
            0,
            s
          );
          generated.push({
            id: `${semKey}-${variant}`,
            semanticKey: semKey,
            subjectId: 'fizika',
            topicId: 'fiz-harakat',
            grades: [6, 7, 8, 9, 10, 11],
            difficulty: 'oson',
            prompt: `Poyezd ${v} km/soat o‘zgarmas tezlik bilan ${t} soat harakatlandi. U qancha masofa bosib o‘tgan?`,
            options: sh.options,
            correctIndex: sh.correctIndex,
            explanation: {
              summary: `Tekis harakatda bosib o‘tilgan yo‘l tezlik va vaqt ko‘paytmasiga teng: ${dist} km.`,
              formulaOrRule: 'S = v · t',
              steps: [
                { title: '1. Berilgan', content: `v = ${v} km/soat, t = ${t} soat.` },
                { title: '2. Hisoblash', content: `S = ${v} × ${t} = ${dist} km.` },
              ],
            },
          });
        }
      }
    }
  }

  return generated;
}
