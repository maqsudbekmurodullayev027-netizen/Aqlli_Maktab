import { Question } from '../types/school';

export const PART2_QUESTIONS: Question[] = [
  // ==================== ONA TILI ====================
  {
    id: 'ona-1',
    semanticKey: 'ona-fonetika-unli-1',
    subjectId: 'ona-tili',
    topicId: 'ona-fonetika',
    grades: [1, 2, 3, 4, 5, 6],
    difficulty: 'oson',
    prompt: 'Hozirgi o‘zbek adabiy tilida nechta unli tovush bor?',
    options: ['5 ta', '6 ta', '8 ta', '9 ta'],
    correctIndex: 1,
    explanation: {
      summary: 'Hozirgi o‘zbek adabiy tilida 6 ta unli tovush mavjud: a, i, o, u, o‘, e.',
      formulaOrRule: 'Unlilar (6 ta): a, i, e, u, o, o‘ | Undoshlar: 24 ta (jismonan 23 harf + ng)',
      steps: [
        { title: '1. Fonetik qoida', content: 'Unli tovushlar o‘pkadan chiqayotgan havo oqimining to‘siqqa uchramasdan chiqishidan hosil bo‘ladi.' },
        { title: '2. Ro‘yxat', content: 'Bular: a, o, i, e, u, o‘ — jami 6 ta.' },
      ],
    },
  },
  {
    id: 'ona-2',
    semanticKey: 'ona-leksika-sinonim-1',
    subjectId: 'ona-tili',
    topicId: 'ona-leksika',
    grades: [3, 4, 5, 6, 7, 8],
    difficulty: 'oson',
    prompt: 'Quyidagi so‘zlardan qaysi biri "botir" so‘ziga ma’nodosh (sinonim) bo‘la oladi?',
    options: ['Qo‘rqoq', 'Jasur', 'Sokin', 'Kamtar'],
    correctIndex: 1,
    explanation: {
      summary: 'Sinonimlar — shakli har xil, ammo ma’nosi bir-biriga yaqin so‘zlardir. "Botir" va "jasur" ma’nodoshdir.',
      steps: [
        { title: '1. So‘z ma’nosi', content: '"Botir" — qo‘rqmas, mard, dovyurak degan ma’noni bildiradi.' },
        { title: '2. Variantlar tahlili', content: '"Qo‘rqoq" — antonim (qarama-qarshi ma’noli); "Jasur" — sinonim.' },
      ],
    },
  },
  {
    id: 'ona-3',
    semanticKey: 'ona-morfologiya-sifat-1',
    subjectId: 'ona-tili',
    topicId: 'ona-morfologiya',
    grades: [4, 5, 6, 7, 8, 9],
    difficulty: 'orta',
    prompt: 'Qaysi qatorda orttirma darajadagi sifat berilgan?',
    options: ['Qizg‘ish', 'Kattaroq', 'Eng baland', 'Yashil'],
    correctIndex: 2,
    explanation: {
      summary: '"Eng", "juda", "nihoyatda" kabi kuchaytiruvchi so‘zlar bilan kelgan sifat orttirma darajada bo‘ladi.',
      formulaOrRule: 'Oddiy: baland | Qiyosiy: balandroq | Orttirma: eng baland | Ozaytirma: qizg‘ish',
      steps: [
        { title: '1. Darajalar tahlili', content: '"Qizg‘ish" — ozaytirma daraja; "Kattaroq" — qiyosiy daraja; "Yashil" — oddiy daraja.' },
        { title: '2. Xulosa', content: '"Eng baland" belgisi eng yuqori darajada ekanini bildiradi.' },
      ],
    },
  },
  {
    id: 'ona-4',
    semanticKey: 'ona-sintaksis-ega-1',
    subjectId: 'ona-tili',
    topicId: 'ona-sintaksis',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: '"Ilm olish — har bir yoshning sharafli burchidir." gapida ega qaysi so‘z birikmasi bilan ifodalangan?',
    options: ['Har bir yoshning', 'Sharafli burchidir', 'Ilm olish', 'Yoshning burchidir'],
    correctIndex: 2,
    explanation: {
      summary: 'Kim? yoki nima? so‘rog‘iga javob bo‘lib, hukm qaratilgan bosh bo‘lak — ega. Bu gapda harakat nomi birikmasi "Ilm olish" egadir.',
      steps: [
        { title: '1. Kesimni topish', content: 'Kesim — "sharafli burchidir" (kimning? har bir yoshning).' },
        { title: '2. Egaga savol berish', content: 'Nima sharafli burchidir? — "Ilm olish" (harakat nomi birikmasi).' },
      ],
    },
  },

  // ==================== ADABIYOT ====================
  {
    id: 'ada-1',
    semanticKey: 'ada-navoiy-xamsa-1',
    subjectId: 'adabiyot',
    topicId: 'ada-mumtoz',
    grades: [6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Alisher Navoiy "Xamsa"sining birinchi dostoni qaysi?',
    options: ['Farhod va Shirin', 'Hayrat ul-abror', 'Layli va Majnun', 'Sab’ai sayyor'],
    correctIndex: 1,
    explanation: {
      summary: 'Alisher Navoiy 1483–1485-yillarda turkiy tilda ilk "Xamsa"ni yaratgan va uning birinchi dostoni "Hayrat ul-abror" ("Yaxshi kishilarning hayratlanishi") dir.',
      steps: [
        { title: '1. Xamsa tarkibi', content: '1) Hayrat ul-abror, 2) Farhod va Shirin, 3) Layli va Majnun, 4) Sab’ai sayyor, 5) Saddi Iskandariy.' },
        { title: '2. Xulosa', content: 'Birinchi falsafiy-didaktik doston — "Hayrat ul-abror".' },
      ],
    },
  },
  {
    id: 'ada-2',
    semanticKey: 'ada-qodiriy-roman-1',
    subjectId: 'adabiyot',
    topicId: 'ada-zamonaviy',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'O‘zbek adabiyotidagi ilk roman — "O‘tkan kunlar" asarining muallifi kim?',
    options: ['Cho‘lpon', 'Abdulla Qodiriy', 'Oybek', 'G‘afur G‘ulom'],
    correctIndex: 1,
    explanation: {
      summary: '"O‘tkan kunlar" romani Abdulla Qodiriy tomonidan 1922–1926-yillarda yozilgan va o‘zbek romanchilik maktabiga asos solgan.',
      steps: [
        { title: '1. Adabiy fakt', content: 'Abdulla Qodiriy (Julqunboy) XIX asr o‘rtalaridagi Toshkent va Qo‘qon xonligi voqealarini Otabek va Kumush taqdiri orqali tasvirlagan.' },
      ],
    },
  },
  {
    id: 'ada-3',
    semanticKey: 'ada-xalq-doston-1',
    subjectId: 'adabiyot',
    topicId: 'ada-xalq',
    grades: [5, 6, 7, 8],
    difficulty: 'oson',
    prompt: '"Alpomish" dostoni xalq og‘zaki ijodining qaysi janriga mansub?',
    options: ['Ertak', 'Qahramonlik dostoni', 'Latifa', 'Masal'],
    correctIndex: 1,
    explanation: {
      summary: '"Alpomish" o‘zbek xalqining ming yillik qahramonlik eposi (dostoni) hisoblanadi.',
      steps: [
        { title: '1. Janr xususiyati', content: 'Doston nazm va nasr aralash holda baxshilar tomonidan do‘mbira jo‘rligida kuylanadigan yirik epik asardir.' },
      ],
    },
  },

  // ==================== INGLIZ TILI ====================
  {
    id: 'eng-1',
    semanticKey: 'eng-tense-present-simple-1',
    subjectId: 'ingliz-tili',
    topicId: 'eng-tenses',
    grades: [3, 4, 5, 6, 7, 8],
    difficulty: 'oson',
    prompt: 'To‘g‘ri variantni tanlang: "She _____ to school every morning."',
    options: ['go', 'goes', 'going', 'went'],
    correctIndex: 1,
    explanation: {
      summary: 'Present Simple zamonida 3-shaxs birlik (he, she, it) uchun fe’lga -s yoki -es qo‘shiladi.',
      formulaOrRule: 'Subject (He/She/It) + V₁(-s/-es) + every day/morning',
      steps: [
        { title: '1. Zamon belgisi', content: '"every morning" (har kuni ertalab) doimiy takrorlanadigan harakatni — Present Simple zamonini bildiradi.' },
        { title: '2. Ega tahlili', content: 'Ega "She" (3-shaxs birlik), fe’l "go" -o bilan tugagani uchun -es qo‘shiladi: "goes".' },
        { title: '3. Tarjima', content: '"U har kuni ertalab maktabga boradi."' },
      ],
    },
  },
  {
    id: 'eng-2',
    semanticKey: 'eng-article-an-1',
    subjectId: 'ingliz-tili',
    topicId: 'eng-grammar',
    grades: [1, 2, 3, 4, 5, 6],
    difficulty: 'oson',
    prompt: 'Bo‘sh joyga mos artiklni qo‘ying: "My brother wants to be _____ engineer."',
    options: ['a', 'an', 'the', 'artikl qo‘yilmaydi'],
    correctIndex: 1,
    explanation: {
      summary: 'Unli tovush bilan boshlanuvchi birlikdagi sanaladigan otlar oldidan "an" noaniq artikli ishlatiladi.',
      formulaOrRule: 'a + undosh tovush | an + unli tovush (a, e, i, o, u)',
      steps: [
        { title: '1. Kasb nomi qoidasi', content: 'Ingliz tilida kasb-hunar nomlari oldidan odatda a/an noaniq artikli keladi.' },
        { title: '2. Talaffuz tahlili', content: '"engineer" so‘zi /e/ unli tovushi bilan boshlanadi, shuning uchun "an engineer" to‘g‘ri.' },
      ],
    },
  },
  {
    id: 'eng-3',
    semanticKey: 'eng-conditional-2-1',
    subjectId: 'ingliz-tili',
    topicId: 'eng-clauses',
    grades: [8, 9, 10, 11],
    difficulty: 'qiyin',
    prompt: 'Gapni to‘ldiring (Second Conditional): "If I _____ more free time, I would learn astronomy."',
    options: ['have', 'had', 'will have', 'would have'],
    correctIndex: 1,
    explanation: {
      summary: 'Ikkinchi tur shart ergash gapda (hozirgi yoki kelajakdagi noreal shart) if-qismida Past Simple (had), bosh gapda would + V₁ ishlatiladi.',
      formulaOrRule: 'If + Subject + V₂ (Past Simple), Subject + would + V₁',
      steps: [
        { title: '1. Bosh gap tahlili', content: '"I would learn" — bu Second Conditional tuzilishi.' },
        { title: '2. Shart qismi', content: 'If qismida "have" fe’lining o‘tgan zamon shakli "had" kelishi shart.' },
        { title: '3. Tarjima', content: '"Agar ko‘proq bo‘sh vaqtim bo‘lganida edi, astronomiyani o‘rganar edim."' },
      ],
    },
  },
  {
    id: 'eng-4',
    semanticKey: 'eng-passive-present-1',
    subjectId: 'ingliz-tili',
    topicId: 'eng-clauses',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Passive Voice (majhul nisbat) shaklini toping: "English _____ all over the world."',
    options: ['speaks', 'is spoken', 'spoke', 'is speaking'],
    correctIndex: 1,
    explanation: {
      summary: 'Ingliz tili o‘zi gapirmaydi, balki gapiriladi — shuning uchun Present Simple Passive: is/are + V₃ (spoken) ishlatiladi.',
      formulaOrRule: 'Subject + am/is/are + V₃ (Past Participle)',
      steps: [
        { title: '1. Nisbatni aniqlash', content: 'Ega "English" harakat bajaruvchisi emas, harakat obyektidir.' },
        { title: '2. Fe’l shakli', content: '"speak" noto‘g‘ri fe’lining 3-shakli — "spoken". Birlik uchun "is spoken".' },
      ],
    },
  },

  // ==================== RUS TILI ====================
  {
    id: 'rus-1',
    semanticKey: 'rus-rod-okno-1',
    subjectId: 'rus-tili',
    topicId: 'rus-fonetika',
    grades: [2, 3, 4, 5, 6],
    difficulty: 'oson',
    prompt: 'Rus tilidagi "окно" (deraza) oti qaysi rodga (jinsga) tegishli?',
    options: ['Мужской род', 'Женский род', 'Средний род', 'Общий род'],
    correctIndex: 2,
    explanation: {
      summary: 'Rus tilida -о yoki -е qo‘shimchalari bilan tugagan jonsiz otlar odatda "средний род" (o‘rta jins) ga kiradi.',
      formulaOrRule: 'Средний род: -о, -е (окно, море, солнце)',
      steps: [
        { title: '1. Oxirgi harf tahlili', content: '"Окно" so‘zi -о unlisi bilan tugagan.' },
        { title: '2. Tekshirish', content: 'Уnga "оно моё" (mening derazam) olmoshi mos keladi — средний род.' },
      ],
    },
  },
  {
    id: 'rus-2',
    semanticKey: 'rus-padej-predlojny-1',
    subjectId: 'rus-tili',
    topicId: 'rus-padej',
    grades: [5, 6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'To‘g‘ri shaklni tanlang: "Ученики сидят в _____." (класс)',
    options: ['класса', 'классу', 'классе', 'классом'],
    correctIndex: 2,
    explanation: {
      summary: 'Joy (qayerda? — где?) ma’nosida "в" predlogi bilan Предложный падеж ishlatiladi va so‘z oxiriga -е qo‘shiladi.',
      formulaOrRule: 'Где? (Предложный падеж): в + ot + -е (в классе, в школе)',
      steps: [
        { title: '1. Savol berish', content: 'Ученики сидят где? — Joyni bildirmoqda.' },
        { title: '2. Kelishik', content: 'Предложный падежда "класс" so‘zi "в классе" shakliga o‘tadi.' },
      ],
    },
  },

  // ==================== O'ZBEKISTON TARIXI ====================
  {
    id: 'ozt-1',
    semanticKey: 'ozt-temur-tugilgan-1',
    subjectId: 'ozbekiston-tarixi',
    topicId: 'ozt-temur',
    grades: [5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Buyuk sarkarda va davlat arbobi Amir Temur qachon va qayerda tavallud topgan?',
    options: ['1336-yil 9-aprel, Xo‘ja Ilg‘or qishlog‘i', '1340-yil 15-mart, Samarqand', '1328-yil 1-may, Buxoro', '1370-yil 9-aprel, Shahrisabz'],
    correctIndex: 0,
    explanation: {
      summary: 'Amir Temur 1336-yil 9-aprelda Kesh (Shahrisabz) yaqinidagi Xo‘ja Ilg‘or qishlog‘ida tug‘ilgan.',
      steps: [
        { title: '1. Sana va joy', content: '1336-yil 9-aprel, Kesh viloyatining Xo‘ja Ilg‘or qishlog‘i.' },
        { title: '2. Tarixiy ahamiyati', content: '1370-yilda Movarounnahrda markazlashgan qudratli davlatga asos solgan.' },
      ],
    },
  },
  {
    id: 'ozt-2',
    semanticKey: 'ozt-ulugbek-rasadxona-1',
    subjectId: 'ozbekiston-tarixi',
    topicId: 'ozt-temur',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Mirzo Ulug‘bekning 1018 ta yulduz koordinatalari jamlangan mashhur astronomik asari qanday nomlanadi?',
    options: ['Qonuni Mas’udiy', 'Ziji jadidi Ko‘ragoniy', 'Xamsa', 'Boburnoma'],
    correctIndex: 1,
    explanation: {
      summary: 'Mirzo Ulug‘bek Samarqand rasadxonasida olib borgan kuzatishlari natijasida "Ziji jadidi Ko‘ragoniy" asarini yaratgan.',
      steps: [
        { title: '1. Tarixiy kontekst', content: '1428–1429-yillarda Samarqandda Ko‘hak tepaligida ulkan rasadxona qurilgan.' },
        { title: '2. Ilmiy natija', content: '1018 ta yulduzning aniq jadvali va bir yil davomiyligi juda yuqori aniqlikda hisoblangan.' },
      ],
    },
  },
  {
    id: 'ozt-3',
    semanticKey: 'ozt-mustaqillik-1991-1',
    subjectId: 'ozbekiston-tarixi',
    topicId: 'ozt-mustaqil',
    grades: [5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'O‘zbekiston Respublikasining Davlat mustaqilligi qachon e’lon qilingan?',
    options: ['1991-yil 31-avgust', '1992-yil 8-dekabr', '1991-yil 18-noyabr', '1990-yil 20-iyun'],
    correctIndex: 0,
    explanation: {
      summary: '1991-yil 31-avgustda Oliy Kengashning navbatdan tashqari sessiyasida O‘zbekiston davlat mustaqilligi e’lon qilindi, 1-sentabr esa Mustaqillik kuni etib belgilandi.',
      steps: [
        { title: '1. Muhim sanalar', content: '1991-yil 31-avgust — Mustaqillik e’lon qilindi; 1991-yil 18-noyabr — Bayroq; 1992-yil 8-dekabr — Konstitutsiya qabul qilindi.' },
      ],
    },
  },

  // ==================== JAHON TARIXI ====================
  {
    id: 'jht-1',
    semanticKey: 'jht-misr-nil-1',
    subjectId: 'jahon-tarixi',
    topicId: 'jht-qadimgi',
    grades: [5, 6, 7, 8],
    difficulty: 'oson',
    prompt: 'Qadimgi Misr sivilizatsiyasi qaysi daryo bo‘yida vujudga kelgan?',
    options: ['Dajla', 'Frot', 'Nil', 'Hind'],
    correctIndex: 2,
    explanation: {
      summary: 'Qadimgi yunon tarixchisi Gerodot Misrni "Nil tuhfasi" deb atagan, chunki Nil toshqinlari unumdor tuproq keltirgan.',
      steps: [
        { title: '1. Geografik-tarixiy bog‘liqlik', content: 'Dajla va Frot — Mesopotamiya; Hind — Hindiston; Nil — Misr sivilizatsiyasi beshigi.' },
      ],
    },
  },
  {
    id: 'jht-2',
    semanticKey: 'jht-kolumb-1492-1',
    subjectId: 'jahon-tarixi',
    topicId: 'jht-orta',
    grades: [6, 7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Xristofor Kolumb boshchiligidagi ekspeditsiya qaysi yili Amerika qit’asi qirg‘oqlariga yetib borgan?',
    options: ['1453-yil', '1492-yil', '1519-yil', '1498-yil'],
    correctIndex: 1,
    explanation: {
      summary: '1492-yil 12-oktabrda Xristofor Kolumb Hindistonga g‘arbiy dengiz yo‘lini izlab, Yangi Dunyo (Amerika) orollariga yetib borgan.',
      steps: [
        { title: '1. Sabab', content: 'Yevropaliklarning Osiyoga arzon dengiz yo‘li izlash ehtiyoji.' },
        { title: '2. Ahamiyati', content: '1492-yil Buyuk geografik kashfiyotlar davrining burilish nuqtasi bo‘ldi.' },
      ],
    },
  },

  // ==================== GEOGRAFIYA ====================
  {
    id: 'geg-1',
    semanticKey: 'geg-materik-eng-katta-1',
    subjectId: 'geografiya',
    topicId: 'geg-materik',
    grades: [5, 6, 7, 8, 9],
    difficulty: 'oson',
    prompt: 'Yer yuzidagi maydoni jihatidan eng katta materik qaysi?',
    options: ['Afrika', 'Shimoliy Amerika', 'Yevrosiyo', 'Janubiy Amerika'],
    correctIndex: 2,
    explanation: {
      summary: 'Yevrosiyo quruqlikning uchdan bir qismidan ko‘prog‘ini (taxminan 54 mln km²) egallagan eng katta materikdir.',
      steps: [
        { title: '1. Materiklar o‘lchami', content: '1) Yevrosiyo (~54 mln km²), 2) Afrika (~30,3 mln km²), 3) Shimoliy Amerika (~24,2 mln km²).' },
      ],
    },
  },
  {
    id: 'geg-2',
    semanticKey: 'geg-ozbekiston-daryo-1',
    subjectId: 'geografiya',
    topicId: 'geg-ozb',
    grades: [7, 8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Markaziy Osiyodagi eng sersuv daryo qaysi?',
    options: ['Sirdaryo', 'Amudaryo', 'Zarafshon', 'Chirchiq'],
    correctIndex: 1,
    explanation: {
      summary: 'Amudaryo uzunligi bo‘yicha Sirdaryodan biroz qisqaroq bo‘lsa-da, suv hajmi (sersuvligi) jihatidan Markaziy Osiyoda birinchi o‘rinda turadi.',
      steps: [
        { title: '1. Taqqoslash', content: 'Sirdaryo — eng uzun daryo (~3019 km), Amudaryo — eng sersuv daryo (Pomir va Hindukush muzliklaridan to‘yinadi).' },
      ],
    },
  },

  // ==================== TARBIYA ====================
  {
    id: 'tar-1',
    semanticKey: 'tar-vaqt-boshqarish-1',
    subjectId: 'tarbiya',
    topicId: 'tar-maqsad',
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Kun tartibini to‘g‘ri rejalashtirish va vaqtdan unumli foydalanish o‘quvchida qaysi fazilatni shakllantiradi?',
    options: ['Beparvolikni', 'Intizom va mas’uliyatni', 'Shoshqaloqlikni', 'Dangasalikni'],
    correctIndex: 1,
    explanation: {
      summary: 'Vaqtni rejalashtirish (taym-menejment) o‘quvchida intizom, o‘z-o‘zini nazorat qilish va maqsadga erishish mas’uliyatini tarbiyalaydi.',
      steps: [
        { title: '1. Axloqiy tamoyil', content: 'Har bir ishni o‘z vaqtida bajarish stressni kamaytiradi va o‘qish samaradorligini oshiradi.' },
      ],
    },
  },
  {
    id: 'tar-2',
    semanticKey: 'tar-halollik-1',
    subjectId: 'tarbiya',
    topicId: 'tar-axloq',
    grades: [1, 2, 3, 4, 5, 6, 7, 8],
    difficulty: 'oson',
    prompt: 'Jamoa orasida ishonchni mustahkamlovchi eng muhim axloqiy fazilat qaysi?',
    options: ['Xudbinlik', 'Halollik va rostgo‘ylik', 'Maqtanchoqlik', 'Loqaydlik'],
    correctIndex: 1,
    explanation: {
      summary: 'Halollik va rostgo‘ylik do‘stlik, jamoa hamjihatligi va o‘zaro hurmatning asosidir.',
      steps: [
        { title: '1. Xulosa', content: 'Rostgo‘y inson atrofdagilar ishonchini qozonadi va mas’uliyatli fuqaro bo‘lib kamol topadi.' },
      ],
    },
  },

  // ==================== HUQUQ ASOSLARI ====================
  {
    id: 'huq-1',
    semanticKey: 'huq-konstitutsiya-qabul-1',
    subjectId: 'huquq-asoslari',
    topicId: 'huq-konst',
    grades: [8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'O‘zbekiston Respublikasi Konstitutsiyasiga ko‘ra, davlat hokimiyatining birdan-bir manbai kim?',
    options: ['Vazirlar Mahkamasi', 'Xalq', 'Sud tizimi', 'Siyosiy partiyalar'],
    correctIndex: 1,
    explanation: {
      summary: 'Konstitutsiyaning 7-moddasiga muvofiq, xalq davlat hokimiyatining birdan-bir manbaidir.',
      steps: [
        { title: '1. Konstitutsiyaviy norma', content: 'O‘zbekiston Respublikasida davlat hokimiyati xalq manfaatlarini ko‘zlab va Konstitutsiya asosida amalga oshiriladi.' },
      ],
    },
  },
  {
    id: 'huq-2',
    semanticKey: 'huq-mehnat-yosh-1',
    subjectId: 'huquq-asoslari',
    topicId: 'huq-fuqaro',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'O‘zbekiston Mehnat kodeksiga ko‘ra, fuqarolarni ishga qabul qilishning umumiy minimal yoshi necha yosh etib belgilangan?',
    options: ['14 yosh', '15 yosh', '16 yosh', '18 yosh'],
    correctIndex: 2,
    explanation: {
      summary: 'Umumiy qoidaga ko‘ra ishga qabul qilishga 16 yoshdan yo‘l qo‘yiladi (ota-ona roziligi bilan yengil mehnatga 15 yoshdan ruxsat berilishi mumkin).',
      steps: [
        { title: '1. Huquqiy asos', content: 'Mehnat kodeksida umumiy mehnat layoqati yoshi 16 yosh deb belgilangan.' },
      ],
    },
  },

  // ==================== IQTISODIY BILIM ASOSLARI ====================
  {
    id: 'iqt-1',
    semanticKey: 'iqt-talab-qonuni-1',
    subjectId: 'iqtisodiyot',
    topicId: 'iqt-bozor',
    grades: [8, 9, 10, 11],
    difficulty: 'oson',
    prompt: 'Boshqa sharoitlar o‘zgarmagan holda tovar narxi oshganda unga bo‘lgan talab hajmi qanday o‘zgaradi?',
    options: ['Ortadi', 'Kamayadi', 'O‘zgarmaydi', 'Cheksiz bo‘ladi'],
    correctIndex: 1,
    explanation: {
      summary: 'Talab qonuniga ko‘ra, tovar narxi va unga bo‘lgan talab miqdori o‘rtasida teskari bog‘liqlik mavjud.',
      formulaOrRule: 'P ↑  ⇒  Qd ↓  (narx oshsa, talab hajmi kamayadi)',
      steps: [
        { title: '1. Iqtisodiy qonun', content: 'Narx ko‘tarilganda xaridorlarning xarid qobiliyati cheklanadi yoki ular arzonroq o‘rinbosar tovarga o‘tadi.' },
      ],
    },
  },
  {
    id: 'iqt-2',
    semanticKey: 'iqt-inflyatsiya-1',
    subjectId: 'iqtisodiyot',
    topicId: 'iqt-moliya',
    grades: [8, 9, 10, 11],
    difficulty: 'orta',
    prompt: 'Iqtisodiyotda tovar va xizmatlar umumiy narx darajasining barqaror o‘sishi va pulning qadrsizlanishi nima deb ataladi?',
    options: ['Deflyatsiya', 'Inflyatsiya', 'Monopoliya', 'Eksport'],
    correctIndex: 1,
    explanation: {
      summary: 'Inflyatsiya — muomaladagi pul massasi tovarlar hajmidan oshib ketganda narxlarning umumiy ko‘tarilish jarayonidir.',
      steps: [
        { title: '1. Atamalar farqi', content: 'Inflyatsiya — narxlarning o‘sishi; Deflyatsiya — narxlarning pasayishi; Monopoliya — bozorda yakka hukmronlik.' },
      ],
    },
  },
];
