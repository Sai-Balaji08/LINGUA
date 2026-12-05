export type LangCode = "en" | "te" | "hi" | "ta" | "es" | "fr";

export const SUPPORTED_LANGUAGES: readonly LangCode[] = ["te", "en", "hi", "ta", "es", "fr"] as const;

export interface LanguageMeta {
  code: LangCode;
  nativeName: string;
  englishName: string;
  speechLocale: string;
  greeting: string;
  greetingTranslit: string;
  sampleChar: string;
  /** How this language's name is written in every supported native language. */
  namesIn: Record<LangCode, string>;
}

export const LANGUAGES: Record<LangCode, LanguageMeta> = {
  te: {
    code: "te",
    nativeName: "తెలుగు",
    englishName: "Telugu",
    speechLocale: "te-IN",
    greeting: "నమస్కారం",
    greetingTranslit: "Namaskaram",
    sampleChar: "తె",
    namesIn: {
      en: "Telugu",
      te: "తెలుగు",
      hi: "तेलुगु",
      ta: "தெலுங்கு",
      es: "Telugu",
      fr: "Télougou",
    },
  },
  en: {
    code: "en",
    nativeName: "English",
    englishName: "English",
    speechLocale: "en-US",
    greeting: "Hello",
    greetingTranslit: "Hello",
    sampleChar: "En",
    namesIn: {
      en: "English",
      te: "ఇంగ్లీష్",
      hi: "अंग्रेज़ी",
      ta: "ஆங்கிலம்",
      es: "Inglés",
      fr: "Anglais",
    },
  },
  hi: {
    code: "hi",
    nativeName: "हिन्दी",
    englishName: "Hindi",
    speechLocale: "hi-IN",
    greeting: "नमस्ते",
    greetingTranslit: "Namaste",
    sampleChar: "हि",
    namesIn: {
      en: "Hindi",
      te: "హిందీ",
      hi: "हिन्दी",
      ta: "இந்தி",
      es: "Hindi",
      fr: "Hindi",
    },
  },
  ta: {
    code: "ta",
    nativeName: "தமிழ்",
    englishName: "Tamil",
    speechLocale: "ta-IN",
    greeting: "வணக்கம்",
    greetingTranslit: "Vanakkam",
    sampleChar: "த",
    namesIn: {
      en: "Tamil",
      te: "తమిళం",
      hi: "तमिल",
      ta: "தமிழ்",
      es: "Tamil",
      fr: "Tamoul",
    },
  },
  es: {
    code: "es",
    nativeName: "Español",
    englishName: "Spanish",
    speechLocale: "es-ES",
    greeting: "Hola",
    greetingTranslit: "Hola",
    sampleChar: "Es",
    namesIn: {
      en: "Spanish",
      te: "స్పానిష్",
      hi: "स्पैनिश",
      ta: "ஸ்பானிஷ்",
      es: "Español",
      fr: "Espagnol",
    },
  },
  fr: {
    code: "fr",
    nativeName: "Français",
    englishName: "French",
    speechLocale: "fr-FR",
    greeting: "Bonjour",
    greetingTranslit: "Bonjour",
    sampleChar: "Fr",
    namesIn: {
      en: "French",
      te: "ఫ్రెంచ్",
      hi: "फ़्रेंच",
      ta: "பிரெஞ்சு",
      es: "Francés",
      fr: "Français",
    },
  },
};

export function isLangCode(value: unknown): value is LangCode {
  return typeof value === "string" && (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

/** Picks a smart default target language whenever a user picks their native language. */
export function defaultTargetFor(nativeLang: LangCode): LangCode {
  return nativeLang === "en" ? "te" : "en";
}

export function getTargetOptions(nativeLang: LangCode): LanguageMeta[] {
  const ordered: LangCode[] =
    nativeLang === "en"
      ? ["te", "hi", "ta", "es", "fr"]
      : ["en", ...SUPPORTED_LANGUAGES.filter((c) => c !== nativeLang && c !== "en")];
  return ordered.map((c) => LANGUAGES[c]);
}

export function languageNameIn(target: LangCode, viewerNative: LangCode): string {
  return LANGUAGES[target].namesIn[viewerNative] ?? LANGUAGES[target].englishName;
}
