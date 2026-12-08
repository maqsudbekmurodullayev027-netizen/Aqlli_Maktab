import { LanguageId, LanguageLevel } from '../types/school';

export interface LanguageMeta {
  id: LanguageId;
  name: string;
  nativeTitle: string;
  speechCode: string;
  accentHex: string;
  description: string;
}

export interface LanguageLesson {
  id: string;
  languageId: LanguageId;
  level: LanguageLevel;
  title: string;
  summary: string;
  rules: Array<{
    heading: string;
    detail: string;
    exampleTarget: string;
    exampleUzbek: string;
  }>;
  dialogue: Array<{
    speaker: string;
    target: string;
    uzbek: string;
  }>;
}

export interface LanguageVocabCard {
  id: string;
  languageId: LanguageId;
  level: LanguageLevel;
  category: string;
  word: string;
  transcription: string;
  translation: string;
  exampleTarget: string;
  exampleUzbek: string;
}

export interface LanguageExercise {
  id: string;
  languageId: LanguageId;
  level: LanguageLevel;
  prompt: string;
  hint: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const LANGUAGE_META: LanguageMeta[] = [
  {
    id: 'ingliz-tili',
    name: 'Ingliz tili',
    nativeTitle: 'English Language Studio',
    speechCode: 'en-US',
    accentHex: '#2563EB',
    description: 'Zamonlar, muloqot dialoglari, talaffuz va IELTS/CEFR A1–B2 asoslari.',
  },
  {
    id: 'rus-tili',
    name: 'Rus tili',
    nativeTitle: 'Студия русского языка',
    speechCode: 'ru-RU',
    accentHex: '#4F46E5',
    description: 'Kelishiklar (падежи), fe’l turlari, jonli nutq va kundalik so‘zlashuv.',
  },
  {
    id: 'ona-tili',
    name: 'Ona tili',
    nativeTitle: 'O‘zbek adabiy tili va imlo',
    speechCode: 'uz-UZ',
    accentHex: '#059669',
    description: 'Imlo qoidalari, so‘z turkumlari, sintaksis va ravon nutq madaniyati.',
  },
];

export const LANGUAGE_LESSONS: LanguageLesson[] = [
  // INGLIZ TILI
  {
    id: 'en-a1-tobe',
    languageId: 'ingliz-tili',
    level: 'A1',
    title: '1-dars: "To be" fe’li va o‘zini tanishtirish',
    summary: 'Ingliz tilida kimligimiz, kasbimiz va holatimizni aytish uchun "am / is / are" shakllaridan foydalanish.',
    rules: [
      {
        heading: 'Shaxs olmoshlari bilan moslashuv',
        detail: 'I -> am; He / She / It -> is; You / We / They -> are shakli ishlatiladi.',
        exampleTarget: 'I am a smart student at school.',
        exampleUzbek: 'Men maktabda aqlli o‘quvchiman.',
      },
      {
        heading: 'Inkor va savol shakli',
        detail: 'Inkor yasash uchun "not" qo‘shiladi; savolda esa "am / is / are" egadan oldinga o‘tadi.',
        exampleTarget: 'Are you ready for the English lesson?',
        exampleUzbek: 'Ingliz tili darsiga tayyormisiz?',
      },
    ],
    dialogue: [
      { speaker: 'Ali', target: 'Hello! My name is Ali. What is your name?', uzbek: 'Salom! Mening ismim Ali. Sizning ismingiz nima?' },
      { speaker: 'Sara', target: 'Hi Ali! I am Sara. I am in the 8th grade.', uzbek: 'Salom Ali! Men Saraman. Men 8-sinfda o‘qiyman.' },
    ],
  },
  {
    id: 'en-a2-past',
    languageId: 'ingliz-tili',
    level: 'A2',
    title: '2-dars: Past Simple (O‘tgan zamon) va muntazam fe’llar',
    summary: 'O‘tgan zamonda tugallangan harakatlarni -ed qo‘shimchasi va noto‘g‘ri fe’llar orqali ifodalash.',
    rules: [
      {
        heading: 'Darak va savol shakli',
        detail: 'Darak gapda V2 (play -> played, go -> went), savol va inkorda esa did + V1 ishlatiladi.',
        exampleTarget: 'We visited Samarkand last spring.',
        exampleUzbek: 'Biz o‘tgan bahorda Samarqandga bordik.',
      },
      {
        heading: 'Vaqt ko‘rsatkichlari',
        detail: 'Yesterday, last week, two days ago kabi so‘zlar Past Simple zamonini bildiradi.',
        exampleTarget: 'Did she finish her science project yesterday?',
        exampleUzbek: 'U kecha fan loyihasini tugatdimi?',
      },
    ],
    dialogue: [
      { speaker: 'Teacher', target: 'What did you read yesterday evening?', uzbek: 'Kecha kechqurun nima o‘qidingiz?' },
      { speaker: 'Student', target: 'I read an interesting story about space.', uzbek: 'Men koinot haqida qiziqarli hikoya o‘qidim.' },
    ],
  },
  {
    id: 'en-b1-conditionals',
    languageId: 'ingliz-tili',
    level: 'B1',
    title: '3-dars: First & Second Conditionals (Shart gaplar)',
    summary: 'Real kelajak shartlari (If + Present, will) va faraziy vaziyatlarni (If + Past, would) to‘g‘ri qo‘llash.',
    rules: [
      {
        heading: '1-tur shart gap (Real)',
        detail: 'Agar shart bajarilsa, kelajakda aniq sodir bo‘ladigan natijani bildiradi.',
        exampleTarget: 'If you practice daily, you will speak fluently.',
        exampleUzbek: 'Agar har kuni mashq qilsangiz, ravon gaplashasiz.',
      },
      {
        heading: '2-tur shart gap (Faraziy)',
        detail: 'Hozirgi yoki kelajakdagi xayoliy vaziyatlar uchun "would + V1" ishlatiladi.',
        exampleTarget: 'If I had more time, I would learn astronomy too.',
        exampleUzbek: 'Agar vaqtim ko‘proq bo‘lganida, astronomiyani ham o‘rganardim.',
      },
    ],
    dialogue: [
      { speaker: 'Aziz', target: 'If we win the Olympiad, our school will celebrate!', uzbek: 'Agar olimpiadada yutsak, maktabimiz nishonlaydi!' },
      { speaker: 'Madina', target: 'Yes, and if we study together, we will succeed.', uzbek: 'Ha, agar birga tayyorlansak, albatta muvaffaqiyat qozonamiz.' },
    ],
  },
  {
    id: 'en-b2-passive',
    languageId: 'ingliz-tili',
    level: 'B2',
    title: '4-dars: Academic Passive Voice va bog‘lovchilar',
    summary: 'Ilmiy va rasmiy matnlarda majhul nisbat (be + V3) hamda "Although / Despite" bog‘lovchilarini ishlatish.',
    rules: [
      {
        heading: 'Majhul nisbat tuzilishi',
        detail: 'Harakatni bajaruvchi emas, natijaning o‘zi muhim bo‘lganda "to be + V3" qo‘llanadi.',
        exampleTarget: 'New discoveries are published by scientists every year.',
        exampleUzbek: 'Har yili olimlar tomonidan yangi kashfiyotlar e’lon qilinadi.',
      },
      {
        heading: 'Although vs Despite',
        detail: '"Although" dan keyin to‘liq gap (ega+kesim), "Despite" dan keyin esa ot yoki gerundiy keladi.',
        exampleTarget: 'Despite the difficult exam, she achieved the highest score.',
        exampleUzbek: 'Qiyin imtihonga qaramay, u eng yuqori ballni qo‘lga kiritdi.',
      },
    ],
    dialogue: [
      { speaker: 'Mentor', target: 'Although the problem looked complex, it was solved quickly.', uzbek: 'Masala murakkab ko‘ringan bo‘lsa-da, tez yechildi.' },
      { speaker: 'Student', target: 'Indeed, modern methods were applied during the analysis.', uzbek: 'Haqiqatan ham, tahlilda zamonaviy usullar qo‘llanildi.' },
    ],
  },

  // RUS TILI
  {
    id: 'ru-a1-rod',
    languageId: 'rus-tili',
    level: 'A1',
    title: '1-dars: Otlarning jinsi (Род существительных)',
    summary: 'Rus tilida so‘zlarni oxirgi harfiga qarab erkak (мужской), ayol (женский) va o‘rta (средний) jinsga ajratish.',
    rules: [
      {
        heading: 'Uchta jins qoidasi',
        detail: 'Undosh bilan tugasa — мужской (он); -а/-я bilan tugasa — женский (она); -о/-е bilan tugasa — средний (оно).',
        exampleTarget: 'Учебник новый, книга интересная, окно большое.',
        exampleUzbek: 'Darslik yangi, kitob qiziqarli, deraza katta.',
      },
      {
        heading: 'Egalik olmoshlari (мой / моя / моё)',
        detail: 'Jinsga qarab "мой" (m), "моя" (j), "моё" (s) olmoshlari moslashtiriladi.',
        exampleTarget: 'Это мой класс и моя любимая школа.',
        exampleUzbek: 'Bu mening sinfim va mening sevimli maktabim.',
      },
    ],
    dialogue: [
      { speaker: 'Тимур', target: 'Привет! Это твоя новая тетрадь?', uzbek: 'Salom! Bu sening yangi daftaringmi?' },
      { speaker: 'Нигора', target: 'Да, это моя тетрадь и мой синий карандаш.', uzbek: 'Ha, bu mening daftarim va ko‘k qalamim.' },
    ],
  },
  {
    id: 'ru-a2-glagol',
    languageId: 'rus-tili',
    level: 'A2',
    title: '2-dars: Fe’llarning tuslanishi (I va II спряжение)',
    summary: 'Hozirgi zamonda fe’llarni shaxs va sonda to‘g‘ri o‘zgartirish (читать, говорить, писать).',
    rules: [
      {
        heading: 'I tuslanish (-е-/-у-/-ют)',
        detail: 'Ko‘pchilik -ать, -ять bilan tugaydigan fe’llar: я читаю, ты читаешь, они читают.',
        exampleTarget: 'Мы каждый день изучаем новые слова.',
        exampleUzbek: 'Biz har kuni yangi so‘zlarni o‘rganamiz.',
      },
      {
        heading: 'II tuslanish (-и-/-а-/-ят)',
        detail: 'Ko‘pchilik -ить bilan tugaydigan fe’llar: я говорю, ты говоришь, они говорят.',
        exampleTarget: 'Ученики свободно говорят на русском языке.',
        exampleUzbek: 'O‘quvchilar rus tilida bemalol gaplashadilar.',
      },
    ],
    dialogue: [
      { speaker: 'Учитель', target: 'Что ты сейчас делаешь, Сардор?', uzbek: 'Hozir nima qilyapsan, Sardor?' },
      { speaker: 'Сардор', target: 'Я готовлю проект и повторяю правила.', uzbek: 'Men loyiha tayyorlayapman va qoidalarni takrorlayapman.' },
    ],
  },
  {
    id: 'ru-b1-padeji',
    languageId: 'rus-tili',
    level: 'B1',
    title: '3-dars: Asosiy kelishiklar — Предложный va Винительный',
    summary: 'Qayerda (Где? — в школе, на уроке) va Qayerga / Nimani (Куда? Что? — в школу, книгу) savollarini ajratish.',
    rules: [
      {
        heading: 'Предложный падеж (O‘rin-payt)',
        detail: '"Где?" savoliga javob berib, odatda -е qo‘shimchasini oladi: в библиотеке, в городе.',
        exampleTarget: 'Вчера мы занимались в школьной библиотеке.',
        exampleUzbek: 'Kecha biz maktab kutubxonasida shug‘ullandik.',
      },
      {
        heading: 'Винительный падеж (Tushum/Yo‘nalish)',
        detail: 'Harakat yo‘nalishi (в школу) yoki jonli/jonsiz ob’ekt (-а -> -у: читаю книгу) ni bildiradi.',
        exampleTarget: 'Утром я иду в школу и беру учебник.',
        exampleUzbek: 'Ertalab men maktabga boraman va darslikni olaman.',
      },
    ],
    dialogue: [
      { speaker: 'Азиза', target: 'Куда ты идёшь после уроков?', uzbek: 'Darslardan keyin qayerga borasan?' },
      { speaker: 'Дилшод', target: 'Я иду на олимпиаду по физике в университет.', uzbek: 'Men universitetdagi fizika olimpiadasiga boraman.' },
    ],
  },
  {
    id: 'ru-b2-vid',
    languageId: 'rus-tili',
    level: 'B2',
    title: '4-dars: Fe’l turlari (Несовершенный va Совершенный вид)',
    summary: 'Jarayon/takroriylik (читать — решать) va tugallangan aniq natijani (прочитать — решить) farqlash.',
    rules: [
      {
        heading: 'Tugallanmagan tur (НСВ)',
        detail: 'Davomiylik, odatiy takrorlanuvchi harakat va jarayonni ko‘rsatadi: долго решал задачу.',
        exampleTarget: 'Он весь вечер решал сложную задачу.',
        exampleUzbek: 'U butun kechqurun murakkab masalani yechib o‘tirdi.',
      },
      {
        heading: 'Tugallangan tur (СВ)',
        detail: 'Aniq natija va bir martalik muvaffaqiyatni bildiradi: наконец решил задачу.',
        exampleTarget: 'Благодаря упорству он блестяще решил эту задачу.',
        exampleUzbek: 'Tirishqoqligi tufayli u bu masalani a’lo darajada yechdi.',
      },
    ],
    dialogue: [
      { speaker: 'Наставник', target: 'Ты уже написал эссе или всё ещё пишешь?', uzbek: 'Inshoni yozib bo‘ldingmi yoki hali ham yozyapsanmi?' },
      { speaker: 'Ученица', target: 'Я уже написала и проверила все аргументы.', uzbek: 'Men allaqachon yozib bo‘ldim va barcha dalillarni tekshirdim.' },
    ],
  },

  // ONA TILI
  {
    id: 'uz-a1-imlo',
    languageId: 'ona-tili',
    level: 'A1',
    title: '1-dars: Unli va undoshlar, tutuq belgisi va to‘g‘ri imlo',
    summary: 'Lotin yozuviga asoslangan o‘zbek alifbosida o‘, g‘, sh, ch va tutuq belgisi (’)ning to‘g‘ri qo‘llanishi.',
    rules: [
      {
        heading: 'O‘ va G‘ harflarining yozilishi',
        detail: 'O‘zbek tilida o‘ va g‘ harflari teskari apostrof (`‘`, Unicode 2018) bilan yoziladi: o‘qituvchi, g‘alaba.',
        exampleTarget: 'O‘qituvchimiz g‘olib o‘quvchilarni tabrikladi.',
        exampleUzbek: 'O‘qituvchimiz g‘olib o‘quvchilarni tabrikladi.',
      },
      {
        heading: 'Tutuq belgisi (’) vazifasi',
        detail: 'Unlidan keyin kelsa cho‘zadi (ma’no, ta’lim); undoshdan keyin kelsa bo‘g‘in ajratadi (sur’at, mas’ul).',
        exampleTarget: 'Ta’lim sifatini oshirish har birimizning mas’uliyatimizdir.',
        exampleUzbek: 'Ta’lim sifatini oshirish har birimizning mas’uliyatimizdir.',
      },
    ],
    dialogue: [
      { speaker: 'Ustoz', target: '“Mas’uliyat” va “surat” so‘zlarining farqi nimada?', uzbek: '“Mas’uliyat” va “surat” so‘zlarining farqi nimada?' },
      { speaker: 'O‘quvchi', target: '“Sur’at” tezlikni, “surat” esa rasm ma’nosini bildiradi.', uzbek: '“Sur’at” tezlikni, “surat” esa rasm ma’nosini bildiradi.' },
    ],
  },
  {
    id: 'uz-a2-turkum',
    languageId: 'ona-tili',
    level: 'A2',
    title: '2-dars: Mustaqil va yordamchi so‘z turkumlari',
    summary: 'Ot, sifat, son, olmosh, fe’l va ravishning gapdagi vazifalari hamda ko‘makchi va bog‘lovchilar.',
    rules: [
      {
        heading: 'Sifat va ravishni farqlash',
        detail: 'Sifat otga bog‘lanib belgi bildiradi (aqlli bola); ravish esa fe’lga bog‘lanib harakat belgisini bildiradi (tez yugurdi).',
        exampleTarget: 'Ziyrak o‘quvchi masalani nihoyatda tez yechdi.',
        exampleUzbek: 'Ziyrak o‘quvchi masalani nihoyatda tez yechdi.',
      },
      {
        heading: 'Ko‘makchilar imlosi',
        detail: 'Bilan, uchun, kabi, orqali, sari ko‘makchilari so‘zlardan ajratib yoziladi.',
        exampleTarget: 'Bilim bilan yuksak marralarga erishish mumkin.',
        exampleUzbek: 'Bilim bilan yuksak marralarga erishish mumkin.',
      },
    ],
    dialogue: [
      { speaker: 'Malika', target: 'Bu gapda “chiroyli” so‘zi qaysi turkumga kiradi?', uzbek: 'Bu gapda “chiroyli” so‘zi qaysi turkumga kiradi?' },
      { speaker: 'Javohir', target: 'Agar “chiroyli gul” desa — sifat, “chiroyli yozdi” desa — ravish vazifasida keladi.', uzbek: 'Agar “chiroyli gul” desa — sifat, “chiroyli yozdi” desa — ravish vazifasida keladi.' },
    ],
  },
  {
    id: 'uz-b1-sintaksis',
    languageId: 'ona-tili',
    level: 'B1',
    title: '3-dars: Gap bo‘laklari va ergashgan qo‘shma gaplar',
    summary: 'Ega, kesim, to‘ldiruvchi, aniqlovchi va hol bo‘laklarini tahlil qilish hamda tinish belgilarini to‘g‘ri qo‘yish.',
    rules: [
      {
        heading: 'Ergashgan qo‘shma gap',
        detail: 'Bosh gap va unga tobe bo‘lgan ergash gap "-sa", "chunki", "shuning uchun" bog‘lovchilari bilan birikadi.',
        exampleTarget: 'Kim ko‘p mutolaa qilsa, uning dunyoqarashi kengayadi.',
        exampleUzbek: 'Kim ko‘p mutolaa qilsa, uning dunyoqarashi kengayadi.',
      },
      {
        heading: 'Tire (—) qo‘yilishi',
        detail: 'Kesim ot bilan ifodalanganda ega bilan kesim orasiga tire qo‘yiladi.',
        exampleTarget: 'Ilm — insoniyatning eng buyuk boyligi.',
        exampleUzbek: 'Ilm — insoniyatning eng buyuk boyligi.',
      },
    ],
    dialogue: [
      { speaker: 'O‘qituvchi', target: 'Nega “Kitob — bilim manbai” gapida tire qo‘yildi?', uzbek: 'Nega “Kitob — bilim manbai” gapida tire qo‘yildi?' },
      { speaker: 'O‘quvchi', target: 'Chunki kesim bog‘lamasiz ot bilan ifodalangan.', uzbek: 'Chunki kesim bog‘lamasiz ot bilan ifodalangan.' },
    ],
  },
  {
    id: 'uz-b2-uslub',
    languageId: 'ona-tili',
    level: 'B2',
    title: '4-dars: Nutq uslublari, iboralar va ma’nodosh so‘zlar',
    summary: 'Ilmiy, rasmiy, publitsistik va badiiy uslub xususiyatlari, frazeologik iboralar bilan fikrni boyitish.',
    rules: [
      {
        heading: 'Frazeologik iboralar (Frazemalar)',
        detail: 'Ko‘chma ma’noda yaxlit bir tushunchani beradigan turg‘un birikmalar nutqni ta’sirchan qiladi.',
        exampleTarget: 'Yeng shimarib ishga kirishgan jamoa tezda natija ko‘rsatdi.',
        exampleUzbek: 'Yeng shimarib ishga kirishgan jamoa tezda natija ko‘rsatdi.',
      },
      {
        heading: 'Ilmiy va badiiy uslub farqi',
        detail: 'Ilmiy uslubda atamalar va aniqlik ustun bo‘lsa, badiiy uslubda obrazlilik va badiiy tasvir vositalari yetakchilik qiladi.',
        exampleTarget: 'Tadqiqot natijalari ilmiy uslubda aniq dalillar bilan bayon etildi.',
        exampleUzbek: 'Tadqiqot natijalari ilmiy uslubda aniq dalillar bilan bayon etildi.',
      },
    ],
    dialogue: [
      { speaker: 'Dilnoza', target: '“Kapalagi uchib ketdi” iborasi qanday ma’noni anglatadi?', uzbek: '“Kapalagi uchib ketdi” iborasi qanday ma’noni anglatadi?' },
      { speaker: 'Bekzod', target: 'Bu ibora to‘satdan qattiq qo‘rqib ketish yoki cho‘chish holatini bildiradi.', uzbek: 'Bu ibora to‘satdan qattiq qo‘rqib ketish yoki cho‘chish holatini bildiradi.' },
    ],
  },
];

export const LANGUAGE_VOCAB_DECKS: LanguageVocabCard[] = [
  // INGLIZ TILI
  { id: 'v-en-1', languageId: 'ingliz-tili', level: 'A1', category: 'Maktab', word: 'Knowledge', transcription: '/ˈnɒl.ɪdʒ/', translation: 'Bilim', exampleTarget: 'Knowledge opens every door.', exampleUzbek: 'Bilim barcha eshiklarni ochadi.' },
  { id: 'v-en-2', languageId: 'ingliz-tili', level: 'A1', category: 'Kundalik', word: 'Achieve', transcription: '/əˈtʃiːv/', translation: 'Erishmoq', exampleTarget: 'You can achieve great goals.', exampleUzbek: 'Siz buyuk maqsadlarga erisha olasiz.' },
  { id: 'v-en-3', languageId: 'ingliz-tili', level: 'A1', category: 'O‘qish', word: 'Curiosity', transcription: '/ˌkjʊə.riˈɒs.ə.ti/', translation: 'Qiziquvchanlik', exampleTarget: 'Curiosity helps us discover science.', exampleUzbek: 'Qiziquvchanlik bizga ilmni kashf etishga yordam beradi.' },
  { id: 'v-en-4', languageId: 'ingliz-tili', level: 'A2', category: 'Texnologiya', word: 'Solution', transcription: '/səˈluː.ʃən/', translation: 'Yechim', exampleTarget: 'We found a clever solution.', exampleUzbek: 'Biz aqlli yechim topdik.' },
  { id: 'v-en-5', languageId: 'ingliz-tili', level: 'A2', category: 'Harakat', word: 'Improve', transcription: '/ɪmˈpruːv/', translation: 'Yaxshilamoq', exampleTarget: 'Reading daily improves vocabulary.', exampleUzbek: 'Har kuni o‘qish so‘z boyligini oshiradi.' },
  { id: 'v-en-6', languageId: 'ingliz-tili', level: 'B1', category: 'Akademik', word: 'Persuasive', transcription: '/pəˈsweɪ.sɪv/', translation: 'Ishontiruvchi', exampleTarget: 'Her argument was very persuasive.', exampleUzbek: 'Uning dalili juda ishontiruvchi edi.' },
  { id: 'v-en-7', languageId: 'ingliz-tili', level: 'B1', category: 'Akademik', word: 'Consistent', transcription: '/kənˈsɪs.tənt/', translation: 'Izchil, muntazam', exampleTarget: 'Consistent effort brings mastery.', exampleUzbek: 'Muntazam harakat mahorat keltiradi.' },
  { id: 'v-en-8', languageId: 'ingliz-tili', level: 'B2', category: 'Ilm-fan', word: 'Breakthrough', transcription: '/ˈbreɪk.θruː/', translation: 'Buyuk kashfiyot / yutuq', exampleTarget: 'Solar energy is a major breakthrough.', exampleUzbek: 'Quyosh energiyasi muhim ilmiy yutuqdir.' },

  // RUS TILI
  { id: 'v-ru-1', languageId: 'rus-tili', level: 'A1', category: 'Maktab', word: 'Знание', transcription: '[зна́нийэ]', translation: 'Bilim', exampleTarget: 'Знание — ключ к будущему.', exampleUzbek: 'Bilim — kelajak kaliti.' },
  { id: 'v-ru-2', languageId: 'rus-tili', level: 'A1', category: 'Kundalik', word: 'Внимательно', transcription: '[внима́тэл’на]', translation: 'Diqqat bilan', exampleTarget: 'Слушайте учителя внимательно.', exampleUzbek: 'O‘qituvchini diqqat bilan tinglang.' },
  { id: 'v-ru-3', languageId: 'rus-tili', level: 'A2', category: 'O‘qish', word: 'Достижение', transcription: '[дастижэ́нийэ]', translation: 'Yutuq, muvaffaqiyat', exampleTarget: 'Это важное достижение класса.', exampleUzbek: 'Bu sinfning muhim yutug‘idir.' },
  { id: 'v-ru-4', languageId: 'rus-tili', level: 'A2', category: 'Muloqot', word: 'Объяснять', transcription: '[абйисня́т’]', translation: 'Tushuntirmoq', exampleTarget: 'Он умеет понятно объяснять темы.', exampleUzbek: 'U mavzularni tushunarli qilib tushuntira oladi.' },
  { id: 'v-ru-5', languageId: 'rus-tili', level: 'B1', category: 'Akademik', word: 'Уверенность', transcription: '[увэ́риннаст’]', translation: 'Ishonch, qat’iyat', exampleTarget: 'Практика даёт уверенность в речи.', exampleUzbek: 'Amaliyot nutqda ishonch beradi.' },
  { id: 'v-ru-6', languageId: 'rus-tili', level: 'B2', category: 'Ilm-fan', word: 'Исследование', transcription: '[исслэ́даванийэ]', translation: 'Tadqiqot', exampleTarget: 'Наше исследование заняло две недели.', exampleUzbek: 'Tadqiqotimiz ikki hafta davom etdi.' },

  // ONA TILI
  { id: 'v-uz-1', languageId: 'ona-tili', level: 'A1', category: 'Imlo', word: 'Mas’uliyat', transcription: '[mas-u-li-yat]', translation: 'Javobgarlik, burch hissi', exampleTarget: 'Har bir o‘quvchi o‘z vazifasiga mas’uliyat bilan yondashadi.', exampleUzbek: 'Tutuq belgisi s va u ni ajratib talaffuz qilishni ko‘rsatadi.' },
  { id: 'v-uz-2', languageId: 'ona-tili', level: 'A1', category: 'Imlo', word: 'Ta’sirchan', transcription: '[ta:-sir-chan]', translation: 'Ta’sir qiladigan, jonli', exampleTarget: 'Notiqning so‘zlari juda ta’sirchan chiqdi.', exampleUzbek: 'Unlidan keyingi tutuq belgisi a tovushini cho‘zadi.' },
  { id: 'v-uz-3', languageId: 'ona-tili', level: 'A2', category: 'Leksika', word: 'Sinonim (Ma’nodosh)', transcription: '[si-no-nim]', translation: 'Shakli har xil, ma’nosi yaqin so‘zlar', exampleTarget: 'Chiroyli, go‘zal, ko‘rkam — ma’nodosh so‘zlardir.', exampleUzbek: 'Nutqni takrorlardan tozalash uchun ishlatiladi.' },
  { id: 'v-uz-4', languageId: 'ona-tili', level: 'B1', category: 'Grammatika', word: 'Metonimiyа', transcription: '[me-to-ni-mi-ya]', translation: 'Nomi ko‘chirish usuli', exampleTarget: '“Butun zal qarsak chaldi” deganda zalda o‘tirgan odamlar nazarda tutiladi.', exampleUzbek: 'Aloqadorlik asosida ma’no ko‘chishi.' },
  { id: 'v-uz-5', languageId: 'ona-tili', level: 'B2', category: 'Uslubiyat', word: 'Frazema (Ibora)', transcription: '[fra-ze-ma]', translation: 'Ko‘chma ma’noli turg‘un birikma', exampleTarget: '“Ko‘ngli tog‘dek ko‘tarildi” iborasi juda xursand bo‘ldi demakdir.', exampleUzbek: 'Badiiy va so‘zlashuv nutqiga ko‘rk beradi.' },
];

export const LANGUAGE_EXERCISES: LanguageExercise[] = [
  // INGLIZ TILI
  {
    id: 'ex-en-1',
    languageId: 'ingliz-tili',
    level: 'A1',
    prompt: 'Bo‘sh joyni to‘ldiring: "My friends ___ very interested in robotics."',
    hint: 'Ega ko‘plikda ("My friends" = They)',
    options: ['is', 'am', 'are', 'be'],
    correctIndex: 2,
    explanation: '"My friends" ko‘plik shakli bo‘lgani uchun "are" bog‘lovchi fe’li ishlatiladi.',
  },
  {
    id: 'ex-en-2',
    languageId: 'ingliz-tili',
    level: 'A2',
    prompt: 'To‘g‘ri o‘tgan zamon shaklini tanlang: "Did you ___ the museum in Tashkent?"',
    hint: '"Did" yordamchi fe’lidan keyin asosiy fe’l V1 shaklida keladi.',
    options: ['visited', 'visit', 'visiting', 'visits'],
    correctIndex: 1,
    explanation: 'Past Simple savol gapida "Did" ishlatilganda fe’l boshlang‘ich (V1) shaklda qoladi.',
  },
  {
    id: 'ex-en-3',
    languageId: 'ingliz-tili',
    level: 'B1',
    prompt: 'Gapni to‘ldiring: "If she solves this puzzle, she ___ extra bonus points."',
    hint: '1-tur shart gap (If + Present Simple, will + V1)',
    options: ['would earn', 'earned', 'will earn', 'earning'],
    correctIndex: 2,
    explanation: 'Real kelajak shart gapida asosiy qismda "will + fe’l" qo‘llanadi.',
  },
  {
    id: 'ex-en-4',
    languageId: 'ingliz-tili',
    level: 'B2',
    prompt: 'Mos bog‘lovchini tanlang: "___ the heavy rain, the outdoor science fair continued."',
    hint: 'Bog‘lovchidan keyin gap emas, otli birikma ("the heavy rain") kelmoqda.',
    options: ['Although', 'Despite', 'Even though', 'Whereas'],
    correctIndex: 1,
    explanation: '"Despite" dan keyin ot yoki otli birikma keladi; "Although" esa to‘liq gap talab qiladi.',
  },

  // RUS TILI
  {
    id: 'ex-ru-1',
    languageId: 'rus-tili',
    level: 'A1',
    prompt: 'To‘g‘ri olmoshni tanlang: "Это ___ любимая книга по истории."',
    hint: '"Книга" so‘zi "-а" bilan tugagan (женский род).',
    options: ['мой', 'моё', 'моя', 'мои'],
    correctIndex: 2,
    explanation: '"Книга" ayol jinsida bo‘lgani uchun "моя" olmoshi bilan moslashadi.',
  },
  {
    id: 'ex-ru-2',
    languageId: 'rus-tili',
    level: 'A2',
    prompt: 'Fe’lni to‘g‘ri tuslang: "Наши ученики хорошо ___ по-русски."',
    hint: '3-shaxs ko‘plik (они), "говорить" II tuslanish fe’li.',
    options: ['говорит', 'говорят', 'говорим', 'говорю'],
    correctIndex: 1,
    explanation: '"Ученики" (они) bilan II tuslanishdagi "говорить" fe’li "говорят" shaklini oladi.',
  },
  {
    id: 'ex-ru-3',
    languageId: 'rus-tili',
    level: 'B1',
    prompt: 'Kelishik shaklini toping: "Сейчас ребята занимаются в новой ___." (лаборатория)',
    hint: 'Где? (Предложный падеж, -ия -> -ии)',
    options: ['лаборатория', 'лабораторию', 'лаборатории', 'лабораторией'],
    correctIndex: 2,
    explanation: '"-ия" bilan tugagan otlar Предложный падеж da "-ии" qo‘shimchasini oladi.',
  },
  {
    id: 'ex-ru-4',
    languageId: 'rus-tili',
    level: 'B2',
    prompt: 'Natijani bildiruvchi tugallangan fe’lni tanlang: "Он наконец ___ трудную теорему."',
    hint: 'Harakat yakunlangan va natijaga erishilgan (Совершенный вид).',
    options: ['доказывал', 'доказал', 'будет доказывать', 'доказывает'],
    correctIndex: 1,
    explanation: '"Доказал" tugallangan turdagi fe’l bo‘lib, yakuniy natijani anglatadi.',
  },

  // ONA TILI
  {
    id: 'ex-uz-1',
    languageId: 'ona-tili',
    level: 'A1',
    prompt: 'Qaysi qatordagi barcha so‘zlar imlo jihatidan to‘g‘ri yozilgan?',
    hint: 'Tutuq belgisi va o‘/g‘ harflari qo‘llanishini tekshiring.',
    options: [
      'masuliyat, talim, g‘alaba',
      'mas’uliyat, ta’lim, g‘alaba',
      'mas’uliyat, ta’lim, galaba',
      'ma’suliyat, ta’lim, g‘alaba',
    ],
    correctIndex: 1,
    explanation: '"Mas’uliyat", "ta’lim" so‘zlarida tutuq belgisi to‘g‘ri o‘rinda, "g‘alaba" da esa g‘ harfi qo‘llangan.',
  },
  {
    id: 'ex-uz-2',
    languageId: 'ona-tili',
    level: 'A2',
    prompt: '“Zukko o‘quvchi masalani osonlikcha yechdi” gapida “osonlikcha” qaysi so‘z turkumiga kiradi?',
    hint: 'Qanday tarzda yechdi? Harakatning bajarilish tarzini bildirmoqda.',
    options: ['Sifat', 'Ravish', 'Ot', 'Olmosh'],
    correctIndex: 1,
    explanation: 'Fe’lga (yechdi) bog‘lanib, harakatning bajarilish tarzini bildirgan so‘z ravishdir.',
  },
  {
    id: 'ex-uz-3',
    languageId: 'ona-tili',
    level: 'B1',
    prompt: 'Qaysi gapda tire (—) tinish belgisi to‘g‘ri qo‘yilgan?',
    hint: 'Ot kesim bog‘lamasiz kelganda ega bilan kesim orasiga tire qo‘yiladi.',
    options: [
      'Men — maktabga erta bordim.',
      'Bilim — barcha muvaffaqiyatlarning kaliti.',
      'Bugun — havo juda iliq va quyoshli.',
      'Kitobni — stol ustiga qo‘ydim.',
    ],
    correctIndex: 1,
    explanation: '"Bilim" (ega) va "kaliti" (ot kesim) orasida bog‘lama bo‘lmagani uchun tire qo‘yiladi.',
  },
  {
    id: 'ex-uz-4',
    languageId: 'ona-tili',
    level: 'B2',
    prompt: '“Og‘zi qulog‘iga yetdi” iborasining to‘g‘ri ma’nosi qaysi?',
    hint: 'Frazeologik iboraning ko‘chma ma’nosini aniqlang.',
    options: [
      'Qattiq hayron bo‘ldi',
      'Behad xursand bo‘ldi',
      'Gapirishga qiynaldi',
      'Juda charchab qoldi',
    ],
    correctIndex: 1,
    explanation: '“Og‘zi qulog‘iga yetdi” iborasi nihoyatda sevinish, behad xursand bo‘lish ma’nosini bildiradi.',
  },
];
