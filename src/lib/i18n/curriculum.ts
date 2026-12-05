import type { Exercise, ExerciseOption, VocabularyWord } from "@/lib/types";
import { LANGUAGES, languageNameIn, type LangCode } from "./languages";
import { formatText, getUI } from "./translations";
import { CATEGORIES, LESSON_BLUEPRINTS, type CategoryBlueprint, type LessonBlueprint, type PhraseConcept } from "./curriculum-data";

export interface LocalizedLesson {
  id: string;
  categoryId: string;
  position: number;
  estimatedMinutes: number;
  title: string;
  description: string;
  grammarNote: string;
  vocabulary: VocabularyWord[];
  exercises: Exercise[];
}

export interface LocalizedCategory {
  id: string;
  position: number;
  levelCode: "A1" | "A2";
  title: string;
  description: string;
  lessons: LocalizedLesson[];
}

export interface LocalizedCourse {
  nativeLang: LangCode;
  targetLang: LangCode;
  pairKey: string;
  title: string;
  subtitle: string;
  nativeLocale: string;
  targetLocale: string;
  categories: LocalizedCategory[];
  flatLessons: LocalizedLesson[];
}

export function pairKeyOf(nativeLang: LangCode, targetLang: LangCode): string {
  return `${nativeLang}->${targetLang}`;
}

/** Returns a readable phonetic hint in the learner's native script when helpful. */
export function getPronunciationHint(phrase: PhraseConcept, nativeLang: LangCode, targetLang: LangCode): string | null {
  const p = phrase.phonetic;
  if (!p) return null;
  if (targetLang === "en") {
    if (nativeLang === "te") return p.enInTe ?? null;
    if (nativeLang === "hi") return p.enInHi ?? null;
    if (nativeLang === "ta") return p.enInTa ?? null;
  }
  if (targetLang === "te" && nativeLang !== "te") return p.teRoman ?? null;
  if (targetLang === "hi" && nativeLang !== "hi") return p.hiRoman ?? null;
  if (targetLang === "ta" && nativeLang !== "ta") return p.taRoman ?? null;
  return null;
}

function stableIndex(seed: string, mod: number): number {
  let sum = 0;
  for (let i = 0; i < seed.length; i++) sum = (sum * 31 + seed.charCodeAt(i)) >>> 0;
  return sum % mod;
}

function buildChoiceOptions(exId: string, correctText: string, wrongTexts: string[]): ExerciseOption[] {
  const uniqueWrong = wrongTexts.filter((w) => w !== correctText).slice(0, 3);
  const all = uniqueWrong.map((text) => ({ text, is_correct: false }));
  const insertAt = stableIndex(exId, all.length + 1);
  all.splice(insertAt, 0, { text: correctText, is_correct: true });
  return all.map((opt, idx) => ({
    id: `${exId}-opt-${idx}`,
    exercise_id: exId,
    text: opt.text,
    match_text: null,
    is_correct: opt.is_correct,
    position: idx,
  }));
}

function tokenizeSentence(sentence: string): string[] {
  return sentence
    .replace(/[.,!?¿¡।]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function buildLessonExercises(
  bp: LessonBlueprint,
  nativeLang: LangCode,
  targetLang: LangCode,
): Exercise[] {
  const ui = getUI(nativeLang);
  const targetName = languageNameIn(targetLang, nativeLang);
  const phrases = bp.phrases;
  const exercises: Exercise[] = [];

  // 1. Multiple Choice: Native phrase -> Choose Target phrase
  const p0 = phrases[0];
  const ex1Id = `${bp.id}-ex1`;
  const p0Pron = getPronunciationHint(p0, nativeLang, targetLang);
  exercises.push({
    id: ex1Id,
    lesson_id: bp.id,
    type: "multiple_choice",
    skill: "vocabulary",
    prompt: formatText(ui.mcPromptTemplate, { phrase: p0.text[nativeLang], target: targetName }),
    instructions: formatText(ui.mcInstruction, { target: targetName }),
    explanation: p0Pron
      ? `“${p0.text[targetLang]}” (${p0Pron}) = “${p0.text[nativeLang]}”.`
      : `“${p0.text[targetLang]}” = “${p0.text[nativeLang]}”.`,
    audio_url: null,
    content: {},
    position: 0,
    exercise_options: buildChoiceOptions(
      ex1Id,
      p0.text[targetLang],
      phrases.slice(1).map((x) => x.text[targetLang]),
    ),
  });

  // 2. Listening: Hear Target phrase -> Choose Native meaning
  const p1 = phrases[1];
  const ex2Id = `${bp.id}-ex2`;
  const p1Pron = getPronunciationHint(p1, nativeLang, targetLang);
  exercises.push({
    id: ex2Id,
    lesson_id: bp.id,
    type: "listening",
    skill: "listening",
    prompt: ui.listeningPrompt,
    instructions: formatText(ui.listeningInstruction, { target: targetName }),
    explanation: p1Pron
      ? `“${p1.text[targetLang]}” (${p1Pron}) = “${p1.text[nativeLang]}”.`
      : `“${p1.text[targetLang]}” = “${p1.text[nativeLang]}”.`,
    audio_url: null,
    content: { speak: p1.text[targetLang] },
    position: 1,
    exercise_options: buildChoiceOptions(
      ex2Id,
      p1.text[nativeLang],
      phrases.filter((x) => x.id !== p1.id).map((x) => x.text[nativeLang]),
    ),
  });

  // 3. Matching: Match 4 Target phrases to their Native meanings
  const ex3Id = `${bp.id}-ex3`;
  const matchSet = phrases.slice(0, 4);
  exercises.push({
    id: ex3Id,
    lesson_id: bp.id,
    type: "matching",
    skill: "vocabulary",
    prompt: formatText(ui.matchingPrompt, { target: targetName }),
    instructions: ui.matchingInstruction,
    explanation: matchSet.map((m) => `${m.text[targetLang]} = ${m.text[nativeLang]}`).join(" · "),
    audio_url: null,
    content: {},
    position: 2,
    exercise_options: matchSet.map((m, idx) => ({
      id: `${ex3Id}-pair-${idx}`,
      exercise_id: ex3Id,
      text: m.text[targetLang],
      match_text: m.text[nativeLang],
      is_correct: false,
      position: idx,
    })),
  });

  // 4. Word Arrangement: Pick the phrase with the most words (>= 2 tokens) so ordering is meaningful
  const multiWord =
    phrases.find((p) => tokenizeSentence(p.text[targetLang]).length >= 3) ??
    phrases.find((p) => tokenizeSentence(p.text[targetLang]).length >= 2) ??
    phrases[2];
  const answerTokens = tokenizeSentence(multiWord.text[targetLang]);
  const distractorPool = phrases
    .filter((p) => p.id !== multiWord.id)
    .flatMap((p) => tokenizeSentence(p.text[targetLang]))
    .filter((tok) => !answerTokens.includes(tok));
  const distractors = [...new Set(distractorPool)].slice(0, 2);
  const ex4Id = `${bp.id}-ex4`;
  const mwPron = getPronunciationHint(multiWord, nativeLang, targetLang);
  exercises.push({
    id: ex4Id,
    lesson_id: bp.id,
    type: "word_arrangement",
    skill: "writing",
    prompt: formatText(ui.arrangePromptTemplate, { phrase: multiWord.text[nativeLang], target: targetName }),
    instructions: ui.arrangeInstruction,
    explanation: mwPron
      ? `“${multiWord.text[targetLang]}” (${mwPron}) = “${multiWord.text[nativeLang]}”.`
      : `“${multiWord.text[targetLang]}” = “${multiWord.text[nativeLang]}”.`,
    audio_url: null,
    content: { answer: answerTokens, distractors },
    position: 3,
    exercise_options: [],
  });

  // 5. Translation (short typed phrase): pick a crisp phrase so typing is approachable
  const shortPhrase =
    phrases.find((p) => p.id !== p0.id && tokenizeSentence(p.text[targetLang]).length <= 3) ?? phrases[3];
  const ex5Id = `${bp.id}-ex5`;
  const spPron = getPronunciationHint(shortPhrase, nativeLang, targetLang);
  const accepted = [shortPhrase.text[targetLang], ...(shortPhrase.alt?.[targetLang] ?? [])];
  exercises.push({
    id: ex5Id,
    lesson_id: bp.id,
    type: "translation",
    skill: "writing",
    prompt: formatText(ui.translationPromptTemplate, { phrase: shortPhrase.text[nativeLang], target: targetName }),
    instructions: formatText(ui.translationInstruction, { target: targetName }),
    explanation: spPron
      ? `“${shortPhrase.text[targetLang]}” (${spPron}) = “${shortPhrase.text[nativeLang]}”.`
      : `“${shortPhrase.text[targetLang]}” = “${shortPhrase.text[nativeLang]}”.`,
    audio_url: null,
    content: { accepted, meaning: spPron ? `${ui.pronunciationGuide}: ${spPron}` : undefined },
    position: 4,
    exercise_options: [],
  });

  // 6. Speaking: Target phrase with native pronunciation hint + native meaning
  const speakPhrase = phrases[4] ?? phrases[0];
  const ex6Id = `${bp.id}-ex6`;
  const skPron = getPronunciationHint(speakPhrase, nativeLang, targetLang);
  exercises.push({
    id: ex6Id,
    lesson_id: bp.id,
    type: "speaking",
    skill: "speaking",
    prompt: formatText(ui.speakingPromptTemplate, { phrase: speakPhrase.text[nativeLang], target: targetName }),
    instructions: ui.speakingInstruction,
    explanation: skPron
      ? `“${speakPhrase.text[targetLang]}” (${skPron}) = “${speakPhrase.text[nativeLang]}”.`
      : `“${speakPhrase.text[targetLang]}” = “${speakPhrase.text[nativeLang]}”.`,
    audio_url: null,
    content: {
      target: speakPhrase.text[targetLang],
      transliteration: skPron ?? undefined,
      hint: speakPhrase.text[nativeLang],
    },
    position: 5,
    exercise_options: [],
  });

  return exercises;
}

function buildVocabulary(bp: LessonBlueprint, nativeLang: LangCode, targetLang: LangCode): VocabularyWord[] {
  return bp.phrases.map((p) => ({
    id: `${pairKeyOf(nativeLang, targetLang)}:${p.id}`,
    language_id: targetLang,
    owner_id: null,
    term: p.text[targetLang],
    translation: p.text[nativeLang],
    transliteration: getPronunciationHint(p, nativeLang, targetLang),
    part_of_speech: null,
    definition: null,
    example_sentence: null,
    example_translation: null,
    audio_url: null,
  }));
}

/** Builds the entire localized course for any (nativeLang -> targetLang) combination. */
export function buildCourse(nativeLang: LangCode, targetLang: LangCode): LocalizedCourse {
  const ui = getUI(nativeLang);
  const nativeMeta = LANGUAGES[nativeLang];
  const targetMeta = LANGUAGES[targetLang];
  const targetName = languageNameIn(targetLang, nativeLang);
  const nativeName = languageNameIn(nativeLang, nativeLang);

  const categories: LocalizedCategory[] = CATEGORIES.map((cat: CategoryBlueprint) => {
    const lessons = LESSON_BLUEPRINTS.filter((l) => l.categoryId === cat.id)
      .sort((a, b) => a.position - b.position)
      .map((bp) => ({
        id: bp.id,
        categoryId: bp.categoryId,
        position: bp.position,
        estimatedMinutes: bp.estimatedMinutes,
        title: bp.title[nativeLang],
        description: bp.description[nativeLang],
        grammarNote: bp.grammarNote[nativeLang],
        vocabulary: buildVocabulary(bp, nativeLang, targetLang),
        exercises: buildLessonExercises(bp, nativeLang, targetLang),
      }));

    return {
      id: cat.id,
      position: cat.position,
      levelCode: cat.levelCode,
      title: cat.title[nativeLang],
      description: cat.description[nativeLang],
      lessons,
    };
  });

  const flatLessons = categories.flatMap((c) => c.lessons);

  return {
    nativeLang,
    targetLang,
    pairKey: pairKeyOf(nativeLang, targetLang),
    title: formatText(ui.learnPairHeadline, { target: targetName, native: nativeName }),
    subtitle: ui.learnPairSub,
    nativeLocale: nativeMeta.speechLocale,
    targetLocale: targetMeta.speechLocale,
    categories,
    flatLessons,
  };
}

export function getLessonById(
  nativeLang: LangCode,
  targetLang: LangCode,
  lessonId: string,
): { course: LocalizedCourse; lesson: LocalizedLesson; category: LocalizedCategory } | null {
  const course = buildCourse(nativeLang, targetLang);
  const lesson = course.flatLessons.find((l) => l.id === lessonId);
  if (!lesson) return null;
  const category = course.categories.find((c) => c.id === lesson.categoryId);
  if (!category) return null;
  return { course, lesson, category };
}

export function getCourseVocabulary(nativeLang: LangCode, targetLang: LangCode): VocabularyWord[] {
  const course = buildCourse(nativeLang, targetLang);
  return course.flatLessons.flatMap((l) => l.vocabulary);
}
