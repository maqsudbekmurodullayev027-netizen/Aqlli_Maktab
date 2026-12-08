import { Difficulty, Question } from '../types/school';

export const IQ_QUESTIONS: Question[] = [
  // 1. Sonlar ketma-ketligi
  {
    id: 'iq-son-1',
    semanticKey: 'iq-sonlar-fibonachchi-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-sonlar',
    iqCategory: 'sonlar-ketma-ketligi',
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Ketma-ketlikni davom ettiring:  2, 5, 10, 17, 26, ?',
    options: ['35', '37', '36', '39'],
    correctIndex: 1,
    explanation: {
      summary: 'Qo‘shilayotgan farqlar ketma-ket toq sonlar: +3, +5, +7, +9, +11.',
      formulaOrRule: 'aₙ = n² + 1  (yoki ketma-ket toq son qo‘shiladi)',
      steps: [
        { title: '1. Farqlarni aniqlash', content: '5 − 2 = 3;  10 − 5 = 5;  17 − 10 = 7;  26 − 17 = 9.' },
        { title: '2. Keyingi qadam', content: 'Navbatdagi farq +11 bo‘lishi kerak.' },
        { title: '3. Hisoblash', content: '26 + 11 = 37.' },
      ],
    },
  },
  {
    id: 'iq-son-2',
    semanticKey: 'iq-sonlar-aralash-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-sonlar',
    iqCategory: 'sonlar-ketma-ketligi',
    grades: [4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Qonuniyatni topib, ? o‘rnidagi sonni aniqlang:  3, 7, 15, 31, 63, ?',
    options: ['95', '125', '127', '128'],
    correctIndex: 2,
    explanation: {
      summary: 'Har bir keyingi had avvalgisini 2 ga ko‘paytirib, 1 qo‘shish orqali hosil bo‘ladi.',
      formulaOrRule: 'aₙ₊₁ = 2 · aₙ + 1',
      steps: [
        { title: '1. Qoidani tekshirish', content: '3×2+1 = 7; 7×2+1 = 15; 15×2+1 = 31; 31×2+1 = 63.' },
        { title: '2. Hisoblash', content: '63 × 2 + 1 = 126 + 1 = 127.' },
      ],
    },
  },

  // 2. Shakllar ketma-ketligi (SVG Visual!)
  {
    id: 'iq-shakl-1',
    semanticKey: 'iq-shakl-tomonlar-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-shakllar',
    iqCategory: 'shakllar-ketma-ketligi',
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Rasmdagi shakllar ketma-ketligini kuzating. 4-o‘rinda qaysi shakl bo‘lishi kerak?',
    options: ['Doira (0 burchak)', 'Oltiburchak (6 tomon)', 'Uchburchak (3 tomon)', 'Yetti burchakli yulduz'],
    correctIndex: 1,
    visual: {
      type: 'sequence-shapes',
      data: { sidesList: [3, 4, 5], label: '?' },
    },
    explanation: {
      summary: 'Shakllarning tomonlari soni har qadamda 1 taga ortib bormoqda: 3 → 4 → 5 → 6.',
      steps: [
        { title: '1. Kuzatuv', content: '1-shakl: uchburchak (3 tomon); 2-shakl: kvadrat (4 tomon); 3-shakl: beshburchak (5 tomon).' },
        { title: '2. Xulosa', content: '4-shakl 6 ta tomonga ega oltiburchak bo‘ladi.' },
      ],
    },
  },
  {
    id: 'iq-shakl-2',
    semanticKey: 'iq-shakl-burilish-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-shakllar',
    iqCategory: 'shakllar-ketma-ketligi',
    grades: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Strelka har bir qadamda soat strelkasi yo‘nalishida 90° ga burilmoqda (Yuqori → O‘ng → Past). 4-qadamda strelka qayerga qaraydi?',
    options: ['Yuqoriga', 'Chapga', 'O‘ngga', 'Pastga'],
    correctIndex: 1,
    visual: {
      type: 'sequence-shapes',
      data: { arrows: [0, 90, 180], label: '?' },
    },
    explanation: {
      summary: '90° burilishlar ketma-ketligi: 0° (Yuqori) → 90° (O‘ng) → 180° (Past) → 270° (Chap).',
      steps: [
        { title: '1. Burchaklar tahlili', content: 'Har qadamda +90° soat yo‘nalishida buriladi.' },
        { title: '2. 4-holat', content: '180° + 90° = 270°, ya’ni strelka chap tomonga qaraydi.' },
      ],
    },
  },

  // 3. Mantiqiy topishmoqlar
  {
    id: 'iq-top-1',
    semanticKey: 'iq-topishmoq-sham-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-topishmoq',
    iqCategory: 'mantiqiy-topishmoqlar',
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Xonada 7 ta yonib turgan sham bor edi. Birozdan so‘ng ulardan 3 tasi o‘chib qoldi. Ertalab xonada nechta sham qoladi?',
    options: ['7 ta', '4 ta', '3 ta', '0 ta'],
    correctIndex: 2,
    explanation: {
      summary: 'Yonib turgan 4 ta sham oxirigacha erib tugaydi, o‘chib qolgan 3 ta sham esa saqlanib qoladi.',
      steps: [
        { title: '1. Mantiqiy tuzoq', content: 'Ko‘pchilik 7 − 3 = 4 deb o‘ylaydi, ammo yonishda davom etgan shamlar erib bitadi.' },
        { title: '2. To‘g‘ri xulosa', content: 'Faqat o‘chib qolgan 3 ta sham qoladi.' },
      ],
    },
  },

  // 4. Analogiyalar
  {
    id: 'iq-ana-1',
    semanticKey: 'iq-analogiya-termometr-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-analogiya',
    iqCategory: 'analogiyalar',
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Termometr : Harorat  ::  Barometr : ?',
    options: ['Shamol tezligi', 'Atmosfera bosimi', 'Namlik', 'Vaqt'],
    correctIndex: 1,
    explanation: {
      summary: 'Termometr haroratni o‘lchaydigan asbob bo‘lganidek, barometr atmosfera bosimini o‘lchaydi.',
      steps: [
        { title: '1. Juftlik aloqasi', content: '[O‘lchov asbobi] : [O‘lchanadigan kattalik].' },
        { title: '2. Moslik', content: 'Barometr havo bosimini o‘lchash uchun ishlatiladi.' },
      ],
    },
  },
  {
    id: 'iq-ana-2',
    semanticKey: 'iq-analogiya-kitob-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-analogiya',
    iqCategory: 'analogiyalar',
    grades: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Muallif : Kitob  ::  Bastakor : ?',
    options: ['Musiqa asbobi', 'Simfoniya', 'Dirijyor', 'Konsert zali'],
    correctIndex: 1,
    explanation: {
      summary: 'Muallif kitob yaratadi, bastakor esa musiqiy asar (simfoniya) yaratadi.',
      steps: [
        { title: '1. Mantiqiy juftlik', content: '[Ijodkor] : [Uning yaratgan asari].' },
        { title: '2. Yakun', content: 'Simfoniya — bastakor yaratadigan ijod mahsuli.' },
      ],
    },
  },

  // 5. Ortib qolgan elementni topish
  {
    id: 'iq-ort-1',
    semanticKey: 'iq-ortiqcha-planet-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-ortiqcha',
    iqCategory: 'ortiqcha-element',
    grades: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Quyidagilardan qaysi biri umumiy guruhga kirmaydi (ortiqcha)?',
    options: ['Mars', 'Venera', 'Oy', 'Yupiter'],
    correctIndex: 2,
    explanation: {
      summary: 'Mars, Venera va Yupiter — Quyosh tizimidagi sayyoralar. Oy esa Yerning tabiiy yo‘ldoshidir.',
      steps: [
        { title: '1. Umumiy xossa', content: 'Sayyoralar Quyosh atrofida aylanadi.' },
        { title: '2. Farqli element', content: 'Oy sayyora emas, sayyoraning yo‘ldoshi.' },
      ],
    },
  },

  // 6. Qonuniyatni aniqlash (Matrix SVG)
  {
    id: 'iq-qon-1',
    semanticKey: 'iq-qonuniyat-matritsa-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-qonuniyat',
    iqCategory: 'qonuniyat',
    grades: [4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: '3×3 jadvaldagi sonlar qonuniyatini toping va ? o‘rnidagi sonni aniqlang.',
    options: ['18', '21', '24', '15'],
    correctIndex: 1,
    visual: {
      type: 'matrix-numbers',
      data: {
        rows: [
          ['2', '4', '8'],
          ['3', '5', '15'],
          ['3', '7', '?'],
        ],
      },
    },
    explanation: {
      summary: 'Har bir qatordagi uchinchi son birinchi ikki sonning ko‘paytmasiga teng.',
      formulaOrRule: 'Ustun₃ = Ustun₁ × Ustun₂',
      steps: [
        { title: '1. Birinchi qator', content: '2 × 4 = 8.' },
        { title: '2. Ikkinchi qator', content: '3 × 5 = 15.' },
        { title: '3. Uchinchi qator', content: '3 × 7 = 21.' },
      ],
    },
  },

  // 7. Fazoviy fikrlash
  {
    id: 'iq-faz-1',
    semanticKey: 'iq-fazoviy-kub-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-fazoviy',
    iqCategory: 'fazoviy-fikrlash',
    grades: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'O‘yin kubining (zarning) qarama-qarshi yoqlaridagi nuqtalar yig‘indisi har doim 7 ga teng. Agar yuqori yoqda 2 nuqta bo‘lsa, pastki yoqda nechta nuqta bor?',
    options: ['4', '5', '6', '3'],
    correctIndex: 1,
    visual: {
      type: 'spatial-cube',
      data: { top: 2, front: 3, right: 1 },
    },
    explanation: {
      summary: 'Qarama-qarshi yoqlar yig‘indisi 7 bo‘lgani uchun 7 − 2 = 5.',
      formulaOrRule: 'Yuqori + Pastki = 7',
      steps: [
        { title: '1. Fazoviy shart', content: 'Yuqori va pastki yoqlar bir-biriga qarama-qarshi joylashgan.' },
        { title: '2. Hisoblash', content: '7 − 2 = 5 ta nuqta.' },
      ],
    },
  },

  // 8. Matematik mantiq
  {
    id: 'iq-mat-1',
    semanticKey: 'iq-matmantiq-yosh-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-matmantiq',
    iqCategory: 'matematik-mantiq',
    grades: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Akasi 14 yoshda, ukasi esa undan 6 yosh kichik. Necha yildan keyin ularning yoshlari yig‘indisi 30 ga teng bo‘ladi?',
    options: ['4 yildan keyin', '5 yildan keyin', '8 yildan keyin', '6 yildan keyin'],
    correctIndex: 0,
    explanation: {
      summary: 'Hozir yoshlari yig‘indisi 14 + 8 = 22. Har yili ikkalasining yig‘indisi 2 yoshga ortadi: (30 − 22) / 2 = 4 yil.',
      steps: [
        { title: '1. Hozirgi yoshlar', content: 'Akasi 14, ukasi 14 − 6 = 8 yoshda. Yig‘indi: 14 + 8 = 22.' },
        { title: '2. Yetishmayotgan yosh', content: '30 − 22 = 8 yosh.' },
        { title: '3. Muhim nuqta', content: 'Har yili ikki kishining yoshi ham 1 tadan (jami 2 taga) oshadi: 8 / 2 = 4 yil.' },
      ],
    },
  },

  // 9. Muammoli vaziyatlar
  {
    id: 'iq-vaz-1',
    semanticKey: 'iq-vaziyat-qayiq-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-vaziyat',
    iqCategory: 'muammoli-vaziyatlar',
    grades: [4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Daryoning bir qirg‘og‘ida 1 ta bo‘ri, 1 ta echki va 1 bog‘ karam bor. Qayiqchi bir vaqtda o‘zidan tashqari faqat bitta narsani o‘tkaza oladi. Nazoratsiz qolganda bo‘ri echkini, echki karamni yeb qo‘yadi. Qayiqchi hammasini eson-omon o‘tkazishi uchun birinchi bo‘lib narigi qirg‘oqqa nimani olib o‘tishi shart?',
    options: ['Bo‘rini', 'Karamni', 'Echkini', 'Farqi yo‘q'],
    correctIndex: 2,
    explanation: {
      summary: 'Birinchi qadamda faqat echkini o‘tkazish xavfsiz, chunki bo‘ri karamni yemaydi.',
      steps: [
        { title: '1. Qirg‘oq tahlili', content: 'Bo‘rini olib ketsangiz — echki karamni yeydi. Karamni olib ketsangiz — bo‘ri echkini yeydi.' },
        { title: '2. Yechim', content: 'Avval echkini olib o‘tilsa, qirg‘oqda bo‘ri va karam tinch qoladi.' },
      ],
    },
  },

  // 10. Diqqat va kuzatuvchanlik
  {
    id: 'iq-diq-1',
    semanticKey: 'iq-diqqat-shifr-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-diqqat',
    iqCategory: 'diqqat-kuzatuvchanlik',
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Agar "KITOB" so‘zi 2-9-20-15-2 deb shifrlandi (harf alifbodagi tartibi emas, shartli kod bo‘lsa, har bir harf bir raqamga mos): "OLMA" = 1-3-4-5, "LOLA" = 3-1-3-5. Unda "MOLA" qanday kodlanadi?',
    options: ['4-1-3-5', '4-3-1-5', '5-1-3-4', '4-1-5-3'],
    correctIndex: 0,
    explanation: {
      summary: 'Harflarga mos kodlarni ajratamiz: O=1, L=3, M=4, A=5. Demak MOLA = 4-1-3-5.',
      steps: [
        { title: '1. Harf-raqam jadvali', content: 'OLMA (1-3-4-5) dan O=1, L=3, M=4, A=5 ekani ko‘rinadi.' },
        { title: '2. Tekshirish', content: 'LOLA = 3-1-3-5 (mos keldi).' },
        { title: '3. Kodlash', content: 'M(4) - O(1) - L(3) - A(5) → 4-1-3-5.' },
      ],
    },
  },

  // 11. Murakkab boshqotirmalar
  {
    id: 'iq-mur-1',
    semanticKey: 'iq-murakkab-yolganchi-1',
    subjectId: 'iq-mantiq',
    topicId: 'iq-murakkab',
    iqCategory: 'murakkab-boshqotirmalar',
    grades: [6, 7, 8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Uch do‘st — Ali, Vali va G‘anidan faqat bittasi musobaqada g‘olib bo‘ldi. Ali: "Men g‘olib emasman" dedi. Vali: "G‘olib — G‘ani" dedi. G‘ani: "Vali yolg‘on gapiryapti" dedi. Agar faqat bitta do‘st rost gapirgan bo‘lsa, kim g‘olib?',
    options: ['Ali', 'Vali', 'G‘ani', 'Aniqlab bo‘lmaydi'],
    correctIndex: 0,
    explanation: {
      summary: 'Vali va G‘anining gaplari bir-biriga zid bo‘lgani uchun aynan ulardan biri rost, biri yolg‘on gapirgan. Demak, Ali albatta yolg‘on gapirgan!',
      steps: [
        { title: '1. Ziddiyatni topish', content: 'Vali "G‘olib — G‘ani" deydi, G‘ani esa buni inkor qiladi. Demak, rostgo‘y shu ikkalasidan biri.' },
        { title: '2. Alining gapi', content: 'Faqat 1 kishi rost gapirgani uchun Ali yolg‘on gapirgan. "Men g‘olib emasman" gapi yolg‘on bo‘lsa, g‘olib — Ali!' },
        { title: '3. Tekshirish', content: 'G‘olib Ali bo‘lsa: Ali (yolg‘on), Vali (yolg‘on), G‘ani (rost). Shart to‘liq bajarildi.' },
      ],
    },
  },
];

export function generateDynamicIQQuestions(
  topicId: string | 'all',
  difficulty: Difficulty | 'all',
  seenSemanticKeys: Set<string>,
  seedBase: number
): Question[] {
  const generated: Question[] = [];
  const diffList: Difficulty[] = difficulty === 'all' ? ['oson', 'orta', 'qiyin'] : [difficulty];

  for (let v = 1; v <= 6; v++) {
    const s = seedBase + v * 151;

    // Dynamic Arithmetic/Geometric Sequence
    if ((topicId === 'all' || topicId === 'iq-sonlar') && diffList.includes('oson')) {
      const start = 3 + (s % 9);
      const step = 4 + ((s * 2) % 7);
      const seq = [start, start + step, start + 2 * step, start + 3 * step, start + 4 * step];
      const nextVal = start + 5 * step;
      const semKey = `dyn-iq-seq-${start}-${step}`;
      if (!seenSemanticKeys.has(semKey)) {
        generated.push({
          id: `${semKey}-${v}`,
          semanticKey: semKey,
          subjectId: 'iq-mantiq',
          topicId: 'iq-sonlar',
          iqCategory: 'sonlar-ketma-ketligi',
          grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          difficulty: 'oson',
          prompt: `Sonlar ketma-ketligida ? o‘rniga qaysi son mos keladi:  ${seq.join(', ')}, ?`,
          options: [`${nextVal}`, `${nextVal + 2}`, `${nextVal - step + 1}`, `${nextVal + step}`],
          correctIndex: 0,
          explanation: {
            summary: `Har bir keyingi son avvalgisidan ${step} taga ortib bormoqda. Javob: ${nextVal}.`,
            formulaOrRule: `aₙ₊₁ = aₙ + ${step}`,
            steps: [
              { title: '1. Farqni topish', content: `${seq[1]} − ${seq[0]} = ${step},  ${seq[2]} − ${seq[1]} = ${step}.` },
              { title: '2. Hisoblash', content: `${seq[4]} + ${step} = ${nextVal}.` },
            ],
          },
        });
      }
    }

    // Dynamic 2nd-order difference sequence
    if ((topicId === 'all' || topicId === 'iq-sonlar') && diffList.includes('orta')) {
      const a0 = 2 + (s % 6);
      const d0 = 2 + (s % 4);
      const a1 = a0 + d0;
      const a2 = a1 + (d0 + 2);
      const a3 = a2 + (d0 + 4);
      const a4 = a3 + (d0 + 6);
      const ans = a4 + (d0 + 8);
      const semKey = `dyn-iq-seq2-${a0}-${d0}`;
      if (!seenSemanticKeys.has(semKey)) {
        generated.push({
          id: `${semKey}-${v}`,
          semanticKey: semKey,
          subjectId: 'iq-mantiq',
          topicId: 'iq-sonlar',
          iqCategory: 'sonlar-ketma-ketligi',
          grades: [4, 5, 6, 7, 8, 9, 10, 11],
          difficulty: 'orta',
          prompt: `Ketma-ketlikni davom ettiring:  ${a0}, ${a1}, ${a2}, ${a3}, ${a4}, ?`,
          options: [`${ans - 2}`, `${ans}`, `${ans + 4}`, `${ans + 2}`],
          correctIndex: 1,
          explanation: {
            summary: `Qo‘shilayotgan farqlar har safar 2 taga ortmoqda: +${d0}, +${d0 + 2}, +${d0 + 4}, +${d0 + 6}, +${d0 + 8}.`,
            steps: [
              { title: '1. Farqlar qatori', content: `+${d0}, +${d0 + 2}, +${d0 + 4}, +${d0 + 6}.` },
              { title: '2. Keyingi had', content: `${a4} + ${d0 + 8} = ${ans}.` },
            ],
          },
        });
      }
    }

    // Dynamic Matrix pattern
    if ((topicId === 'all' || topicId === 'iq-qonuniyat') && diffList.includes('qiyin')) {
      const r1a = 2 + (s % 5);
      const r1b = 3 + (s % 4);
      const r2a = 4 + (s % 5);
      const r2b = 2 + ((s * 3) % 5);
      const r3a = 5 + (s % 4);
      const r3b = 4 + (s % 5);
      const ans = r3a * r3b + 2;
      const semKey = `dyn-iq-mat-${r1a}-${r2b}-${r3a}-${r3b}`;
      if (!seenSemanticKeys.has(semKey)) {
        generated.push({
          id: `${semKey}-${v}`,
          semanticKey: semKey,
          subjectId: 'iq-mantiq',
          topicId: 'iq-qonuniyat',
          iqCategory: 'qonuniyat',
          grades: [5, 6, 7, 8, 9, 10, 11],
          difficulty: 'qiyin',
          prompt: 'Jadvaldagi sonlar orasidagi umumiy qonuniyatni toping va ? o‘rnidagi sonni aniqlang.',
          options: [`${ans - 2}`, `${ans}`, `${ans + 3}`, `${r3a + r3b}`],
          correctIndex: 1,
          visual: {
            type: 'matrix-numbers',
            data: {
              rows: [
                [`${r1a}`, `${r1b}`, `${r1a * r1b + 2}`],
                [`${r2a}`, `${r2b}`, `${r2a * r2b + 2}`],
                [`${r3a}`, `${r3b}`, '?'],
              ],
            },
          },
          explanation: {
            summary: `Har bir qatordagi uchinchi son = (1-son × 2-son) + 2. Javob: ${ans}.`,
            formulaOrRule: 'C = (A × B) + 2',
            steps: [
              { title: '1. Tekshirish', content: `(${r1a}×${r1b})+2 = ${r1a * r1b + 2};  (${r2a}×${r2b})+2 = ${r2a * r2b + 2}.` },
              { title: '2. Hisoblash', content: `(${r3a}×${r3b})+2 = ${r3a * r3b} + 2 = ${ans}.` },
            ],
          },
        });
      }
    }
  }

  return generated;
}
