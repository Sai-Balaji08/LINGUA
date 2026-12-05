import type { LangCode } from "./languages";

export type DailyMinutes = 5 | 10 | 20 | 30;
export type LearningLevel = "beginner" | "intermediate" | "advanced" | "anything";

export const DAILY_MINUTE_OPTIONS: readonly DailyMinutes[] = [5, 10, 20, 30] as const;
export const LEARNING_LEVEL_OPTIONS: readonly LearningLevel[] = [
  "beginner",
  "intermediate",
  "advanced",
  "anything",
] as const;

export interface OnboardingText {
  stepCounter: string;
  nextBtn: string;
  backBtn: string;
  finishBtn: string;
  changeSetupBtn: string;
  askDailyTimeTitle: string;
  timeLabels: Record<DailyMinutes, { label: string; tag: string }>;
  askLevelTitle: string;
  levelLabels: Record<LearningLevel, string>;
}

export const ONBOARDING_TEXT: Record<LangCode, OnboardingText> = {
  en: {
    stepCounter: "{step} / {total}",
    nextBtn: "Next",
    backBtn: "Back",
    finishBtn: "Go to home",
    changeSetupBtn: "Change",
    askDailyTimeTitle: "How much time can you give per day?",
    timeLabels: {
      5: { label: "5 min / day", tag: "Casual" },
      10: { label: "10 min / day", tag: "Regular" },
      20: { label: "20 min / day", tag: "Serious" },
      30: { label: "30 min / day", tag: "Intensive" },
    },
    askLevelTitle: "How do you want to learn?",
    levelLabels: {
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
      anything: "Anything",
    },
  },
  te: {
    stepCounter: "{step} / {total}",
    nextBtn: "తదుపరి",
    backBtn: "వెనుకకు",
    finishBtn: "హోమ్‌కు వెళ్ళండి",
    changeSetupBtn: "మార్చండి",
    askDailyTimeTitle: "రోజుకు మీరు ఎంత సమయం కేటాయించగలరు?",
    timeLabels: {
      5: { label: "5 నిమి / రోజు", tag: "సులభం" },
      10: { label: "10 నిమి / రోజు", tag: "సాధారణం" },
      20: { label: "20 నిమి / రోజు", tag: "నిరంతరం" },
      30: { label: "30 నిమి / రోజు", tag: "వేగంగా" },
    },
    askLevelTitle: "మీరు ఎలా నేర్చుకోవాలనుకుంటున్నారు?",
    levelLabels: {
      beginner: "ప్రారంభ స్థాయి",
      intermediate: "మధ్యస్థ స్థాయి",
      advanced: "అధునాతన స్థాయి",
      anything: "ఏదైనా పర్వాలేదు",
    },
  },
  hi: {
    stepCounter: "{step} / {total}",
    nextBtn: "आगे",
    backBtn: "पीछे",
    finishBtn: "होम पर जाएँ",
    changeSetupBtn: "बदलें",
    askDailyTimeTitle: "आप रोज़ कितना समय दे सकते हैं?",
    timeLabels: {
      5: { label: "5 मि / दिन", tag: "आराम से" },
      10: { label: "10 मि / दिन", tag: "नियमित" },
      20: { label: "20 मि / दिन", tag: "गंभीर" },
      30: { label: "30 मि / दिन", tag: "तेज़" },
    },
    askLevelTitle: "आप किस स्तर से सीखना चाहते हैं?",
    levelLabels: {
      beginner: "शुरुआती",
      intermediate: "मध्यम",
      advanced: "उन्नत",
      anything: "कोई भी",
    },
  },
  ta: {
    stepCounter: "{step} / {total}",
    nextBtn: "அடுத்து",
    backBtn: "பின்செல்",
    finishBtn: "முகப்புக்குச் செல்",
    changeSetupBtn: "மாற்று",
    askDailyTimeTitle: "தினமும் எவ்வளவு நேரம் ஒதுக்க முடியும்?",
    timeLabels: {
      5: { label: "5 நிமி / நாள்", tag: "எளிது" },
      10: { label: "10 நிமி / நாள்", tag: "வழக்கம்" },
      20: { label: "20 நிமி / நாள்", tag: "தொடர்ச்சி" },
      30: { label: "30 நிமி / நாள்", tag: "வேகம்" },
    },
    askLevelTitle: "நீங்கள் எந்த நிலையில் கற்க விரும்புகிறீர்கள்?",
    levelLabels: {
      beginner: "தொடக்க நிலை",
      intermediate: "இடைநிலை",
      advanced: "மேல்நிலை",
      anything: "எதுவும் சரி",
    },
  },
  es: {
    stepCounter: "{step} / {total}",
    nextBtn: "Siguiente",
    backBtn: "Atrás",
    finishBtn: "Ir al inicio",
    changeSetupBtn: "Cambiar",
    askDailyTimeTitle: "¿Cuánto tiempo puedes dedicar al día?",
    timeLabels: {
      5: { label: "5 min / día", tag: "Suave" },
      10: { label: "10 min / día", tag: "Regular" },
      20: { label: "20 min / día", tag: "Constante" },
      30: { label: "30 min / día", tag: "Intensivo" },
    },
    askLevelTitle: "¿Cómo quieres aprender?",
    levelLabels: {
      beginner: "Principiante",
      intermediate: "Intermedio",
      advanced: "Avanzado",
      anything: "Cualquiera",
    },
  },
  fr: {
    stepCounter: "{step} / {total}",
    nextBtn: "Suivant",
    backBtn: "Retour",
    finishBtn: "Aller à l'accueil",
    changeSetupBtn: "Modifier",
    askDailyTimeTitle: "Combien de temps par jour ?",
    timeLabels: {
      5: { label: "5 min / jour", tag: "Léger" },
      10: { label: "10 min / jour", tag: "Régulier" },
      20: { label: "20 min / jour", tag: "Sérieux" },
      30: { label: "30 min / jour", tag: "Intensif" },
    },
    askLevelTitle: "Comment souhaitez-vous apprendre ?",
    levelLabels: {
      beginner: "Débutant",
      intermediate: "Intermédiaire",
      advanced: "Avancé",
      anything: "Peu importe",
    },
  },
};

export function getOnboardingText(lang: LangCode): OnboardingText {
  return ONBOARDING_TEXT[lang] ?? ONBOARDING_TEXT.en;
}
