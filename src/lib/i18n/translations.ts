import type { ExerciseType, Skill } from "@/lib/types";
import type { LangCode } from "./languages";

export interface UIText {
  // Navigation
  navHome: string;
  navLessons: string;
  navWords: string;
  navProgress: string;
  signOut: string;
  changeNativeLang: string;
  readAloud: string;
  stopReading: string;
  listenInNative: string;
  listenInTarget: string;

  // Auth gate
  authTitleCreate: string;
  authTitleLogin: string;
  authSubtitleCreate: string;
  authSubtitleLogin: string;
  authTabCreate: string;
  authTabLogin: string;
  usernameLabel: string;
  usernamePlaceholder: string;
  usernameHint: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  passwordHint: string;
  createAccountBtn: string;
  creatingAccountBtn: string;
  signInBtn: string;
  signingInBtn: string;
  authFootnote: string;

  // Landing page - Native language prompt
  welcomeUser: string;
  askNativeTitle: string;
  askNativeSubtitle: string;
  nativeSelectedBadge: string;
  listenIntroBtn: string;

  // Landing page - Target language & hero
  askTargetTitle: string;
  askTargetSubtitle: string;
  learnPairHeadline: string;
  learnPairSub: string;
  continueLearning: string;
  startHere: string;
  courseCompleteBanner: string;
  startLesson: string;
  continueLesson: string;
  reviewLesson: string;
  viewAllLessons: string;
  courseProgressLabel: string;
  lessonsCount: string;
  minutesShort: string;
  exercisesCount: string;

  // Landing page - Categories & upcoming lessons
  categoriesTitle: string;
  categoriesSubtitle: string;
  upcomingTitle: string;
  upcomingSubtitle: string;
  completedLabel: string;
  upNextLabel: string;
  notStartedLabel: string;
  bestScoreLabel: string;

  // Lesson player
  backToCourse: string;
  beforeYouStart: string;
  wordsInLesson: string;
  pronunciationGuide: string;
  hearWord: string;
  checkAnswer: string;
  continueBtn: string;
  finishLesson: string;
  pressEnterCheck: string;
  pressEnterContinue: string;
  exitLesson: string;
  leavePrompt: string;
  leaveConfirm: string;
  stayBtn: string;
  correctHeading: string;
  partlyRightHeading: string;
  notQuiteHeading: string;
  goodAnswerLabel: string;
  whyLabel: string;
  lessonCompleteTitle: string;
  niceReviewTitle: string;
  almostThereTitle: string;
  scoreSummary: string;
  aimForPass: string;
  bySkillTitle: string;
  xpNote: string;
  addWordsToDeck: string;
  wordsAddedMsg: string;
  wordsAlreadySavedMsg: string;
  nextLessonBtn: string;
  practiseAgainBtn: string;
  allDoneCourseBtn: string;

  // Exercise instructions & UI
  exTypeLabels: Record<ExerciseType, string>;
  skillLabels: Record<Skill, string>;
  mcPromptTemplate: string;
  mcInstruction: string;
  matchingPrompt: string;
  matchingInstruction: string;
  matchingPickRight: string;
  matchingHelper: string;
  listeningPrompt: string;
  listeningInstruction: string;
  playAudio: string;
  playAgain: string;
  playSlower: string;
  showTextInstead: string;
  arrangePromptTemplate: string;
  arrangeInstruction: string;
  arrangeEmpty: string;
  arrangeAllUsed: string;
  translationPromptTemplate: string;
  translationInstruction: string;
  typeAnswerPlaceholder: string;
  speakingPromptTemplate: string;
  speakingInstruction: string;
  tapAndSpeak: string;
  stopListening: string;
  tryAgain: string;
  weHeard: string;
  cannotUseMic: string;
  useMicInstead: string;
  selfRatePrompt: string;
  selfRate1: string;
  selfRate2: string;
  selfRate3: string;

  // Exercise feedback
  fbCorrect: string;
  fbNotQuite: string;
  fbAllPairs: string;
  fbSomePairs: string;
  fbWordOrder: string;
  fbAccentCheck: string;
  fbSpeechClear: string;
  fbSpeechSelf: string;

  // Vocabulary & Review
  vocabTitle: string;
  vocabSubtitle: string;
  reviewDueBtn: string;
  tabAll: string;
  tabDue: string;
  tabMastered: string;
  searchWordsPlaceholder: string;
  emptyDeckTitle: string;
  emptyDeckBody: string;
  wordLibraryTitle: string;
  wordLibrarySub: string;
  saveWordBtn: string;
  savedLabel: string;
  removeBtn: string;
  addOwnWordTitle: string;
  termInTarget: string;
  meaningInNative: string;
  addWordBtn: string;
  showAnswerBtn: string;
  rateAgain: string;
  rateHard: string;
  rateGood: string;
  rateEasy: string;
  reviewDoneTitle: string;
  reviewDoneBody: string;
  backToWords: string;

  // Progress page
  progressTitle: string;
  progressSubtitle: string;
  skillsSectionTitle: string;
  skillsEmptyNote: string;
  lessonsCompletedStat: string;
  timeLearningStat: string;
  wordsMasteredStat: string;
  streakDaysStat: string;
  xpStat: string;
  recentLessonsTitle: string;
  noActivityTitle: string;
  noActivityBody: string;
  milestonesTitle: string;
  milestoneFirstLesson: string;
  milestoneFirstLessonDesc: string;
  milestoneThreeLessons: string;
  milestoneThreeLessonsDesc: string;
  milestonePerfect: string;
  milestonePerfectDesc: string;
  milestoneTenWords: string;
  milestoneTenWordsDesc: string;
}

export function formatText(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ""));
}

export const TRANSLATIONS: Record<LangCode, UIText> = {
  en: {
    navHome: "Home",
    navLessons: "Lessons",
    navWords: "Words",
    navProgress: "Progress",
    signOut: "Log out",
    changeNativeLang: "Native language",
    readAloud: "Read aloud",
    stopReading: "Stop",
    listenInNative: "Listen in English",
    listenInTarget: "Listen in {target}",

    authTitleCreate: "Create your account",
    authTitleLogin: "Welcome back",
    authSubtitleCreate: "Choose any username and password to start learning in your native language.",
    authSubtitleLogin: "Sign in with your username and password to continue your lessons.",
    authTabCreate: "Create account",
    authTabLogin: "Sign in",
    usernameLabel: "Username",
    usernamePlaceholder: "e.g. sai_learner",
    usernameHint: "Pick any name you like (at least 2 characters).",
    passwordLabel: "Password",
    passwordPlaceholder: "Choose a password",
    passwordHint: "At least 4 characters. No email or Google account required.",
    createAccountBtn: "Create account & continue",
    creatingAccountBtn: "Creating account…",
    signInBtn: "Sign in",
    signingInBtn: "Signing in…",
    authFootnote: "No Google sign-in or email verification needed. Start learning right away.",

    welcomeUser: "Welcome, {username}",
    askNativeTitle: "What is your native language?",
    askNativeSubtitle: "Choose the language you speak best. The entire app, lessons, questions, and spoken guides will switch to your language.",
    nativeSelectedBadge: "Your native language",
    listenIntroBtn: "Hear this in English",

    askTargetTitle: "Which language do you want to learn?",
    askTargetSubtitle: "Every lesson, explanation, and question will teach you in English.",
    learnPairHeadline: "Learn {target} in {native}",
    learnPairSub: "Step-by-step lessons with native explanations, pronunciation guides, and real practice.",
    continueLearning: "Continue learning",
    startHere: "Start here",
    courseCompleteBanner: "Course complete — review any lesson anytime",
    startLesson: "Start lesson",
    continueLesson: "Continue",
    reviewLesson: "Review lesson",
    viewAllLessons: "View full course map",
    courseProgressLabel: "Course progress",
    lessonsCount: "{done}/{total} lessons",
    minutesShort: "{n} min",
    exercisesCount: "{n} exercises",

    categoriesTitle: "Learning categories",
    categoriesSubtitle: "Six everyday topics designed to take you from first greetings to confident conversation.",
    upcomingTitle: "Upcoming lessons",
    upcomingSubtitle: "Complete each lesson to automatically unlock and advance to the next one.",
    completedLabel: "Completed",
    upNextLabel: "Up next",
    notStartedLabel: "Not started",
    bestScoreLabel: "Best {score}%",

    backToCourse: "Back to course",
    beforeYouStart: "Before you start",
    wordsInLesson: "Words in this lesson",
    pronunciationGuide: "How to say it",
    hearWord: "Hear {word}",
    checkAnswer: "Check",
    continueBtn: "Continue",
    finishLesson: "Finish lesson",
    pressEnterCheck: "Press Enter to check.",
    pressEnterContinue: "Press Enter to continue.",
    exitLesson: "Exit lesson",
    leavePrompt: "Leave? Your current answers will not be saved.",
    leaveConfirm: "Leave",
    stayBtn: "Stay",
    correctHeading: "Correct",
    partlyRightHeading: "Almost right",
    notQuiteHeading: "Not quite",
    goodAnswerLabel: "Correct answer:",
    whyLabel: "Tip:",
    lessonCompleteTitle: "Lesson complete!",
    niceReviewTitle: "Great review!",
    almostThereTitle: "Almost there",
    scoreSummary: "You got {correct} of {total} right ({score}%).",
    aimForPass: "Score at least 70% to mark this lesson complete and advance.",
    bySkillTitle: "By skill",
    xpNote: "+{xp} XP earned.",
    addWordsToDeck: "Save this lesson's {count} words for review",
    wordsAddedMsg: "Added {count} new words to your review deck.",
    wordsAlreadySavedMsg: "All words from this lesson are already in your deck.",
    nextLessonBtn: "Next lesson: {title}",
    practiseAgainBtn: "Practise again",
    allDoneCourseBtn: "View all categories",

    exTypeLabels: {
      multiple_choice: "Multiple choice",
      translation: "Translation",
      fill_blank: "Fill in the blank",
      word_arrangement: "Build the sentence",
      listening: "Listening",
      reading: "Reading",
      matching: "Matching",
      grammar: "Grammar",
      writing: "Writing",
      speaking: "Speaking",
    },
    skillLabels: {
      reading: "Reading",
      listening: "Listening",
      writing: "Writing",
      speaking: "Speaking",
      grammar: "Grammar",
      vocabulary: "Vocabulary",
    },
    mcPromptTemplate: "How do you say “{phrase}” in {target}?",
    mcInstruction: "Choose the correct {target} phrase.",
    matchingPrompt: "Match each {target} phrase with its meaning.",
    matchingInstruction: "Tap a phrase on the left, then its meaning on the right.",
    matchingPickRight: "Now tap the meaning of “{word}”.",
    matchingHelper: "Tap a word on the left, then its match on the right. Tap a matched word to undo.",
    listeningPrompt: "Listen carefully. What did you hear?",
    listeningInstruction: "Press Play to hear the {target} phrase, then choose its meaning.",
    playAudio: "Play",
    playAgain: "Play again",
    playSlower: "Slower",
    showTextInstead: "Show text instead",
    arrangePromptTemplate: "Build this sentence in {target}: “{phrase}”",
    arrangeInstruction: "Tap the words in the right order.",
    arrangeEmpty: "Tap the words below to build the sentence.",
    arrangeAllUsed: "All words used.",
    translationPromptTemplate: "Write in {target}: “{phrase}”",
    translationInstruction: "Type the {target} phrase below.",
    typeAnswerPlaceholder: "Type your answer in {target}…",
    speakingPromptTemplate: "Say “{phrase}” in {target}",
    speakingInstruction: "Listen to the pronunciation, then say it out loud.",
    tapAndSpeak: "Tap and speak",
    stopListening: "Stop",
    tryAgain: "Try again",
    weHeard: "We heard:",
    cannotUseMic: "Rate myself instead",
    useMicInstead: "Use microphone instead",
    selfRatePrompt: "Say it out loud, then choose how comfortable it felt.",
    selfRate1: "Needs practice",
    selfRate2: "Okay",
    selfRate3: "Confident",

    fbCorrect: "Correct!",
    fbNotQuite: "Not quite right.",
    fbAllPairs: "All pairs match!",
    fbSomePairs: "{right} of {total} pairs matched.",
    fbWordOrder: "Check the word order.",
    fbAccentCheck: "Right words — check the spelling or accents.",
    fbSpeechClear: "Clear pronunciation!",
    fbSpeechSelf: "Saved your speaking practice.",

    vocabTitle: "Your words",
    vocabSubtitle: "Review words you learned and practise them with flashcards.",
    reviewDueBtn: "Review {count} due words",
    tabAll: "All",
    tabDue: "Due",
    tabMastered: "Mastered",
    searchWordsPlaceholder: "Search words or meanings…",
    emptyDeckTitle: "Your word deck is empty",
    emptyDeckBody: "Save words from the library below or after finishing a lesson.",
    wordLibraryTitle: "Course vocabulary",
    wordLibrarySub: "Tap Save on any word to add it to your flashcard deck.",
    saveWordBtn: "Save word",
    savedLabel: "Saved",
    removeBtn: "Remove",
    addOwnWordTitle: "Add your own word",
    termInTarget: "Word in {target}",
    meaningInNative: "Meaning in {native}",
    addWordBtn: "Add word",
    showAnswerBtn: "Show meaning",
    rateAgain: "Again",
    rateHard: "Hard",
    rateGood: "Good",
    rateEasy: "Easy",
    reviewDoneTitle: "Review complete!",
    reviewDoneBody: "You reviewed every due card. Great job keeping your memory sharp.",
    backToWords: "Back to words",

    progressTitle: "Your progress",
    progressSubtitle: "Honest tracking of your completed lessons and skills.",
    skillsSectionTitle: "Skills",
    skillsEmptyNote: "Finish a lesson to see your skill accuracy here.",
    lessonsCompletedStat: "Lessons done",
    timeLearningStat: "Time learned",
    wordsMasteredStat: "Words saved",
    streakDaysStat: "Active days",
    xpStat: "Total XP",
    recentLessonsTitle: "Recent lessons",
    noActivityTitle: "No lessons completed yet",
    noActivityBody: "Start your first lesson and your progress will update automatically.",
    milestonesTitle: "Milestones",
    milestoneFirstLesson: "First lesson",
    milestoneFirstLessonDesc: "Completed your first lesson.",
    milestoneThreeLessons: "Steady learner",
    milestoneThreeLessonsDesc: "Completed 3 lessons.",
    milestonePerfect: "Clean sweep",
    milestonePerfectDesc: "Scored 100% on a lesson.",
    milestoneTenWords: "Word collector",
    milestoneTenWordsDesc: "Saved 10 vocabulary words.",
  },

  te: {
    navHome: "హోమ్",
    navLessons: "పాఠాలు",
    navWords: "పదాలు",
    navProgress: "పురోగతి",
    signOut: "లాగ్ అవుట్",
    changeNativeLang: "మాతృభాష",
    readAloud: "వినండి",
    stopReading: "ఆపండి",
    listenInNative: "తెలుగులో వినండి",
    listenInTarget: "{target}‌లో వినండి",

    authTitleCreate: "కొత్త ఖాతా సృష్టించండి",
    authTitleLogin: "మళ్ళీ స్వాగతం",
    authSubtitleCreate: "మీకు నచ్చిన యూజర్‌నేమ్ మరియు పాస్‌వర్డ్ ఎంచుకుని మీ మాతృభాషలో నేర్చుకోవడం ప్రారంభించండి.",
    authSubtitleLogin: "మీ పాఠాలను కొనసాగించడానికి మీ యూజర్‌నేమ్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
    authTabCreate: "ఖాతా సృష్టించండి",
    authTabLogin: "సైన్ ఇన్",
    usernameLabel: "యూజర్‌నేమ్",
    usernamePlaceholder: "ఉదా: sai_learner",
    usernameHint: "మీకు నచ్చిన ఏ పేరు అయినా ఎంచుకోండి (కనీసం 2 అక్షరాలు).",
    passwordLabel: "పాస్‌వర్డ్",
    passwordPlaceholder: "పాస్‌వర్డ్ నమోదు చేయండి",
    passwordHint: "కనీసం 4 అక్షరాలు. ఇమెయిల్ లేదా గూగుల్ ఖాతా అవసరం లేదు.",
    createAccountBtn: "ఖాతా సృష్టించి కొనసాగండి",
    creatingAccountBtn: "ఖాతా సృష్టిస్తోంది…",
    signInBtn: "సైన్ ఇన్ చేయండి",
    signingInBtn: "సైన్ ఇన్ అవుతోంది…",
    authFootnote: "గూగుల్ లాగిన్ లేదా ఇమెయిల్ ధృవీకరణ అవసరం లేదు. వెంటనే నేర్చుకోవడం ప్రారంభించండి.",

    welcomeUser: "స్వాగతం, {username}",
    askNativeTitle: "మీ మాతృభాష ఏది?",
    askNativeSubtitle: "మీకు సులభంగా అర్థమయ్యే భాషను ఎంచుకోండి. మొత్తం పేజీ, పాఠాలు, ప్రశ్నలు మరియు ఆడియో సూచనలు ఆ భాషలోకి మారుతాయి.",
    nativeSelectedBadge: "మీ మాతృభాష",
    listenIntroBtn: "తెలుగులో వినండి",

    askTargetTitle: "మీరు ఏ భాష నేర్చుకోవాలనుకుంటున్నారు?",
    askTargetSubtitle: "ప్రతి పాఠం, వివరణ మరియు ప్రశ్న మీకు తెలుగులోనే సులభంగా బోధించబడతాయి.",
    learnPairHeadline: "{native}లో {target} నేర్చుకోండి",
    learnPairSub: "తెలుగు వివరణలు, ఉచ్చారణ సూచనలు మరియు సులభమైన అభ్యాసాలతో అడుగు అడుగుగా నేర్చుకోండి.",
    continueLearning: "తదుపరి పాఠం కొనసాగించండి",
    startHere: "ఇక్కడ ప్రారంభించండి",
    courseCompleteBanner: "కోర్సు పూర్తయింది — ఎప్పుడైనా మళ్ళీ సాధన చేయవచ్చు",
    startLesson: "పాఠం ప్రారంభించండి",
    continueLesson: "కొనసాగించండి",
    reviewLesson: "మళ్ళీ సాధన చేయండి",
    viewAllLessons: "అన్ని పాఠాలు చూడండి",
    courseProgressLabel: "కోర్సు పురోగతి",
    lessonsCount: "{done}/{total} పాఠాలు",
    minutesShort: "{n} నిమి",
    exercisesCount: "{n} అభ్యాసాలు",

    categoriesTitle: "నేర్చుకునే విభాగాలు",
    categoriesSubtitle: "రోజువారీ పలకరింపుల నుండి ఆత్మవిశ్వాసంతో మాట్లాడే వరకు 6 ముఖ్యమైన విభాగాలు.",
    upcomingTitle: "రాబోయే పాఠాలు",
    upcomingSubtitle: "ఒక పాఠం పూర్తి చేసిన వెంటనే తదుపరి పాఠం ఆటోమేటిక్‌గా అప్‌డేట్ అవుతుంది.",
    completedLabel: "పూర్తయింది",
    upNextLabel: "తదుపరి పాఠం",
    notStartedLabel: "ఇంకా ప్రారంభించలేదు",
    bestScoreLabel: "అత్యధికం {score}%",

    backToCourse: "పాఠాల జాబితాకు వెళ్ళండి",
    beforeYouStart: "ప్రారంభించే ముందు",
    wordsInLesson: "ఈ పాఠంలోని పదాలు",
    pronunciationGuide: "ఎలా పలకాలి",
    hearWord: "{word} వినండి",
    checkAnswer: "సమాధానం తనిఖీ చేయండి",
    continueBtn: "తదుపరి",
    finishLesson: "పాఠం పూర్తి చేయండి",
    pressEnterCheck: "తనిఖీ చేయడానికి Enter నొక్కండి.",
    pressEnterContinue: "కొనసాగడానికి Enter నొక్కండి.",
    exitLesson: "పాఠం నుండి బయటకు",
    leavePrompt: "బయటకు వెళ్ళాలా? ఇప్పటి సమాధానాలు సేవ్ కావు.",
    leaveConfirm: "బయటకు వెళ్ళు",
    stayBtn: "ఇక్కడే ఉండు",
    correctHeading: "సరైన సమాధానం!",
    partlyRightHeading: "దాదాపు సరిగ్గా ఉంది",
    notQuiteHeading: "సరికాదు",
    goodAnswerLabel: "సరైన సమాధానం:",
    whyLabel: "వివరణ:",
    lessonCompleteTitle: "పాఠం పూర్తయింది!",
    niceReviewTitle: "మంచి సాధన!",
    almostThereTitle: "మరికొంచెం ప్రయత్నించండి",
    scoreSummary: "మీరు {total} లో {correct} సరైన సమాధానాలు ఇచ్చారు ({score}%).",
    aimForPass: "ఈ పాఠం పూర్తి చేయడానికి కనీసం 70% స్కోరు సాధించండి.",
    bySkillTitle: "నైపుణ్యాల వారీగా",
    xpNote: "+{xp} XP లభించింది.",
    addWordsToDeck: "ఈ పాఠంలోని {count} పదాలను నా జాబితాలో సేవ్ చేయండి",
    wordsAddedMsg: "{count} కొత్త పదాలు మీ జాబితాలో చేర్చబడ్డాయి.",
    wordsAlreadySavedMsg: "ఈ పాఠంలోని పదాలన్నీ ఇప్పటికే మీ జాబితాలో ఉన్నాయి.",
    nextLessonBtn: "తదుపరి పాఠం: {title}",
    practiseAgainBtn: "మళ్ళీ సాధన చేయండి",
    allDoneCourseBtn: "అన్ని విభాగాలు చూడండి",

    exTypeLabels: {
      multiple_choice: "సరైనది ఎంచుకోండి",
      translation: "అనువాదం",
      fill_blank: "ఖాళీని పూరించండి",
      word_arrangement: "వాక్యాన్ని అమర్చండి",
      listening: "వినడం",
      reading: "చదవడం",
      matching: "జతపరచండి",
      grammar: "వ్యాకరణం",
      writing: "రాయడం",
      speaking: "మాట్లాడటం",
    },
    skillLabels: {
      reading: "చదవడం",
      listening: "వినడం",
      writing: "రాయడం",
      speaking: "మాట్లాడటం",
      grammar: "వ్యాకరణం",
      vocabulary: "పదజాలం",
    },
    mcPromptTemplate: "“{phrase}” ని {target}‌లో ఏమంటారు?",
    mcInstruction: "సరైన {target} పదాన్ని ఎంచుకోండి.",
    matchingPrompt: "ప్రతి {target} పదాన్ని దాని తెలుగు అర్థంతో జతపరచండి.",
    matchingInstruction: "ఎడమ వైపు ఒక పదాన్ని నొక్కి, తర్వాత కుడి వైపు దాని అర్థాన్ని నొక్కండి.",
    matchingPickRight: "ఇప్పుడు “{word}” యొక్క అర్థాన్ని ఎంచుకోండి.",
    matchingHelper: "ఎడమ వైపు పదాన్ని, తర్వాత కుడి వైపు అర్థాన్ని నొక్కండి. మార్చడానికి మళ్ళీ నొక్కండి.",
    listeningPrompt: "జాగ్రత్తగా వినండి. మీరు ఏమి విన్నారు?",
    listeningInstruction: "{target} మాటను వినడానికి ప్లే నొక్కి, సరైన తెలుగు అర్థాన్ని ఎంచుకోండి.",
    playAudio: "వినండి",
    playAgain: "మళ్ళీ వినండి",
    playSlower: "నెమ్మదిగా",
    showTextInstead: "పదాన్ని చూపించు",
    arrangePromptTemplate: "{target}‌లో వాక్యాన్ని అమర్చండి: “{phrase}”",
    arrangeInstruction: "సరైన క్రమంలో పదాలను నొక్కండి.",
    arrangeEmpty: "వాక్యాన్ని నిర్మించడానికి క్రింది పదాలను నొక్కండి.",
    arrangeAllUsed: "అన్ని పదాలు ఉపయోగించబడ్డాయి.",
    translationPromptTemplate: "{target}‌లో రాయండి: “{phrase}”",
    translationInstruction: "సరైన {target} పదాన్ని లేదా వాక్యాన్ని క్రింద టైప్ చేయండి.",
    typeAnswerPlaceholder: "{target}‌లో సమాధానం టైప్ చేయండి…",
    speakingPromptTemplate: "{target}‌లో చెప్పండి: “{phrase}”",
    speakingInstruction: "ముందుగా ఉచ్చారణ విని, తర్వాత గట్టిగా పలకండి.",
    tapAndSpeak: "నొక్కి మాట్లాడండి",
    stopListening: "ఆపండి",
    tryAgain: "మళ్ళీ ప్రయత్నించండి",
    weHeard: "మేము విన్నది:",
    cannotUseMic: "మైక్ లేకుండా నేనే రేటింగ్ ఇస్తాను",
    useMicInstead: "మైక్రోఫోన్ ఉపయోగించండి",
    selfRatePrompt: "గట్టిగా పలికి, మీకు ఎలా అనిపించిందో ఎంచుకోండి.",
    selfRate1: "మరింత సాధన కావాలి",
    selfRate2: "బాగుంది",
    selfRate3: "చాలా సులభంగా వచ్చింది",

    fbCorrect: "సరైన సమాధానం!",
    fbNotQuite: "ఇది సరికాదు.",
    fbAllPairs: "అన్ని జతలు సరిగ్గా కలిశాయి!",
    fbSomePairs: "{total} లో {right} జతలు సరిగ్గా ఉన్నాయి.",
    fbWordOrder: "పదాల క్రమాన్ని మళ్ళీ చూడండి.",
    fbAccentCheck: "పదాలు సరిగ్గా ఉన్నాయి — అక్షరక్రమం పరిశీలించండి.",
    fbSpeechClear: "చాలా స్పష్టంగా పలికారు!",
    fbSpeechSelf: "మీ మాట్లాడే సాధన నమోదైంది.",

    vocabTitle: "మీ పదాలు",
    vocabSubtitle: "మీరు నేర్చుకున్న పదాలను ఫ్లాష్‌కార్డులతో మళ్ళీ మళ్ళీ సాధన చేయండి.",
    reviewDueBtn: "{count} పదాలను రివ్యూ చేయండి",
    tabAll: "అన్నీ",
    tabDue: "రివ్యూ చేయాల్సినవి",
    tabMastered: "బాగా వచ్చినవి",
    searchWordsPlaceholder: "పదాలు లేదా అర్థాలు వెతకండి…",
    emptyDeckTitle: "మీ పదాల జాబితా ఖాళీగా ఉంది",
    emptyDeckBody: "క్రింది లైబ్రరీ నుండి పదాలను సేవ్ చేయండి లేదా ఒక పాఠం పూర్తి చేయండి.",
    wordLibraryTitle: "కోర్సు పదజాలం",
    wordLibrarySub: "మీ ఫ్లాష్‌కార్డ్ జాబితాలో చేర్చడానికి ఏ పదంపైనైనా సేవ్ నొక్కండి.",
    saveWordBtn: "సేవ్ చేయండి",
    savedLabel: "సేవ్ అయింది",
    removeBtn: "తొలగించు",
    addOwnWordTitle: "మీ స్వంత పదాన్ని జోడించండి",
    termInTarget: "{target} పదం",
    meaningInNative: "{native} అర్థం",
    addWordBtn: "పదాన్ని జోడించండి",
    showAnswerBtn: "అర్థం చూపించు",
    rateAgain: "మళ్ళీ",
    rateHard: "కష్టం",
    rateGood: "బాగుంది",
    rateEasy: "సులభం",
    reviewDoneTitle: "రివ్యూ పూర్తయింది!",
    reviewDoneBody: "ఇప్పటికి అన్ని పదాలను రివ్యూ చేశారు. అద్భుతమైన సాధన!",
    backToWords: "పదాలకు తిరిగి వెళ్ళండి",

    progressTitle: "మీ పురోగతి",
    progressSubtitle: "మీరు పూర్తి చేసిన పాఠాలు మరియు నైపుణ్యాల ఖచ్చితమైన వివరాలు.",
    skillsSectionTitle: "నైపుణ్యాలు",
    skillsEmptyNote: "మీ నైపుణ్యాల వివరాలను చూడటానికి ఒక పాఠం పూర్తి చేయండి.",
    lessonsCompletedStat: "పూర్తయిన పాఠాలు",
    timeLearningStat: "నేర్చుకున్న సమయం",
    wordsMasteredStat: "సేవ్ చేసిన పదాలు",
    streakDaysStat: "సాధన రోజులు",
    xpStat: "మొత్తం XP",
    recentLessonsTitle: "ఇటీవలి పాఠాలు",
    noActivityTitle: "ఇంకా ఏ పాఠం పూర్తి కాలేదు",
    noActivityBody: "మీ మొదటి పాఠం ప్రారంభించండి, మీ పురోగతి ఇక్కడ కనిపిస్తుంది.",
    milestonesTitle: "మైలురాళ్ళు",
    milestoneFirstLesson: "మొదటి పాఠం",
    milestoneFirstLessonDesc: "మీ మొదటి పాఠాన్ని విజయవంతంగా పూర్తి చేశారు.",
    milestoneThreeLessons: "నిరంతర అభ్యాసకుడు",
    milestoneThreeLessonsDesc: "3 పాఠాలను పూర్తి చేశారు.",
    milestonePerfect: "100% విజయం",
    milestonePerfectDesc: "ఒక పాఠంలో 100% మార్కులు సాధించారు.",
    milestoneTenWords: "పదాల సేకరణ",
    milestoneTenWordsDesc: "10 పదాలను మీ జాబితాలో సేవ్ చేశారు.",
  },

  hi: {
    navHome: "होम",
    navLessons: "पाठ",
    navWords: "शब्द",
    navProgress: "प्रगति",
    signOut: "लॉग आउट",
    changeNativeLang: "मातृभाषा",
    readAloud: "सुनें",
    stopReading: "रोकें",
    listenInNative: "हिन्दी में सुनें",
    listenInTarget: "{target} में सुनें",

    authTitleCreate: "अपना खाता बनाएँ",
    authTitleLogin: "फिर से स्वागत है",
    authSubtitleCreate: "अपनी पसंद का यूज़रनेम और पासवर्ड चुनें और अपनी मातृभाषा में सीखना शुरू करें।",
    authSubtitleLogin: "अपने पाठ जारी रखने के लिए यूज़रनेम और पासवर्ड दर्ज करें।",
    authTabCreate: "खाता बनाएँ",
    authTabLogin: "साइन इन",
    usernameLabel: "यूज़रनेम",
    usernamePlaceholder: "उदा: sai_learner",
    usernameHint: "अपनी पसंद का कोई भी नाम चुनें (कम से कम 2 अक्षर)।",
    passwordLabel: "पासवर्ड",
    passwordPlaceholder: "पासवर्ड चुनें",
    passwordHint: "कम से कम 4 अक्षर। ईमेल या गूगल खाते की ज़रूरत नहीं।",
    createAccountBtn: "खाता बनाएँ और आगे बढ़ें",
    creatingAccountBtn: "खाता बन रहा है…",
    signInBtn: "साइन इन करें",
    signingInBtn: "साइन इन हो रहा है…",
    authFootnote: "गूगल लॉगिन या ईमेल वेरिफ़िकेशन की ज़रूरत नहीं। तुरंत सीखना शुरू करें।",

    welcomeUser: "स्वागत है, {username}",
    askNativeTitle: "आपकी मातृभाषा क्या है?",
    askNativeSubtitle: "वह भाषा चुनें जिसे आप सबसे अच्छी तरह समझते हैं। पूरा पेज, पाठ, प्रश्न और ऑडियो आपकी भाषा में बदल जाएँगे।",
    nativeSelectedBadge: "आपकी मातृभाषा",
    listenIntroBtn: "हिन्दी में सुनें",

    askTargetTitle: "आप कौन सी भाषा सीखना चाहते हैं?",
    askTargetSubtitle: "हर पाठ, नियम और प्रश्न आपको हिन्दी में सिखाए जाएँगे।",
    learnPairHeadline: "{native} में {target} सीखें",
    learnPairSub: "हिन्दी में सरल व्याख्या, उच्चारण गाइड और वास्तविक अभ्यास के साथ कदम-दर-कदम सीखें।",
    continueLearning: "अगला पाठ जारी रखें",
    startHere: "यहाँ से शुरू करें",
    courseCompleteBanner: "कोर्स पूरा हो गया — कभी भी दोहराएँ",
    startLesson: "पाठ शुरू करें",
    continueLesson: "जारी रखें",
    reviewLesson: "फिर से अभ्यास करें",
    viewAllLessons: "सभी पाठ देखें",
    courseProgressLabel: "कोर्स की प्रगति",
    lessonsCount: "{done}/{total} पाठ",
    minutesShort: "{n} मि",
    exercisesCount: "{n} अभ्यास",

    categoriesTitle: "सीखने की श्रेणियाँ",
    categoriesSubtitle: "रोज़मर्रा के अभिवादन से लेकर आत्मविश्वास भरी बातचीत तक 6 उपयोगी विषय।",
    upcomingTitle: "आने वाले पाठ",
    upcomingSubtitle: "हर पाठ पूरा करते ही अगला पाठ अपने आप तैयार हो जाएगा।",
    completedLabel: "पूरा हुआ",
    upNextLabel: "अगला",
    notStartedLabel: "शुरू नहीं किया",
    bestScoreLabel: "सर्वश्रेष्ठ {score}%",

    backToCourse: "पाठों पर वापस जाएँ",
    beforeYouStart: "शुरू करने से पहले",
    wordsInLesson: "इस पाठ के शब्द",
    pronunciationGuide: "कैसे बोलें",
    hearWord: "{word} सुनें",
    checkAnswer: "उत्तर जाँचें",
    continueBtn: "आगे बढ़ें",
    finishLesson: "पाठ पूरा करें",
    pressEnterCheck: "जाँचने के लिए Enter दबाएँ।",
    pressEnterContinue: "आगे बढ़ने के लिए Enter दबाएँ।",
    exitLesson: "पाठ छोड़ें",
    leavePrompt: "बाहर निकलें? आपके अभी के उत्तर सेव नहीं होंगे।",
    leaveConfirm: "बाहर निकलें",
    stayBtn: "रुकें",
    correctHeading: "बिल्कुल सही!",
    partlyRightHeading: "लगभग सही",
    notQuiteHeading: "सही नहीं है",
    goodAnswerLabel: "सही उत्तर:",
    whyLabel: "समझें:",
    lessonCompleteTitle: "पाठ पूरा हुआ!",
    niceReviewTitle: "अच्छा अभ्यास!",
    almostThereTitle: "बस थोड़ा और",
    scoreSummary: "आपने {total} में से {correct} सही उत्तर दिए ({score}%)।",
    aimForPass: "पाठ पूरा करने के लिए कम से कम 70% स्कोर करें।",
    bySkillTitle: "कौशल के अनुसार",
    xpNote: "+{xp} XP मिले।",
    addWordsToDeck: "इस पाठ के {count} शब्द अपनी सूची में सेव करें",
    wordsAddedMsg: "{count} नए शब्द आपकी सूची में जुड़ गए।",
    wordsAlreadySavedMsg: "इस पाठ के सभी शब्द पहले से सेव हैं।",
    nextLessonBtn: "अगला पाठ: {title}",
    practiseAgainBtn: "फिर से अभ्यास करें",
    allDoneCourseBtn: "सभी श्रेणियाँ देखें",

    exTypeLabels: {
      multiple_choice: "सही विकल्प चुनें",
      translation: "अनुवाद",
      fill_blank: "खाली स्थान भरें",
      word_arrangement: "वाक्य बनाएँ",
      listening: "सुनना",
      reading: "पढ़ना",
      matching: "मिलान करें",
      grammar: "व्याकरण",
      writing: "लिखना",
      speaking: "बोलना",
    },
    skillLabels: {
      reading: "पढ़ना",
      listening: "सुनना",
      writing: "लिखना",
      speaking: "बोलना",
      grammar: "व्याकरण",
      vocabulary: "शब्दावली",
    },
    mcPromptTemplate: "“{phrase}” को {target} में क्या कहते हैं?",
    mcInstruction: "सही {target} वाक्य चुनें।",
    matchingPrompt: "हर {target} शब्द को उसके हिन्दी अर्थ से मिलाएँ।",
    matchingInstruction: "बाईं ओर का शब्द चुनें, फिर दाईं ओर उसका अर्थ चुनें।",
    matchingPickRight: "अब “{word}” का अर्थ चुनें।",
    matchingHelper: "बाईं ओर शब्द और दाईं ओर उसका अर्थ चुनें।",
    listeningPrompt: "ध्यान से सुनें। आपने क्या सुना?",
    listeningInstruction: "{target} में सुनने के लिए प्ले दबाएँ, फिर सही अर्थ चुनें।",
    playAudio: "सुनें",
    playAgain: "फिर से सुनें",
    playSlower: "धीरे सुनें",
    showTextInstead: "शब्द दिखाएँ",
    arrangePromptTemplate: "{target} में वाक्य बनाएँ: “{phrase}”",
    arrangeInstruction: "सही क्रम में शब्दों पर टैप करें।",
    arrangeEmpty: "वाक्य बनाने के लिए नीचे दिए शब्दों पर टैप करें।",
    arrangeAllUsed: "सभी शब्द उपयोग हो गए।",
    translationPromptTemplate: "{target} में लिखें: “{phrase}”",
    translationInstruction: "नीचे {target} में अपना उत्तर टाइप करें।",
    typeAnswerPlaceholder: "{target} में उत्तर लिखें…",
    speakingPromptTemplate: "{target} में बोलें: “{phrase}”",
    speakingInstruction: "पहले सुनें, फिर ज़ोर से बोलकर अभ्यास करें।",
    tapAndSpeak: "टैप करें और बोलें",
    stopListening: "रोकें",
    tryAgain: "फिर प्रयास करें",
    weHeard: "हमने सुना:",
    cannotUseMic: "खुद को रेट करें",
    useMicInstead: "माइक्रोफ़ोन इस्तेमाल करें",
    selfRatePrompt: "ज़ोर से बोलें और चुनें कि यह कितना आसान लगा।",
    selfRate1: "और अभ्यास चाहिए",
    selfRate2: "ठीक है",
    selfRate3: "आत्मविश्वास है",

    fbCorrect: "सही उत्तर!",
    fbNotQuite: "यह सही नहीं है।",
    fbAllPairs: "सभी जोड़ियाँ सही हैं!",
    fbSomePairs: "{total} में से {right} जोड़ियाँ सही हैं।",
    fbWordOrder: "शब्दों का क्रम जाँचें।",
    fbAccentCheck: "शब्द सही हैं — वर्तनी जाँचें।",
    fbSpeechClear: "बहुत स्पष्ट उच्चारण!",
    fbSpeechSelf: "आपका बोलने का अभ्यास सेव हो गया।",

    vocabTitle: "आपके शब्द",
    vocabSubtitle: "सीखे हुए शब्दों को फ़्लैशकार्ड से दोहराएँ।",
    reviewDueBtn: "{count} शब्द दोहराएँ",
    tabAll: "सभी",
    tabDue: "दोहराने योग्य",
    tabMastered: "पक्के हुए",
    searchWordsPlaceholder: "शब्द या अर्थ खोजें…",
    emptyDeckTitle: "आपकी शब्द सूची खाली है",
    emptyDeckBody: "नीचे दी गई सूची से शब्द सेव करें या कोई पाठ पूरा करें।",
    wordLibraryTitle: "कोर्स शब्दावली",
    wordLibrarySub: "किसी भी शब्द को अपने फ़्लैशकार्ड में जोड़ने के लिए सेव दबाएँ।",
    saveWordBtn: "सेव करें",
    savedLabel: "सेव किया गया",
    removeBtn: "हटाएँ",
    addOwnWordTitle: "अपना शब्द जोड़ें",
    termInTarget: "{target} में शब्द",
    meaningInNative: "{native} में अर्थ",
    addWordBtn: "शब्द जोड़ें",
    showAnswerBtn: "अर्थ दिखाएँ",
    rateAgain: "फिर से",
    rateHard: "कठिन",
    rateGood: "अच्छा",
    rateEasy: "आसान",
    reviewDoneTitle: "दोहराव पूरा हुआ!",
    reviewDoneBody: "आपने सभी शब्द दोहरा लिए। बहुत बढ़िया!",
    backToWords: "शब्दों पर वापस जाएँ",

    progressTitle: "आपकी प्रगति",
    progressSubtitle: "आपके पूरे किए गए पाठ और कौशलों का सही रिकॉर्ड।",
    skillsSectionTitle: "कौशल",
    skillsEmptyNote: "अपने कौशल देखने के लिए एक पाठ पूरा करें।",
    lessonsCompletedStat: "पूरे हुए पाठ",
    timeLearningStat: "सीखने का समय",
    wordsMasteredStat: "सेव किए गए शब्द",
    streakDaysStat: "सक्रिय दिन",
    xpStat: "कुल XP",
    recentLessonsTitle: "हाल के पाठ",
    noActivityTitle: "अभी कोई पाठ पूरा नहीं हुआ",
    noActivityBody: "अपना पहला पाठ शुरू करें और प्रगति यहाँ दिखेगी।",
    milestonesTitle: "उपलब्धियाँ",
    milestoneFirstLesson: "पहला पाठ",
    milestoneFirstLessonDesc: "आपने अपना पहला पाठ पूरा किया।",
    milestoneThreeLessons: "नियमित विद्यार्थी",
    milestoneThreeLessonsDesc: "3 पाठ पूरे किए।",
    milestonePerfect: "100% सटीक",
    milestonePerfectDesc: "एक पाठ में 100% अंक प्राप्त किए।",
    milestoneTenWords: "शब्द संग्रह",
    milestoneTenWordsDesc: "10 शब्द अपनी सूची में सेव किए।",
  },

  ta: {
    navHome: "முகப்பு",
    navLessons: "பாடங்கள்",
    navWords: "சொற்கள்",
    navProgress: "முன்னேற்றம்",
    signOut: "வெளியேறு",
    changeNativeLang: "தாய்மொழி",
    readAloud: "கேளுங்கள்",
    stopReading: "நிறுத்து",
    listenInNative: "தமிழில் கேளுங்கள்",
    listenInTarget: "{target} மொழியில் கேளுங்கள்",

    authTitleCreate: "புதிய கணக்கு உருவாக்கவும்",
    authTitleLogin: "மீண்டும் வருக",
    authSubtitleCreate: "உங்களுக்கு விருப்பமான பயனர்பெயர் மற்றும் கடவுச்சொல்லை உருவாக்கி உங்கள் தாய்மொழியில் கற்கத் தொடங்குங்கள்.",
    authSubtitleLogin: "உங்கள் பாடங்களைத் தொடர பயனர்பெயர் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.",
    authTabCreate: "கணக்கு உருவாக்கு",
    authTabLogin: "உள்நுழை",
    usernameLabel: "பயனர்பெயர்",
    usernamePlaceholder: "எ.கா: sai_learner",
    usernameHint: "விருப்பமான பெயரைத் தேர்வுசெய்யவும் (குறைந்தது 2 எழுத்துகள்).",
    passwordLabel: "கடவுச்சொல்",
    passwordPlaceholder: "கடவுச்சொல்லை உள்ளிடவும்",
    passwordHint: "குறைந்தது 4 எழுத்துகள். மின்னஞ்சல் அல்லது கூகுள் கணக்கு தேவையில்லை.",
    createAccountBtn: "கணக்கு உருவாக்கி தொடரவும்",
    creatingAccountBtn: "உருவாக்கப்படுகிறது…",
    signInBtn: "உள்நுழையவும்",
    signingInBtn: "உள்நுழைகிறது…",
    authFootnote: "கூகுள் கணக்கோ மின்னஞ்சல் உறுதிப்படுத்தலோ தேவையில்லை. உடனே கற்கத் தொடங்குங்கள்.",

    welcomeUser: "வணக்கம், {username}",
    askNativeTitle: "உங்கள் தாய்மொழி எது?",
    askNativeSubtitle: "உங்களுக்கு நன்கு தெரிந்த மொழியைத் தேர்வுசெய்யவும். முழு பக்கமும், பாடங்களும், கேள்விகளும், ஒலியும் உங்கள் மொழியில் மாறும்.",
    nativeSelectedBadge: "உங்கள் தாய்மொழி",
    listenIntroBtn: "தமிழில் கேளுங்கள்",

    askTargetTitle: "நீங்கள் எந்த மொழியைக் கற்க விரும்புகிறீர்கள்?",
    askTargetSubtitle: "ஒவ்வொரு பாடமும், விளக்கமும், கேள்வியும் தமிழில் எளிதாகக் கற்பிக்கப்படும்.",
    learnPairHeadline: "{native} வழியாக {target} கற்கவும்",
    learnPairSub: "தமிழ் விளக்கங்கள், உச்சரிப்பு வழிகாட்டி மற்றும் எளிய பயிற்சிகளுடன் படிப்படியாகக் கற்கவும்.",
    continueLearning: "அடுத்த பாடத்தைத் தொடரவும்",
    startHere: "இங்கே தொடங்கவும்",
    courseCompleteBanner: "பாடநெறி முடிந்தது — எப்போது வேண்டுமானாலும் மீள்பார்வை செய்யலாம்",
    startLesson: "பாடத்தைத் தொடங்கு",
    continueLesson: "தொடரவும்",
    reviewLesson: "மீண்டும் பயிற்சி செய்",
    viewAllLessons: "அனைத்து பாடங்களும்",
    courseProgressLabel: "பாடநெறி முன்னேற்றம்",
    lessonsCount: "{done}/{total} பாடங்கள்",
    minutesShort: "{n} நிமி",
    exercisesCount: "{n} பயிற்சிகள்",

    categoriesTitle: "கற்றல் பிரிவுகள்",
    categoriesSubtitle: "அன்றாட வாழ்த்துகள் முதல் நம்பிக்கையான உரையாடல் வரை 6 முக்கிய பிரிவுகள்.",
    upcomingTitle: "அடுத்த பாடங்கள்",
    upcomingSubtitle: "ஒரு பாடத்தை முடித்தவுடன் அடுத்த பாடம் தானாகவே புதுப்பிக்கப்படும்.",
    completedLabel: "முடிந்தது",
    upNextLabel: "அடுத்தது",
    notStartedLabel: "தொடங்கவில்லை",
    bestScoreLabel: "சிறந்தது {score}%",

    backToCourse: "பாடங்களுக்குத் திரும்பு",
    beforeYouStart: "தொடங்குவதற்கு முன்",
    wordsInLesson: "இந்தப் பாடத்தின் சொற்கள்",
    pronunciationGuide: "எப்படி உச்சரிப்பது",
    hearWord: "{word} கேளுங்கள்",
    checkAnswer: "சரிபார்",
    continueBtn: "தொடரவும்",
    finishLesson: "பாடத்தை முடி",
    pressEnterCheck: "சரிபார்க்க Enter அழுத்தவும்.",
    pressEnterContinue: "தொடர Enter அழுத்தவும்.",
    exitLesson: "வெளியேறு",
    leavePrompt: "வெளியேறவா? தற்போதைய பதில்கள் சேமிக்கப்படாது.",
    leaveConfirm: "வெளியேறு",
    stayBtn: "இரு",
    correctHeading: "சரியான பதில்!",
    partlyRightHeading: "கிட்டத்தட்ட சரி",
    notQuiteHeading: "சரியில்லை",
    goodAnswerLabel: "சரியான பதில்:",
    whyLabel: "விளக்கம்:",
    lessonCompleteTitle: "பாடம் முடிந்தது!",
    niceReviewTitle: "சிறந்த பயிற்சி!",
    almostThereTitle: "இன்னும் கொஞ்சம் முயற்சி",
    scoreSummary: "{total} கேள்விகளில் {correct} சரியானவை ({score}%).",
    aimForPass: "இந்தப் பாடத்தை முடிக்க குறைந்தது 70% மதிப்பெண் பெறுங்கள்.",
    bySkillTitle: "திறன் வாரியாக",
    xpNote: "+{xp} XP கிடைத்தது.",
    addWordsToDeck: "இந்தப் பாடத்தின் {count} சொற்களைச் சேமி",
    wordsAddedMsg: "{count} புதிய சொற்கள் சேர்க்கப்பட்டன.",
    wordsAlreadySavedMsg: "இந்தப் பாடத்தின் சொற்கள் ஏற்கனவே சேமிக்கப்பட்டுள்ளன.",
    nextLessonBtn: "அடுத்த பாடம்: {title}",
    practiseAgainBtn: "மீண்டும் பயிற்சி செய்",
    allDoneCourseBtn: "அனைத்து பிரிவுகளும்",

    exTypeLabels: {
      multiple_choice: "சரியானதைத் தேர்ந்தெடு",
      translation: "மொழிபெயர்ப்பு",
      fill_blank: "கோடிட்ட இடத்தை நிரப்பு",
      word_arrangement: "வாக்கியத்தை அமை",
      listening: "கேட்டல்",
      reading: "வாசித்தல்",
      matching: "பொருத்துக",
      grammar: "இலக்கணம்",
      writing: "எழுதுதல்",
      speaking: "பேசுதல்",
    },
    skillLabels: {
      reading: "வாசித்தல்",
      listening: "கேட்டல்",
      writing: "எழுதுதல்",
      speaking: "பேசுதல்",
      grammar: "இலக்கணம்",
      vocabulary: "சொற்களஞ்சியம்",
    },
    mcPromptTemplate: "“{phrase}” என்பதை {target} மொழியில் எப்படிச் சொல்வீர்கள்?",
    mcInstruction: "சரியான {target} சொற்றொடரைத் தேர்ந்தெடுக்கவும்.",
    matchingPrompt: "ஒவ்வொரு {target} சொல்லையும் அதன் தமிழ் அர்த்தத்துடன் பொருத்தவும்.",
    matchingInstruction: "இடதுபுறம் ஒரு சொல்லைத் தட்டி, வலதுபுறம் அதன் அர்த்தத்தைத் தட்டவும்.",
    matchingPickRight: "இப்போது “{word}” என்பதன் அர்த்தத்தைத் தட்டவும்.",
    matchingHelper: "இடது சொல்லைத் தட்டி, வலது அர்த்தத்தைத் தட்டவும்.",
    listeningPrompt: "கவனமாகக் கேளுங்கள். என்ன கேட்டீர்கள்?",
    listeningInstruction: "{target} ஒலியைக் கேட்டு, சரியான தமிழ் அர்த்தத்தைத் தேர்வுசெய்க.",
    playAudio: "கேள்",
    playAgain: "மீண்டும் கேள்",
    playSlower: "மெதுவாக",
    showTextInstead: "உரையைக் காட்டு",
    arrangePromptTemplate: "{target} மொழியில் வாக்கியத்தை அமை: “{phrase}”",
    arrangeInstruction: "சரியான வரிசையில் சொற்களைத் தட்டவும்.",
    arrangeEmpty: "வாக்கியத்தை உருவாக்க கீழே உள்ள சொற்களைத் தட்டவும்.",
    arrangeAllUsed: "அனைத்து சொற்களும் பயன்படுத்தப்பட்டன.",
    translationPromptTemplate: "{target} மொழியில் எழுதுக: “{phrase}”",
    translationInstruction: "கீழே {target} மொழியில் பதிலைத் தட்டச்சு செய்க.",
    typeAnswerPlaceholder: "{target} மொழியில் தட்டச்சு செய்க…",
    speakingPromptTemplate: "{target} மொழியில் சொல்லுங்கள்: “{phrase}”",
    speakingInstruction: "முதலில் உச்சரிப்பைக் கேட்டு, பிறகு சத்தமாகச் சொல்லுங்கள்.",
    tapAndSpeak: "தட்டிப் பேசுங்கள்",
    stopListening: "நிறுத்து",
    tryAgain: "மீண்டும் முயற்சி",
    weHeard: "நாங்கள் கேட்டது:",
    cannotUseMic: "சுய மதிப்பீடு செய்",
    useMicInstead: "மைக்ரோஃபோன் பயன்படுத்து",
    selfRatePrompt: "சத்தமாகச் சொல்லிவிட்டு உங்கள் நம்பிக்கையைத் தேர்வுசெய்க.",
    selfRate1: "மேலும் பயிற்சி தேவை",
    selfRate2: "பரவாயில்லை",
    selfRate3: "நம்பிக்கையாக உள்ளது",

    fbCorrect: "சரியான பதில்!",
    fbNotQuite: "சரியாக இல்லை.",
    fbAllPairs: "அனைத்து ஜோடிகளும் சரியானவை!",
    fbSomePairs: "{total} இல் {right} ஜோடிகள் சரியானவை.",
    fbWordOrder: "சொற்களின் வரிசையைச் சரிபார்க்கவும்.",
    fbAccentCheck: "சொற்கள் சரி — எழுத்துப்பிழையைச் சரிபார்க்கவும்.",
    fbSpeechClear: "தெளிவான உச்சரிப்பு!",
    fbSpeechSelf: "உங்கள் பேச்சுப் பயிற்சி சேமிக்கப்பட்டது.",

    vocabTitle: "உங்கள் சொற்கள்",
    vocabSubtitle: "கற்ற சொற்களை அட்டைகள் மூலம் மீண்டும் பயிற்சி செய்யுங்கள்.",
    reviewDueBtn: "{count} சொற்களைப் பயிற்சி செய்",
    tabAll: "அனைத்தும்",
    tabDue: "மீள்பார்வை",
    tabMastered: "நன்கு கற்றவை",
    searchWordsPlaceholder: "சொற்கள் அல்லது அர்த்தம் தேடு…",
    emptyDeckTitle: "உங்கள் சொல் பட்டியல் காலியாக உள்ளது",
    emptyDeckBody: "கீழே உள்ள பட்டியலில் இருந்து சொற்களைச் சேமிக்கவும் அல்லது ஒரு பாடத்தை முடிக்கவும்.",
    wordLibraryTitle: "பாட சொற்கள்",
    wordLibrarySub: "எந்த சொல்லையும் சேமிக்க சேமி பொத்தானைத் தட்டவும்.",
    saveWordBtn: "சேமி",
    savedLabel: "சேமிக்கப்பட்டது",
    removeBtn: "நீக்கு",
    addOwnWordTitle: "உங்கள் சொல்லைச் சேர்க்கவும்",
    termInTarget: "{target} சொல்",
    meaningInNative: "{native} அர்த்தம்",
    addWordBtn: "சொல் சேர்",
    showAnswerBtn: "அர்த்தம் காட்டு",
    rateAgain: "மீண்டும்",
    rateHard: "கடினம்",
    rateGood: "நன்று",
    rateEasy: "எளிது",
    reviewDoneTitle: "மீள்பார்வை முடிந்தது!",
    reviewDoneBody: "அனைத்து சொற்களையும் நன்றாகப் பயிற்சி செய்துவிட்டீர்கள்.",
    backToWords: "சொற்களுக்குத் திரும்பு",

    progressTitle: "உங்கள் முன்னேற்றம்",
    progressSubtitle: "முடித்த பாடங்கள் மற்றும் திறன்களின் துல்லியமான பதிவு.",
    skillsSectionTitle: "திறன்கள்",
    skillsEmptyNote: "உங்கள் திறன்களைப் பார்க்க ஒரு பாடத்தை முடிக்கவும்.",
    lessonsCompletedStat: "முடித்த பாடங்கள்",
    timeLearningStat: "கற்ற நேரம்",
    wordsMasteredStat: "சேமித்த சொற்கள்",
    streakDaysStat: "பயிற்சி நாட்கள்",
    xpStat: "மொத்த XP",
    recentLessonsTitle: "சமீபத்திய பாடங்கள்",
    noActivityTitle: "இன்னும் எந்தப் பாடமும் முடியவில்லை",
    noActivityBody: "முதல் பாடத்தைத் தொடங்குங்கள், முன்னேற்றம் இங்கே தெரியும்.",
    milestonesTitle: "சாதனைகள்",
    milestoneFirstLesson: "முதல் பாடம்",
    milestoneFirstLessonDesc: "உங்கள் முதல் பாடத்தை முடித்துவிட்டீர்கள்.",
    milestoneThreeLessons: "தொடர் கற்பவர்",
    milestoneThreeLessonsDesc: "3 பாடங்களை முடித்தீர்கள்.",
    milestonePerfect: "100% வெற்றி",
    milestonePerfectDesc: "ஒரு பாடத்தில் 100% மதிப்பெண் பெற்றீர்கள்.",
    milestoneTenWords: "சொல் சேகரிப்பு",
    milestoneTenWordsDesc: "10 சொற்களைச் சேமித்தீர்கள்.",
  },

  es: {
    navHome: "Inicio",
    navLessons: "Lecciones",
    navWords: "Palabras",
    navProgress: "Progreso",
    signOut: "Salir",
    changeNativeLang: "Idioma nativo",
    readAloud: "Escuchar",
    stopReading: "Detener",
    listenInNative: "Escuchar en español",
    listenInTarget: "Escuchar en {target}",

    authTitleCreate: "Crea tu cuenta",
    authTitleLogin: "Bienvenido de nuevo",
    authSubtitleCreate: "Elige cualquier nombre de usuario y contraseña para aprender desde tu idioma nativo.",
    authSubtitleLogin: "Inicia sesión con tu usuario y contraseña para continuar.",
    authTabCreate: "Crear cuenta",
    authTabLogin: "Iniciar sesión",
    usernameLabel: "Nombre de usuario",
    usernamePlaceholder: "ej. ana_estudia",
    usernameHint: "Cualquier nombre que prefieras (mínimo 2 caracteres).",
    passwordLabel: "Contraseña",
    passwordPlaceholder: "Elige una contraseña",
    passwordHint: "Mínimo 4 caracteres. Sin correo ni cuenta de Google.",
    createAccountBtn: "Crear cuenta y continuar",
    creatingAccountBtn: "Creando cuenta…",
    signInBtn: "Iniciar sesión",
    signingInBtn: "Iniciando sesión…",
    authFootnote: "Sin inicio con Google ni correos de verificación. Empieza de inmediato.",

    welcomeUser: "Bienvenido, {username}",
    askNativeTitle: "¿Cuál es tu idioma nativo?",
    askNativeSubtitle: "Elige el idioma que mejor dominas. Toda la página, las lecciones, preguntas y audios cambiarán a tu idioma.",
    nativeSelectedBadge: "Tu idioma nativo",
    listenIntroBtn: "Escuchar en español",

    askTargetTitle: "¿Qué idioma quieres aprender?",
    askTargetSubtitle: "Todas las lecciones, explicaciones y ejercicios te enseñarán en español.",
    learnPairHeadline: "Aprende {target} en {native}",
    learnPairSub: "Lecciones paso a paso con explicaciones claras, pronunciación y práctica real.",
    continueLearning: "Seguir aprendiendo",
    startHere: "Empieza aquí",
    courseCompleteBanner: "Curso completado — repasa cuando quieras",
    startLesson: "Empezar lección",
    continueLesson: "Continuar",
    reviewLesson: "Repasar lección",
    viewAllLessons: "Ver mapa del curso",
    courseProgressLabel: "Progreso del curso",
    lessonsCount: "{done}/{total} lecciones",
    minutesShort: "{n} min",
    exercisesCount: "{n} ejercicios",

    categoriesTitle: "Categorías de aprendizaje",
    categoriesSubtitle: "Seis temas cotidianos desde los saludos básicos hasta conversaciones reales.",
    upcomingTitle: "Próximas lecciones",
    upcomingSubtitle: "Al completar una lección, el curso avanza automáticamente a la siguiente.",
    completedLabel: "Completada",
    upNextLabel: "Siguiente",
    notStartedLabel: "Sin empezar",
    bestScoreLabel: "Mejor {score}%",

    backToCourse: "Volver al curso",
    beforeYouStart: "Antes de empezar",
    wordsInLesson: "Palabras de esta lección",
    pronunciationGuide: "Pronunciación",
    hearWord: "Escuchar {word}",
    checkAnswer: "Comprobar",
    continueBtn: "Continuar",
    finishLesson: "Terminar lección",
    pressEnterCheck: "Pulsa Enter para comprobar.",
    pressEnterContinue: "Pulsa Enter para continuar.",
    exitLesson: "Salir de la lección",
    leavePrompt: "¿Salir? Tus respuestas actuales no se guardarán.",
    leaveConfirm: "Salir",
    stayBtn: "Quedarse",
    correctHeading: "¡Correcto!",
    partlyRightHeading: "Casi correcto",
    notQuiteHeading: "No del todo",
    goodAnswerLabel: "Respuesta correcta:",
    whyLabel: "Nota:",
    lessonCompleteTitle: "¡Lección completada!",
    niceReviewTitle: "¡Buen repaso!",
    almostThereTitle: "Casi lo logras",
    scoreSummary: "Acertaste {correct} de {total} ({score}%).",
    aimForPass: "Obtén al menos 70% para completar esta lección y avanzar.",
    bySkillTitle: "Por habilidad",
    xpNote: "+{xp} XP ganados.",
    addWordsToDeck: "Guardar las {count} palabras de esta lección",
    wordsAddedMsg: "Se añadieron {count} palabras nuevas a tu mazo.",
    wordsAlreadySavedMsg: "Estas palabras ya están en tu mazo.",
    nextLessonBtn: "Siguiente lección: {title}",
    practiseAgainBtn: "Practicar de nuevo",
    allDoneCourseBtn: "Ver todas las categorías",

    exTypeLabels: {
      multiple_choice: "Opción múltiple",
      translation: "Traducción",
      fill_blank: "Completar",
      word_arrangement: "Ordenar la frase",
      listening: "Escucha",
      reading: "Lectura",
      matching: "Emparejar",
      grammar: "Gramática",
      writing: "Escritura",
      speaking: "Expresión oral",
    },
    skillLabels: {
      reading: "Lectura",
      listening: "Escucha",
      writing: "Escritura",
      speaking: "Habla",
      grammar: "Gramática",
      vocabulary: "Vocabulario",
    },
    mcPromptTemplate: "¿Cómo se dice “{phrase}” en {target}?",
    mcInstruction: "Elige la frase correcta en {target}.",
    matchingPrompt: "Empareja cada frase en {target} con su significado.",
    matchingInstruction: "Toca una frase a la izquierda y su significado a la derecha.",
    matchingPickRight: "Ahora toca el significado de “{word}”.",
    matchingHelper: "Toca una palabra a la izquierda y su pareja a la derecha.",
    listeningPrompt: "Escucha con atención. ¿Qué oíste?",
    listeningInstruction: "Pulsa reproducir para oír en {target} y elige su significado.",
    playAudio: "Escuchar",
    playAgain: "Repetir",
    playSlower: "Más lento",
    showTextInstead: "Mostrar texto",
    arrangePromptTemplate: "Forma la frase en {target}: “{phrase}”",
    arrangeInstruction: "Toca las palabras en el orden correcto.",
    arrangeEmpty: "Toca las palabras de abajo para formar la frase.",
    arrangeAllUsed: "Todas las palabras usadas.",
    translationPromptTemplate: "Escribe en {target}: “{phrase}”",
    translationInstruction: "Escribe la frase en {target}.",
    typeAnswerPlaceholder: "Escribe tu respuesta en {target}…",
    speakingPromptTemplate: "Di “{phrase}” en {target}",
    speakingInstruction: "Escucha la pronunciación y repítela en voz alta.",
    tapAndSpeak: "Toca y habla",
    stopListening: "Detener",
    tryAgain: "Intentar de nuevo",
    weHeard: "Escuchamos:",
    cannotUseMic: "Autoevaluarme",
    useMicInstead: "Usar micrófono",
    selfRatePrompt: "Dilo en voz alta y elige cómo te sentiste.",
    selfRate1: "Necesita práctica",
    selfRate2: "Bien",
    selfRate3: "Con confianza",

    fbCorrect: "¡Correcto!",
    fbNotQuite: "No es correcto.",
    fbAllPairs: "¡Todas las parejas coinciden!",
    fbSomePairs: "{right} de {total} parejas correctas.",
    fbWordOrder: "Revisa el orden de las palabras.",
    fbAccentCheck: "Palabras correctas — revisa la ortografía.",
    fbSpeechClear: "¡Pronunciación muy clara!",
    fbSpeechSelf: "Práctica oral guardada.",

    vocabTitle: "Tus palabras",
    vocabSubtitle: "Repasa tu vocabulario con tarjetas de memoria.",
    reviewDueBtn: "Repasar {count} palabras pendientes",
    tabAll: "Todas",
    tabDue: "Pendientes",
    tabMastered: "Dominadas",
    searchWordsPlaceholder: "Buscar palabras o significados…",
    emptyDeckTitle: "Tu lista de palabras está vacía",
    emptyDeckBody: "Guarda palabras de la biblioteca de abajo o al terminar una lección.",
    wordLibraryTitle: "Vocabulario del curso",
    wordLibrarySub: "Toca Guardar para añadir cualquier palabra a tus tarjetas.",
    saveWordBtn: "Guardar",
    savedLabel: "Guardada",
    removeBtn: "Quitar",
    addOwnWordTitle: "Añadir tu propia palabra",
    termInTarget: "Palabra en {target}",
    meaningInNative: "Significado en {native}",
    addWordBtn: "Añadir palabra",
    showAnswerBtn: "Ver significado",
    rateAgain: "Otra vez",
    rateHard: "Difícil",
    rateGood: "Bien",
    rateEasy: "Fácil",
    reviewDoneTitle: "¡Repaso completado!",
    reviewDoneBody: "Repasaste todas las tarjetas pendientes.",
    backToWords: "Volver a palabras",

    progressTitle: "Tu progreso",
    progressSubtitle: "Seguimiento real de tus lecciones y habilidades.",
    skillsSectionTitle: "Habilidades",
    skillsEmptyNote: "Completa una lección para ver tus habilidades aquí.",
    lessonsCompletedStat: "Lecciones hechas",
    timeLearningStat: "Tiempo aprendido",
    wordsMasteredStat: "Palabras guardadas",
    streakDaysStat: "Días activos",
    xpStat: "XP totales",
    recentLessonsTitle: "Lecciones recientes",
    noActivityTitle: "Aún no hay lecciones completadas",
    noActivityBody: "Empieza tu primera lección y tu progreso aparecerá aquí.",
    milestonesTitle: "Logros",
    milestoneFirstLesson: "Primera lección",
    milestoneFirstLessonDesc: "Completaste tu primera lección.",
    milestoneThreeLessons: "Estudiante constante",
    milestoneThreeLessonsDesc: "Completaste 3 lecciones.",
    milestonePerfect: "Puntuación perfecta",
    milestonePerfectDesc: "Obtuviste 100% en una lección.",
    milestoneTenWords: "Coleccionista de palabras",
    milestoneTenWordsDesc: "Guardaste 10 palabras en tu mazo.",
  },

  fr: {
    navHome: "Accueil",
    navLessons: "Leçons",
    navWords: "Mots",
    navProgress: "Progrès",
    signOut: "Déconnexion",
    changeNativeLang: "Langue maternelle",
    readAloud: "Écouter",
    stopReading: "Arrêter",
    listenInNative: "Écouter en français",
    listenInTarget: "Écouter en {target}",

    authTitleCreate: "Créer un compte",
    authTitleLogin: "Bon retour",
    authSubtitleCreate: "Choisissez le nom d'utilisateur et le mot de passe de votre choix pour apprendre dans votre langue.",
    authSubtitleLogin: "Connectez-vous avec votre nom d'utilisateur et votre mot de passe.",
    authTabCreate: "Créer un compte",
    authTabLogin: "Se connecter",
    usernameLabel: "Nom d'utilisateur",
    usernamePlaceholder: "ex. camille_app",
    usernameHint: "Choisissez le nom que vous voulez (au moins 2 caractères).",
    passwordLabel: "Mot de passe",
    passwordPlaceholder: "Choisissez un mot de passe",
    passwordHint: "Au moins 4 caractères. Aucun e-mail ni compte Google requis.",
    createAccountBtn: "Créer le compte et continuer",
    creatingAccountBtn: "Création du compte…",
    signInBtn: "Se connecter",
    signingInBtn: "Connexion…",
    authFootnote: "Pas besoin de Google ni de vérification par e-mail. Commencez tout de suite.",

    welcomeUser: "Bienvenue, {username}",
    askNativeTitle: "Quelle est votre langue maternelle ?",
    askNativeSubtitle: "Choisissez la langue que vous parlez le mieux. Toute la page, les leçons, les questions et les audios passeront dans cette langue.",
    nativeSelectedBadge: "Votre langue maternelle",
    listenIntroBtn: "Écouter en français",

    askTargetTitle: "Quelle langue voulez-vous apprendre ?",
    askTargetSubtitle: "Chaque leçon, explication et question vous enseignera en français.",
    learnPairHeadline: "Apprendre le {target} en {native}",
    learnPairSub: "Des leçons claires étape par étape avec prononciation et pratique réelle.",
    continueLearning: "Continuer à apprendre",
    startHere: "Commencer ici",
    courseCompleteBanner: "Cours terminé — révisez à tout moment",
    startLesson: "Commencer la leçon",
    continueLesson: "Continuer",
    reviewLesson: "Réviser la leçon",
    viewAllLessons: "Voir tout le cours",
    courseProgressLabel: "Progression du cours",
    lessonsCount: "{done}/{total} leçons",
    minutesShort: "{n} min",
    exercisesCount: "{n} exercices",

    categoriesTitle: "Catégories d'apprentissage",
    categoriesSubtitle: "Six thèmes du quotidien, des salutations aux vraies conversations.",
    upcomingTitle: "Prochaines leçons",
    upcomingSubtitle: "Chaque leçon terminée débloque et met à jour automatiquement la suivante.",
    completedLabel: "Terminée",
    upNextLabel: "À suivre",
    notStartedLabel: "Non commencée",
    bestScoreLabel: "Meilleur {score}%",

    backToCourse: "Retour au cours",
    beforeYouStart: "Avant de commencer",
    wordsInLesson: "Mots de cette leçon",
    pronunciationGuide: "Prononciation",
    hearWord: "Écouter {word}",
    checkAnswer: "Vérifier",
    continueBtn: "Continuer",
    finishLesson: "Terminer la leçon",
    pressEnterCheck: "Appuyez sur Entrée pour vérifier.",
    pressEnterContinue: "Appuyez sur Entrée pour continuer.",
    exitLesson: "Quitter la leçon",
    leavePrompt: "Quitter ? Vos réponses actuelles ne seront pas enregistrées.",
    leaveConfirm: "Quitter",
    stayBtn: "Rester",
    correctHeading: "Correct !",
    partlyRightHeading: "Presque",
    notQuiteHeading: "Pas tout à fait",
    goodAnswerLabel: "Bonne réponse :",
    whyLabel: "Astuce :",
    lessonCompleteTitle: "Leçon terminée !",
    niceReviewTitle: "Bonne révision !",
    almostThereTitle: "Presque réussi",
    scoreSummary: "Vous avez eu {correct} sur {total} ({score}%).",
    aimForPass: "Obtenez au moins 70 % pour valider cette leçon et passer à la suivante.",
    bySkillTitle: "Par compétence",
    xpNote: "+{xp} XP gagnés.",
    addWordsToDeck: "Enregistrer les {count} mots de cette leçon",
    wordsAddedMsg: "{count} nouveaux mots ajoutés à vos cartes.",
    wordsAlreadySavedMsg: "Ces mots sont déjà dans votre liste.",
    nextLessonBtn: "Leçon suivante : {title}",
    practiseAgainBtn: "Pratiquer encore",
    allDoneCourseBtn: "Voir toutes les catégories",

    exTypeLabels: {
      multiple_choice: "Choix multiple",
      translation: "Traduction",
      fill_blank: "Texte à trous",
      word_arrangement: "Former la phrase",
      listening: "Écoute",
      reading: "Lecture",
      matching: "Association",
      grammar: "Grammaire",
      writing: "Écriture",
      speaking: "Expression orale",
    },
    skillLabels: {
      reading: "Lecture",
      listening: "Écoute",
      writing: "Écriture",
      speaking: "Expression orale",
      grammar: "Grammaire",
      vocabulary: "Vocabulaire",
    },
    mcPromptTemplate: "Comment dit-on « {phrase} » en {target} ?",
    mcInstruction: "Choisissez la bonne expression en {target}.",
    matchingPrompt: "Associez chaque expression en {target} à sa signification.",
    matchingInstruction: "Touchez un mot à gauche, puis sa traduction à droite.",
    matchingPickRight: "Maintenant, touchez la traduction de « {word} ».",
    matchingHelper: "Touchez un mot à gauche, puis sa correspondance à droite.",
    listeningPrompt: "Écoutez bien. Qu'avez-vous entendu ?",
    listeningInstruction: "Lancez l'audio en {target}, puis choisissez la bonne traduction.",
    playAudio: "Écouter",
    playAgain: "Réécouter",
    playSlower: "Plus lent",
    showTextInstead: "Afficher le texte",
    arrangePromptTemplate: "Formez la phrase en {target} : « {phrase} »",
    arrangeInstruction: "Touchez les mots dans le bon ordre.",
    arrangeEmpty: "Touchez les mots ci-dessous pour former la phrase.",
    arrangeAllUsed: "Tous les mots sont utilisés.",
    translationPromptTemplate: "Écrivez en {target} : « {phrase} »",
    translationInstruction: "Saisissez votre réponse en {target}.",
    typeAnswerPlaceholder: "Écrivez votre réponse en {target}…",
    speakingPromptTemplate: "Dites « {phrase} » en {target}",
    speakingInstruction: "Écoutez la prononciation puis répétez à voix haute.",
    tapAndSpeak: "Toucher et parler",
    stopListening: "Arrêter",
    tryAgain: "Réessayer",
    weHeard: "Nous avons entendu :",
    cannotUseMic: "M'auto-évaluer",
    useMicInstead: "Utiliser le micro",
    selfRatePrompt: "Prononcez à voix haute puis évaluez votre aisance.",
    selfRate1: "À retravailler",
    selfRate2: "Correct",
    selfRate3: "À l'aise",

    fbCorrect: "Correct !",
    fbNotQuite: "Ce n'est pas exact.",
    fbAllPairs: "Toutes les paires correspondent !",
    fbSomePairs: "{right} paires sur {total} correctes.",
    fbWordOrder: "Vérifiez l'ordre des mots.",
    fbAccentCheck: "Bons mots — vérifiez l'orthographe.",
    fbSpeechClear: "Prononciation très claire !",
    fbSpeechSelf: "Pratique orale enregistrée.",

    vocabTitle: "Vos mots",
    vocabSubtitle: "Révisez votre vocabulaire avec des cartes mémoire.",
    reviewDueBtn: "Réviser {count} mots à revoir",
    tabAll: "Tous",
    tabDue: "À revoir",
    tabMastered: "Maîtrisés",
    searchWordsPlaceholder: "Rechercher un mot ou une traduction…",
    emptyDeckTitle: "Votre liste de mots est vide",
    emptyDeckBody: "Enregistrez des mots ci-dessous ou à la fin d'une leçon.",
    wordLibraryTitle: "Vocabulaire du cours",
    wordLibrarySub: "Appuyez sur Enregistrer pour ajouter un mot à vos cartes.",
    saveWordBtn: "Enregistrer",
    savedLabel: "Enregistré",
    removeBtn: "Retirer",
    addOwnWordTitle: "Ajouter votre propre mot",
    termInTarget: "Mot en {target}",
    meaningInNative: "Traduction en {native}",
    addWordBtn: "Ajouter le mot",
    showAnswerBtn: "Voir la traduction",
    rateAgain: "À revoir",
    rateHard: "Difficile",
    rateGood: "Bien",
    rateEasy: "Facile",
    reviewDoneTitle: "Révision terminée !",
    reviewDoneBody: "Vous avez révisé toutes vos cartes en attente.",
    backToWords: "Retour aux mots",

    progressTitle: "Vos progrès",
    progressSubtitle: "Suivi honnête de vos leçons terminées et compétences.",
    skillsSectionTitle: "Compétences",
    skillsEmptyNote: "Terminez une leçon pour voir votre précision ici.",
    lessonsCompletedStat: "Leçons terminées",
    timeLearningStat: "Temps d'étude",
    wordsMasteredStat: "Mots enregistrés",
    streakDaysStat: "Jours actifs",
    xpStat: "XP total",
    recentLessonsTitle: "Leçons récentes",
    noActivityTitle: "Aucune leçon terminée",
    noActivityBody: "Commencez votre première leçon pour voir vos progrès.",
    milestonesTitle: "Étapes franchies",
    milestoneFirstLesson: "Première leçon",
    milestoneFirstLessonDesc: "Vous avez terminé votre première leçon.",
    milestoneThreeLessons: "Apprenant régulier",
    milestoneThreeLessonsDesc: "3 leçons terminées.",
    milestonePerfect: "Sans faute",
    milestonePerfectDesc: "Score de 100 % sur une leçon.",
    milestoneTenWords: "Collectionneur de mots",
    milestoneTenWordsDesc: "10 mots enregistrés dans vos cartes.",
  },
};

export function getUI(lang: LangCode): UIText {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}
