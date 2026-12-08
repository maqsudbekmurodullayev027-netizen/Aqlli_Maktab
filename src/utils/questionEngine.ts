import { PART1_QUESTIONS, generateDynamicStemQuestions } from '../data/questionsPart1';
import { PART2_QUESTIONS } from '../data/questionsPart2';
import { EXTRA_QUESTIONS } from '../data/questionsExtra';
import { EXPANDED_QUESTIONS } from '../data/questionsBankExpanded';
import { IQ_QUESTIONS, generateDynamicIQQuestions } from '../data/iqQuestions';
import { Difficulty, Question } from '../types/school';

export const STATIC_QUESTIONS: Question[] = [
  ...PART1_QUESTIONS,
  ...PART2_QUESTIONS,
  ...EXTRA_QUESTIONS,
  ...EXPANDED_QUESTIONS,
  ...IQ_QUESTIONS,
];

function shuffleQuestions(list: Question[]): Question[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export interface QuestionPoolResult {
  unusedQuestions: Question[];
  totalMatchingPool: number;
  seenInPoolCount: number;
}

/**
 * Strictly isolated, non-repeating question selector.
 * Never mixes subjects, never repeats inside a test, and excludes previously solved IDs & semantic keys.
 */
export function buildAvailableQuestionPool(params: {
  subjectId: string;
  topicId: string | 'all';
  grade: number;
  difficulty: Difficulty | 'all';
  seenIds: string[];
  seenSemanticKeys: string[];
  customQuestions?: Question[];
  seedOffset?: number;
}): QuestionPoolResult {
  const {
    subjectId,
    topicId,
    grade,
    difficulty,
    seenIds,
    seenSemanticKeys,
    customQuestions = [],
    seedOffset = Date.now() % 100000,
  } = params;

  const seenIdSet = new Set(seenIds);
  const seenSemSet = new Set(seenSemanticKeys);

  // Merge static + custom/admin/AI questions strictly for this subject
  const combinedStatic = [...STATIC_QUESTIONS, ...customQuestions].filter(
    (q) => q.subjectId === subjectId
  );

  // Generate dynamic parametric questions for STEM / IQ subjects
  const dynamicStem = generateDynamicStemQuestions(
    subjectId,
    topicId,
    grade,
    difficulty,
    seenSemSet,
    seedOffset
  );

  const dynamicIQ =
    subjectId === 'iq-mantiq'
      ? generateDynamicIQQuestions(topicId, difficulty, seenSemSet, seedOffset)
      : [];

  const allSubjectPool = [...combinedStatic, ...dynamicStem, ...dynamicIQ];

  // Filter strictly by grade, topic, and difficulty
  const matchingPool = allSubjectPool.filter((q) => {
    if (q.subjectId !== subjectId) return false;
    if (!q.grades.includes(grade)) return false;
    if (topicId !== 'all' && q.topicId !== topicId) return false;
    if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
    return true;
  });

  // Deduplicate within pool by semanticKey and id, and exclude already seen questions
  const uniqueUnused: Question[] = [];
  const usedIds = new Set<string>();
  const usedSemKeys = new Set<string>();
  let seenInPoolCount = 0;

  for (const q of matchingPool) {
    if (usedIds.has(q.id) || usedSemKeys.has(q.semanticKey)) {
      continue;
    }
    if (seenIdSet.has(q.id) || seenSemSet.has(q.semanticKey)) {
      seenInPoolCount += 1;
      continue;
    }
    usedIds.add(q.id);
    usedSemKeys.add(q.semanticKey);
    uniqueUnused.push(q);
  }

  return {
    unusedQuestions: shuffleQuestions(uniqueUnused),
    totalMatchingPool: matchingPool.length,
    seenInPoolCount,
  };
}

export function selectTestQuestions(
  pool: Question[],
  requestedCount: number
): Question[] {
  return shuffleQuestions(pool).slice(0, Math.min(requestedCount, pool.length));
}

function getDateSeed(dateKey: string): number {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) % 1000000;
  }
  return hash;
}

export function getDailySubjectQuestion(customQuestions: Question[] = []): Question {
  const today = new Date().toISOString().slice(0, 10);
  const schoolBank = [...STATIC_QUESTIONS, ...customQuestions].filter(
    (q) => q.subjectId !== 'iq-mantiq'
  );
  const idx = getDateSeed(today) % schoolBank.length;
  return schoolBank[idx];
}

export function getDailyIQQuestion(customQuestions: Question[] = []): Question {
  const today = new Date().toISOString().slice(0, 10);
  const iqBank = [...STATIC_QUESTIONS, ...customQuestions].filter(
    (q) => q.subjectId === 'iq-mantiq'
  );
  const idx = (getDateSeed(today) + 3) % iqBank.length;
  return iqBank[idx];
}
