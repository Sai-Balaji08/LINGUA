import type { LangCode } from "./languages";

export type LocalizedString = Record<LangCode, string>;

export interface PhraseConcept {
  id: string;
  text: LocalizedString;
  /** Phonetic reading of the English phrase in Indian scripts, plus Romanization of Indic scripts. */
  phonetic?: {
    enInTe?: string;
    enInHi?: string;
    enInTa?: string;
    teRoman?: string;
    hiRoman?: string;
    taRoman?: string;
  };
  /** Optional alternate accepted answers per language (for typing/translation exercises). */
  alt?: Partial<Record<LangCode, string[]>>;
}

export interface LessonBlueprint {
  id: string;
  categoryId: string;
  position: number;
  estimatedMinutes: number;
  title: LocalizedString;
  description: LocalizedString;
  grammarNote: LocalizedString;
  phrases: PhraseConcept[];
}

export interface CategoryBlueprint {
  id: string;
  position: number;
  levelCode: "A1" | "A2";
  title: LocalizedString;
  description: LocalizedString;
}

export const CATEGORIES: CategoryBlueprint[] = [
  {
    id: "greetings",
    position: 1,
    levelCode: "A1",
    title: {
      en: "Everyday greetings",
      te: "రోజువారీ పలకరింపులు",
      hi: "रोज़मर्रा के अभिवादन",
      ta: "அன்றாட வாழ்த்துகள்",
      es: "Saludos diarios",
      fr: "Salutations du quotidien",
    },
    description: {
      en: "Say hello, goodbye, thank you, and ask how someone is.",
      te: "నమస్కారం, శుభోదయం, ధన్యవాదాలు మరియు క్షేమ సమాచారాలు అడగడం నేర్చుకోండి.",
      hi: "नमस्ते, अलविदा, धन्यवाद कहना और हालचाल पूछना सीखें।",
      ta: "வணக்கம், நன்றி, விடைபெறுதல் மற்றும் நலம் விசாரிப்பது பற்றி கற்கவும்.",
      es: "Saluda, despídete, da las gracias y pregunta cómo está alguien.",
      fr: "Dire bonjour, au revoir, merci et demander des nouvelles.",
    },
  },
  {
    id: "intro",
    position: 2,
    levelCode: "A1",
    title: {
      en: "Introducing yourself",
      te: "మీ పరిచయం",
      hi: "अपना परिचय देना",
      ta: "உங்களை அறிமுகப்படுத்துங்கள்",
      es: "Presentarte",
      fr: "Se présenter",
    },
    description: {
      en: "Share your name, hometown, and what you do.",
      te: "మీ పేరు, మీ ఊరు మరియు మీరు ఏమి చేస్తారో సులభంగా చెప్పండి.",
      hi: "अपना नाम, शहर और अपने काम के बारे में बताएँ।",
      ta: "உங்கள் பெயர், ஊர் மற்றும் வேலையைப் பற்றிச் சொல்லுங்கள்.",
      es: "Comparte tu nombre, de dónde eres y a qué te dedicas.",
      fr: "Dire votre nom, votre origine et votre activité.",
    },
  },
  {
    id: "food",
    position: 3,
    levelCode: "A1",
    title: {
      en: "Food & dining",
      te: "ఆహారం & హోటల్",
      hi: "खान-पान और रेस्तराँ",
      ta: "உணவு & உணவகம்",
      es: "Comida y restaurante",
      fr: "Repas et café",
    },
    description: {
      en: "Order tea, coffee, water, meals, and ask for the bill.",
      te: "టీ, కాఫీ, నీళ్ళు, భోజనం ఆర్డర్ చేయడం మరియు బిల్లు అడగడం నేర్చుకోండి.",
      hi: "चाय, कॉफ़ी, पानी, खाना ऑर्डर करना और बिल माँगना सीखें।",
      ta: "தேநீர், காபி, தண்ணீர், உணவு ஆர்டர் செய்தல் மற்றும் பில் கேட்பது.",
      es: "Pide bebidas, comida y la cuenta con educación.",
      fr: "Commander une boisson, un repas et demander l'addition.",
    },
  },
  {
    id: "travel",
    position: 4,
    levelCode: "A1",
    title: {
      en: "Travel & directions",
      te: "ప్రయాణం & దారులు",
      hi: "यात्रा और रास्ते",
      ta: "பயணம் & வழிகள்",
      es: "Viajes y direcciones",
      fr: "Voyages et directions",
    },
    description: {
      en: "Find stations, buy tickets, and ask for clear directions.",
      te: "బస్ స్టాప్, రైల్వే స్టేషన్ దారి అడగడం మరియు టికెట్లు తీసుకోవడం నేర్చుకోండి.",
      hi: "स्टेशन ढूँढना, टिकट खरीदना और रास्ता पूछना सीखें।",
      ta: "நிலையம் கேட்பது, டிக்கெட் வாங்குவது மற்றும் வழி அறிவது.",
      es: "Pregunta dónde están los lugares, compra billetes y oriéntate.",
      fr: "Demander son chemin, acheter un billet et se repérer.",
    },
  },
  {
    id: "daily",
    position: 5,
    levelCode: "A2",
    title: {
      en: "Family & daily life",
      te: "కుటుంబం & రోజువారీ జీవితం",
      hi: "परिवार और रोज़ाना की बातें",
      ta: "குடும்பம் & அன்றாட வாழ்க்கை",
      es: "Familia y vida diaria",
      fr: "Famille et vie quotidienne",
    },
    description: {
      en: "Talk about family members, schedules, and everyday plans.",
      te: "కుటుంబ సభ్యులు, సమయం మరియు మీ రోజువారీ పనుల గురించి మాట్లాడండి.",
      hi: "परिवार के लोगों, समय और रोज़ के कामों के बारे में बात करें।",
      ta: "குடும்பத்தினர், நேரம் மற்றும் தினசரி திட்டங்களைப் பற்றிப் பேசுங்கள்.",
      es: "Habla de tu familia, tus horarios y planes del día.",
      fr: "Parler de sa famille, de sa journée et de ses projets.",
    },
  },
  {
    id: "work",
    position: 6,
    levelCode: "A2",
    title: {
      en: "Work & polite conversations",
      te: "పని & మర్యాదపూర్వక మాటలు",
      hi: "काम और विनम्र बातचीत",
      ta: "வேலை & மரியாதையான உரையாடல்",
      es: "Trabajo y trato amable",
      fr: "Travail et échanges polis",
    },
    description: {
      en: "Ask for help, handle phone calls, and speak politely at work.",
      te: "సహాయం అడగడం, ఫోన్ మాట్లాడటం మరియు ఆఫీసులో మర్యాదగా సంభాషించడం.",
      hi: "मदद माँगना, फ़ोन पर बात करना और दफ़्तर में विनम्रता से बोलना।",
      ta: "உதவி கேட்பது, தொலைபேசி உரையாடல் மற்றும் அலுவலகப் பேச்சு.",
      es: "Pide ayuda, atiende llamadas y comunícate con claridad.",
      fr: "Demander de l'aide, téléphoner et échanger poliment au travail.",
    },
  },
];

export const LESSON_BLUEPRINTS: LessonBlueprint[] = [
  // ---- Category 1: Greetings ----
  {
    id: "greetings-1",
    categoryId: "greetings",
    position: 1,
    estimatedMinutes: 5,
    title: {
      en: "Hello, goodbye & thank you",
      te: "నమస్కారం, వీడ్కోలు & ధన్యవాదాలు",
      hi: "नमस्ते, अलविदा और धन्यवाद",
      ta: "வணக்கம், விடைபெறுதல் & நன்றி",
      es: "Hola, adiós y gracias",
      fr: "Bonjour, au revoir et merci",
    },
    description: {
      en: "The first five greetings you will use every single day.",
      te: "ప్రతిరోజూ అందరితో ఉపయోగించే మొదటి ఐదు ముఖ్యమైన పలకరింపులు.",
      hi: "हर दिन इस्तेमाल होने वाले पाँच सबसे ज़रूरी अभिवादन।",
      ta: "தினமும் பயன்படுத்தும் முதல் ஐந்து முக்கிய வாழ்த்துச் சொற்கள்.",
      es: "Los cinco saludos básicos que usarás todos los días.",
      fr: "Les cinq salutations essentielles de tous les jours.",
    },
    grammarNote: {
      en: "Use morning, afternoon, and evening greetings according to the time of day, and add 'please' or 'thank you' to sound warm and polite.",
      te: "ఉదయం పూట 'Good morning', రాత్రి 'Good night' అని సమయాన్ని బట్టి పలకరిస్తారు. మర్యాదగా మాట్లాడటానికి 'Please' (దయచేసి), 'Thank you' (ధన్యవాదాలు) వాడటం చాలా మంచిది.",
      hi: "समय के अनुसार सुबह 'Good morning' और रात में 'Good night' कहते हैं। विनम्र बातचीत के लिए 'Please' और 'Thank you' जोड़ना बहुत मददगार है।",
      ta: "நேரத்திற்கு ஏற்ப காலை, மாலை வாழ்த்துகளைப் பயன்படுத்துங்கள். 'Please' மற்றும் 'Thank you' சேர்ப்பது மரியாதையாக இருக்கும்.",
      es: "Adapta el saludo según la hora del día y añade expresiones de cortesía como «por favor» y «gracias».",
      fr: "Adaptez la salutation au moment de la journée et ajoutez « s'il vous plaît » ou « merci » pour rester poli.",
    },
    phrases: [
      {
        id: "g1-hello",
        text: { en: "Hello", te: "నమస్కారం", hi: "नमस्ते", ta: "வணக்கம்", es: "Hola", fr: "Bonjour" },
        phonetic: { enInTe: "హలో", enInHi: "हेलो", enInTa: "ஹலோ", teRoman: "Namaskaram", hiRoman: "Namaste", taRoman: "Vanakkam" },
        alt: { en: ["Hi", "Hello there"] },
      },
      {
        id: "g1-morning",
        text: { en: "Good morning", te: "శుభోదయం", hi: "सुप्रभात", ta: "காலை வணக்கம்", es: "Buenos días", fr: "Bonjour" },
        phonetic: { enInTe: "గుడ్ మార్నింగ్", enInHi: "गुड मॉर्निंग", enInTa: "குட் மார்னிங்", teRoman: "Shubhodayam", hiRoman: "Suprabhat", taRoman: "Kaalai vanakkam" },
      },
      {
        id: "g1-night",
        text: { en: "Good night", te: "శుభ రాత్రి", hi: "शुभ रात्रि", ta: "இனிய இரவு", es: "Buenas noches", fr: "Bonne nuit" },
        phonetic: { enInTe: "గుడ్ నైట్", enInHi: "गुड नाइट", enInTa: "குட் நைட்", teRoman: "Shubha ratri", hiRoman: "Shubh ratri", taRoman: "Iniya iravu" },
      },
      {
        id: "g1-thanks",
        text: { en: "Thank you", te: "ధన్యవాదాలు", hi: "धन्यवाद", ta: "நன்றி", es: "Gracias", fr: "Merci" },
        phonetic: { enInTe: "థాంక్యూ", enInHi: "थैंक यू", enInTa: "தேங்க் யூ", teRoman: "Dhanyavaadaalu", hiRoman: "Dhanyavaad", taRoman: "Nandri" },
        alt: { en: ["Thanks", "Thank you very much"] },
      },
      {
        id: "g1-bye",
        text: { en: "See you later", te: "మళ్ళీ కలుద్దాం", hi: "फिर मिलेंगे", ta: "பிறகு பார்க்கலாம்", es: "Hasta luego", fr: "À plus tard" },
        phonetic: { enInTe: "సీ యూ లేటర్", enInHi: "सी यू लेटर", enInTa: "சீ யூ லேட்டர்", teRoman: "Malli kaluddam", hiRoman: "Phir milenge", taRoman: "Piragu paarkkalaam" },
        alt: { en: ["Goodbye", "Bye", "See you soon"] },
      },
    ],
  },
  {
    id: "greetings-2",
    categoryId: "greetings",
    position: 2,
    estimatedMinutes: 5,
    title: {
      en: "Asking how someone is",
      te: "ఎలా ఉన్నారు అని అడగడం",
      hi: "हालचाल पूछना",
      ta: "நலம் விசாரித்தல்",
      es: "Preguntar cómo estás",
      fr: "Demander comment ça va",
    },
    description: {
      en: "Start a friendly conversation and answer naturally.",
      te: "స్నేహపూర్వకంగా పలకరించి, సహజంగా సమాధానం చెప్పడం నేర్చుకోండి.",
      hi: "दोस्ताना बातचीत शुरू करें और स्वाभाविक उत्तर दें।",
      ta: "நட்பாக உரையாடலைத் தொடங்கி இயல்பாகப் பதிலளிக்கவும்.",
      es: "Inicia una charla amable y responde con naturalidad.",
      fr: "Lancer une conversation amicale et répondre naturellement.",
    },
    grammarNote: {
      en: "After answering 'I am fine, thank you', it is polite to ask 'And you?' so the conversation flows naturally.",
      te: "'I am fine, thank you' (నేను బాగున్నాను, ధన్యవాదాలు) అని చెప్పిన తర్వాత 'And you?' (మరి మీరు?) అని అడగడం మర్యాదపూర్వకమైన సంభాషణ లక్షణం.",
      hi: "'I am fine, thank you' कहने के बाद 'And you?' पूछने से बातचीत सहज और विनम्र बनती है।",
      ta: "'நான் நலமாக இருக்கிறேன், நன்றி' என்று சொன்ன பிறகு 'நீங்கள் எப்படி இருக்கிறீர்கள்?' என்று கேட்பது நல்ல பழக்கம்.",
      es: "Después de decir que estás bien, añade «¿Y tú?» o «¿Y usted?» para continuar la conversación.",
      fr: "Après avoir répondu que vous allez bien, ajoutez « Et vous ? » pour entretenir l'échange.",
    },
    phrases: [
      {
        id: "g2-how",
        text: { en: "How are you?", te: "మీరు ఎలా ఉన్నారు?", hi: "आप कैसे हैं?", ta: "நீங்கள் எப்படி இருக்கிறீர்கள்?", es: "¿Cómo estás?", fr: "Comment allez-vous ?" },
        phonetic: { enInTe: "హౌ ఆర్ యూ?", enInHi: "हाउ आर यू?", enInTa: "ஹவ் ஆர் யூ?", teRoman: "Meeru ela unnaaru?", hiRoman: "Aap kaise hain?", taRoman: "Neengal eppadi irukkireergal?" },
      },
      {
        id: "g2-fine",
        text: { en: "I am fine, thank you", te: "నేను బాగున్నాను, ధన్యవాదాలు", hi: "मैं ठीक हूँ, धन्यवाद", ta: "நான் நலமாக இருக்கிறேன், நன்றி", es: "Estoy bien, gracias", fr: "Je vais bien, merci" },
        phonetic: { enInTe: "ఐ యామ్ ఫైన్, థాంక్యూ", enInHi: "आई एम फ़ाइन, थैंक यू", enInTa: "ஐ அம் ஃபைன், தேங்க் யூ", teRoman: "Nenu baagunnaanu, dhanyavaadaalu", hiRoman: "Main theek hoon, dhanyavaad", taRoman: "Naan nalamaaga irukkiren, nandri" },
        alt: { en: ["I'm fine, thank you", "I am good, thank you"] },
      },
      {
        id: "g2-andyou",
        text: { en: "And you?", te: "మరి మీరు?", hi: "और आप?", ta: "நீங்கள்?", es: "¿Y tú?", fr: "Et vous ?" },
        phonetic: { enInTe: "అండ్ యూ?", enInHi: "एंड यू?", enInTa: "அண்ட் யூ?", teRoman: "Mari meeru?", hiRoman: "Aur aap?", taRoman: "Neengal?" },
      },
      {
        id: "g2-please",
        text: { en: "Please", te: "దయచేసి", hi: "कृपया", ta: "தயவுசெய்து", es: "Por favor", fr: "S'il vous plaît" },
        phonetic: { enInTe: "ప్లీజ్", enInHi: "प्लीज़", enInTa: "ப்ளீஸ்", teRoman: "Dayachesi", hiRoman: "Kripaya", taRoman: "Dayavuseythu" },
      },
      {
        id: "g2-excuse",
        text: { en: "Excuse me", te: "క్షమించండి", hi: "माफ़ कीजिए", ta: "மன்னிக்கவும்", es: "Disculpe", fr: "Excusez-moi" },
        phonetic: { enInTe: "ఎక్స్‌క్యూజ్ మీ", enInHi: "एक्सक्यूज़ मी", enInTa: "எக்ஸ்க்யூஸ் மீ", teRoman: "Kshaminchandi", hiRoman: "Maaf keejiye", taRoman: "Mannikkavum" },
        alt: { en: ["Sorry", "Pardon me"] },
      },
    ],
  },

  // ---- Category 2: Introducing yourself ----
  {
    id: "intro-1",
    categoryId: "intro",
    position: 3,
    estimatedMinutes: 6,
    title: {
      en: "Saying your name & origin",
      te: "మీ పేరు & ఊరు చెప్పడం",
      hi: "अपना नाम और शहर बताना",
      ta: "பெயர் & ஊர் சொல்லுதல்",
      es: "Tu nombre y de dónde eres",
      fr: "Dire son nom et son origine",
    },
    description: {
      en: "Introduce yourself clearly when meeting someone new.",
      te: "కొత్తవారిని కలిసినప్పుడు మీ పేరు మరియు మీరు ఎక్కడి నుండి వచ్చారో చెప్పండి.",
      hi: "किसी नए व्यक्ति से मिलने पर अपना नाम और शहर बताएँ।",
      ta: "புதியவர்களைச் சந்திக்கும்போது உங்களைத் தெளிவாக அறிமுகப்படுத்துங்கள்.",
      es: "Preséntate con claridad al conocer a alguien.",
      fr: "Se présenter simplement lors d'une première rencontre.",
    },
    grammarNote: {
      en: "Use 'My name is ...' to introduce yourself and 'I am from ...' to share your city or country.",
      te: "మీ పేరు చెప్పడానికి 'My name is ...' (నా పేరు ...), మీ ఊరు లేదా దేశం చెప్పడానికి 'I am from ...' (నేను ... నుండి వచ్చాను) అని వాడతారు.",
      hi: "अपना नाम बताने के लिए 'My name is ...' और अपने शहर या देश के लिए 'I am from ...' का उपयोग करें।",
      ta: "பெயர் சொல்ல 'My name is ...' என்றும் ஊர் சொல்ல 'I am from ...' என்றும் பயன்படுத்துங்கள்.",
      es: "Usa «Me llamo…» para tu nombre y «Soy de…» para tu ciudad o país.",
      fr: "Utilisez « Je m'appelle… » pour votre nom et « Je viens de… » pour votre ville ou pays.",
    },
    phrases: [
      {
        id: "i1-askname",
        text: { en: "What is your name?", te: "మీ పేరు ఏమిటి?", hi: "आपका नाम क्या है?", ta: "உங்கள் பெயர் என்ன?", es: "¿Cómo te llamas?", fr: "Comment vous appelez-vous ?" },
        phonetic: { enInTe: "వాట్ ఈజ్ యువర్ నేమ్?", enInHi: "वाट इज़ योर नेम?", enInTa: "வாட் இஸ் யுவர் நேம்?", teRoman: "Mee peru emiti?", hiRoman: "Aapka naam kya hai?", taRoman: "Ungal peyar enna?" },
      },
      {
        id: "i1-myname",
        text: { en: "My name is Sai", te: "నా పేరు సాయి", hi: "मेरा नाम साई है", ta: "என் பெயர் சாய்", es: "Me llamo Sai", fr: "Je m'appelle Sai" },
        phonetic: { enInTe: "మై నేమ్ ఈజ్ సాయి", enInHi: "माई नेम इज़ साई", enInTa: "மை நேம் இஸ் சாய்", teRoman: "Naa peru Sai", hiRoman: "Mera naam Sai hai", taRoman: "En peyar Sai" },
      },
      {
        id: "i1-from",
        text: { en: "I am from India", te: "నేను భారతదేశం నుండి వచ్చాను", hi: "मैं भारत से हूँ", ta: "நான் இந்தியாவில் இருந்து வருகிறேன்", es: "Soy de la India", fr: "Je viens d'Inde" },
        phonetic: { enInTe: "ఐ యామ్ ఫ్రమ్ ఇండియా", enInHi: "आई एम फ़्रॉम इंडिया", enInTa: "ஐ அம் ஃப்ரம் இந்தியா", teRoman: "Nenu Bhaaratadesham nundi vachaanu", hiRoman: "Main Bhaarat se hoon", taRoman: "Naan Indiaavil irunthu varugiren" },
      },
      {
        id: "i1-where",
        text: { en: "Where are you from?", te: "మీరు ఎక్కడి నుండి వచ్చారు?", hi: "आप कहाँ से हैं?", ta: "நீங்கள் எங்கிருந்து வருகிறீர்கள்?", es: "¿De dónde eres?", fr: "D'où venez-vous ?" },
        phonetic: { enInTe: "వేర్ ఆర్ యూ ఫ్రమ్?", enInHi: "वेयर आर यू फ़्रॉम?", enInTa: "வேர் ஆர் யூ ஃப்ரம்?", teRoman: "Meeru ekkadi nundi vachaaru?", hiRoman: "Aap kahaan se hain?", taRoman: "Neengal engirunthu varugireergal?" },
      },
      {
        id: "i1-nice",
        text: { en: "Nice to meet you", te: "మిమ్మల్ని కలవడం ఆనందంగా ఉంది", hi: "आपसे मिलकर खुशी हुई", ta: "உங்களைச் சந்தித்ததில் மகிழ்ச்சி", es: "Mucho gusto", fr: "Enchanté" },
        phonetic: { enInTe: "నైస్ టు మీట్ యూ", enInHi: "नाइस टू मीट यू", enInTa: "நைஸ் டு மீட் யூ", teRoman: "Mimmalni kalavadam aanandamgaa undi", hiRoman: "Aapse milkar khushi hui", taRoman: "Ungalai santhiththathil magizhchi" },
      },
    ],
  },
  {
    id: "intro-2",
    categoryId: "intro",
    position: 4,
    estimatedMinutes: 6,
    title: {
      en: "Work, study & languages",
      te: "పని, చదువు & భాషలు",
      hi: "काम, पढ़ाई और भाषाएँ",
      ta: "வேலை, படிப்பு & மொழிகள்",
      es: "Trabajo, estudios e idiomas",
      fr: "Travail, études et langues",
    },
    description: {
      en: "Say what you study or do and which languages you speak.",
      te: "మీరు ఏమి చదువుతున్నారో, ఏ భాషలు మాట్లాడతారో చెప్పడం నేర్చుకోండి.",
      hi: "बताएँ कि आप क्या करते हैं और कौन सी भाषाएँ बोलते हैं।",
      ta: "நீங்கள் என்ன செய்கிறீர்கள், என்ன மொழி பேசுகிறீர்கள் எனச் சொல்லுங்கள்.",
      es: "Di a qué te dedicas y qué idiomas hablas.",
      fr: "Dire ce que vous faites et quelles langues vous parlez.",
    },
    grammarNote: {
      en: "Combine 'I speak ...' and 'I am learning ...' to tell people what you already know and what you are practicing.",
      te: "మీకు వచ్చిన భాష గురించి 'I speak ...' (నేను ... మాట్లాడతాను) అని, ఇప్పుడు నేర్చుకుంటున్న భాష గురించి 'I am learning ...' (నేను ... నేర్చుకుంటున్నాను) అని చెప్పండి.",
      hi: "जो भाषा आप जानते हैं उसके लिए 'I speak ...' और जो सीख रहे हैं उसके लिए 'I am learning ...' कहें।",
      ta: "தெரிந்த மொழிக்கு 'I speak ...' என்றும் கற்கும் மொழிக்கு 'I am learning ...' என்றும் சொல்லுங்கள்.",
      es: "Usa «Hablo…» para tus idiomas y «Estoy aprendiendo…» para el que practicas ahora.",
      fr: "Dites « Je parle… » pour vos langues et « J'apprends… » pour celle que vous étudiez.",
    },
    phrases: [
      {
        id: "i2-student",
        text: { en: "I am a student", te: "నేను విద్యార్థిని", hi: "मैं एक छात्र हूँ", ta: "நான் ஒரு மாணவன்", es: "Soy estudiante", fr: "Je suis étudiant" },
        phonetic: { enInTe: "ఐ యామ్ ఎ స్టూడెంట్", enInHi: "आई एम अ स्टूडेंट", enInTa: "ஐ அம் அ ஸ்டூடண்ட்", teRoman: "Nenu vidyaarthini", hiRoman: "Main ek chhatra hoon", taRoman: "Naan oru maanavan" },
      },
      {
        id: "i2-speak",
        text: { en: "I speak Telugu", te: "నేను తెలుగు మాట్లాడతాను", hi: "मैं तेलुगु बोलता हूँ", ta: "நான் தெலுங்கு பேசுவேன்", es: "Hablo telugu", fr: "Je parle télougou" },
        phonetic: { enInTe: "ఐ స్పీక్ తెలుగు", enInHi: "आई स्पीक तेलुगु", enInTa: "ஐ ஸ்பீக் தெலுங்கு", teRoman: "Nenu Telugu maatlaadataanu", hiRoman: "Main Telugu bolta hoon", taRoman: "Naan Telugu pesuven" },
      },
      {
        id: "i2-learning",
        text: { en: "I am learning English", te: "నేను ఇంగ్లీష్ నేర్చుకుంటున్నాను", hi: "मैं अंग्रेज़ी सीख रहा हूँ", ta: "நான் ஆங்கிலம் கற்கிறேன்", es: "Estoy aprendiendo inglés", fr: "J'apprends l'anglais" },
        phonetic: { enInTe: "ఐ యామ్ లెర్నింగ్ ఇంగ్లీష్", enInHi: "आई एम लर्निंग इंग्लिश", enInTa: "ஐ அம் லேர்னிங் இங்கிலீஷ்", teRoman: "Nenu English nerchukuntunnaanu", hiRoman: "Main Angrezi seekh raha hoon", taRoman: "Naan Aangilam karkiren" },
      },
      {
        id: "i2-slowly",
        text: { en: "Please speak slowly", te: "దయచేసి నెమ్మదిగా మాట్లాడండి", hi: "कृपया धीरे बोलिए", ta: "தயவுசெய்து மெதுவாகப் பேசுங்கள்", es: "Por favor habla despacio", fr: "Parlez lentement s'il vous plaît" },
        phonetic: { enInTe: "ప్లీజ్ స్పీక్ స్లోలీ", enInHi: "प्लीज़ स्पीक स्लोली", enInTa: "ப்ளீஸ் ஸ்பீக் ஸ்லோலி", teRoman: "Dayachesi nemmadigaa maatlaadandi", hiRoman: "Kripaya dheere boliye", taRoman: "Dayavuseythu methuvaaga pesungal" },
      },
      {
        id: "i2-understand",
        text: { en: "I understand", te: "నాకు అర్థమైంది", hi: "मुझे समझ आ गया", ta: "எனக்குப் புரிந்தது", es: "Entiendo", fr: "Je comprends" },
        phonetic: { enInTe: "ఐ అండర్‌స్టాండ్", enInHi: "आई अंडरस्टैंड", enInTa: "ஐ அண்டர்ஸ்டாண்ட்", teRoman: "Naaku arthamaindi", hiRoman: "Mujhe samajh aa gaya", taRoman: "Enakku purinthathu" },
      },
    ],
  },

  // ---- Category 3: Food & dining ----
  {
    id: "food-1",
    categoryId: "food",
    position: 5,
    estimatedMinutes: 6,
    title: {
      en: "Ordering drinks & snacks",
      te: "టీ, కాఫీ & నీళ్ళు ఆర్డర్ చేయడం",
      hi: "चाय, कॉफ़ी और नाश्ता ऑर्डर करना",
      ta: "பானங்கள் & சிற்றுண்டி ஆர்டர்",
      es: "Pedir bebidas y algo de comer",
      fr: "Commander boissons et en-cas",
    },
    description: {
      en: "Ask politely for water, tea, coffee, or a quick snack.",
      te: "హోటల్ లేదా కేఫ్‌లో మర్యాదగా నీళ్ళు, టీ, కాఫీ అడగడం నేర్చుకోండి.",
      hi: "कैफ़े में विनम्रता से पानी, चाय या कॉफ़ी माँगें।",
      ta: "உணவகத்தில் மரியாதையாகத் தண்ணீர், தேநீர், காபி கேளுங்கள்.",
      es: "Pide agua, té o café con educación en una cafetería.",
      fr: "Demander poliment de l'eau, un thé ou un café.",
    },
    grammarNote: {
      en: "'I would like ...' is much more polite than 'I want ...' when ordering food or drinks.",
      te: "హోటల్‌లో ఏదైనా ఆర్డర్ చేసేటప్పుడు 'I want' (నాకు కావాలి) కంటే 'I would like ... please' (దయచేసి నాకు ... కావాలి) అని చెప్పడం చాలా మర్యాదగా ఉంటుంది.",
      hi: "ऑर्डर करते समय 'I want' से ज़्यादा विनम्र 'I would like ... please' होता है।",
      ta: "ஆர்டர் செய்யும்போது 'I want' என்பதைவிட 'I would like ... please' என்பது மிகவும் மரியாதையானது.",
      es: "En una cafetería suena mucho más amable decir «Quisiera…» que «Quiero…».",
      fr: "Au café, « Je voudrais… » est beaucoup plus poli que « Je veux… ».",
    },
    phrases: [
      {
        id: "f1-water",
        text: { en: "Water, please", te: "దయచేసి నీళ్ళు ఇవ్వండి", hi: "कृपया पानी दीजिए", ta: "தயவுசெய்து தண்ணீர் கொடுங்கள்", es: "Agua, por favor", fr: "De l'eau, s'il vous plaît" },
        phonetic: { enInTe: "వాటర్, ప్లీజ్", enInHi: "वॉटर, प्लीज़", enInTa: "வாட்டர், ப்ளீஸ்", teRoman: "Dayachesi neellu ivvandi", hiRoman: "Kripaya paani deejiye", taRoman: "Dayavuseythu thanneer kodungal" },
      },
      {
        id: "f1-tea",
        text: { en: "I would like a tea", te: "నాకు ఒక టీ కావాలి", hi: "मुझे एक चाय चाहिए", ta: "எனக்கு ஒரு தேநீர் வேண்டும்", es: "Quisiera un té", fr: "Je voudrais un thé" },
        phonetic: { enInTe: "ఐ వుడ్ లైక్ ఎ టీ", enInHi: "आई वुड लाइक अ टी", enInTa: "ஐ வுட் லைக் அ டீ", teRoman: "Naaku oka tea kaavaali", hiRoman: "Mujhe ek chai chahiye", taRoman: "Enakku oru theneer vendum" },
      },
      {
        id: "f1-coffee",
        text: { en: "One coffee, please", te: "ఒక కాఫీ ఇవ్వండి", hi: "एक कॉफ़ी दीजिए", ta: "ஒரு காபி கொடுங்கள்", es: "Un café, por favor", fr: "Un café, s'il vous plaît" },
        phonetic: { enInTe: "వన్ కాఫీ, ప్లీజ్", enInHi: "वन कॉफ़ी, प्लीज़", enInTa: "ஒன் காபி, ப்ளீஸ்", teRoman: "Oka coffee ivvandi", hiRoman: "Ek coffee deejiye", taRoman: "Oru coffee kodungal" },
      },
      {
        id: "f1-hungry",
        text: { en: "I am hungry", te: "నాకు ఆకలిగా ఉంది", hi: "मुझे भूख लगी है", ta: "எனக்குப் பசிக்கிறது", es: "Tengo hambre", fr: "J'ai faim" },
        phonetic: { enInTe: "ఐ యామ్ హంగ్రీ", enInHi: "आई एम हंग्री", enInTa: "ஐ அம் ஹங்க்ரி", teRoman: "Naaku aakaligaa undi", hiRoman: "Mujhe bhookh lagi hai", taRoman: "Enakku pasikkirathu" },
      },
      {
        id: "f1-tasty",
        text: { en: "The food is delicious", te: "భోజనం చాలా రుచిగా ఉంది", hi: "खाना बहुत स्वादिष्ट है", ta: "உணவு மிகவும் சுவையாக உள்ளது", es: "La comida está deliciosa", fr: "Le repas est délicieux" },
        phonetic: { enInTe: "ద ఫుడ్ ఈజ్ డెలిషియస్", enInHi: "द फ़ूड इज़ डिलीशियस", enInTa: "த ஃபுட் இஸ் டெலிஷியஸ்", teRoman: "Bhojanam chaalaa ruchigaa undi", hiRoman: "Khaana bahut svaadisht hai", taRoman: "Unavu migavum suvaiyaaga ullathu" },
      },
    ],
  },
  {
    id: "food-2",
    categoryId: "food",
    position: 6,
    estimatedMinutes: 6,
    title: {
      en: "At the restaurant & paying",
      te: "రెస్టారెంట్‌లో మెనూ & బిల్లు",
      hi: "रेस्तराँ में मेन्यू और बिल",
      ta: "உணவகத்தில் மெனு & பில்",
      es: "En el restaurante y la cuenta",
      fr: "Au restaurant et l'addition",
    },
    description: {
      en: "Ask for the menu, check prices, and pay smoothly.",
      te: "మెనూ అడగడం, ధర తెలుసుకోవడం మరియు బిల్లు చెల్లించడం నేర్చుకోండి.",
      hi: "मेन्यू माँगना, कीमत पूछना और बिल चुकाना सीखें।",
      ta: "மெனு கேட்பது, விலை அறிவது மற்றும் பில் செலுத்துவது.",
      es: "Pide la carta, pregunta el precio y solicita la cuenta.",
      fr: "Demander la carte, connaître le prix et régler l'addition.",
    },
    grammarNote: {
      en: "'How much is this?' works in restaurants, shops, and markets everywhere.",
      te: "'How much is this?' (దీని ధర ఎంత?) అనే ప్రశ్న హోటల్స్, దుకాణాలు మరియు మార్కెట్‌లో ఎక్కడైనా ఉపయోగపడుతుంది.",
      hi: "'How much is this?' रेस्तराँ, दुकान और बाज़ार हर जगह काम आता है।",
      ta: "'How much is this?' என்பதை உணவகம், கடை, சந்தை என எங்கும் பயன்படுத்தலாம்.",
      es: "«¿Cuánto cuesta esto?» te sirve tanto en tiendas como en restaurantes.",
      fr: "« Combien coûte ceci ? » est utile dans tous les magasins et restaurants.",
    },
    phrases: [
      {
        id: "f2-menu",
        text: { en: "Can I see the menu?", te: "నేను మెనూ చూడవచ్చా?", hi: "क्या मैं मेन्यू देख सकता हूँ?", ta: "மெனுவைப் பார்க்கலாமா?", es: "¿Puedo ver el menú?", fr: "Puis-je voir le menu ?" },
        phonetic: { enInTe: "క్యాన్ ఐ సీ ద మెనూ?", enInHi: "कैन आई सी द मेन्यू?", enInTa: "கேன் ஐ சீ த மெனு?", teRoman: "Nenu menu choodavachhaa?", hiRoman: "Kya main menu dekh sakta hoon?", taRoman: "Menuvai paarkkalaamaa?" },
      },
      {
        id: "f2-veg",
        text: { en: "I eat vegetarian food", te: "నేను శాకాహారం తింటాను", hi: "मैं शाकाहारी खाना खाता हूँ", ta: "நான் சைவ உணவு சாப்பிடுவேன்", es: "Como comida vegetariana", fr: "Je mange végétarien" },
        phonetic: { enInTe: "ఐ ఈట్ వెజిటేరియన్ ఫుడ్", enInHi: "आई ईट वेजिटेरियन फ़ूड", enInTa: "ஐ ஈட் வெஜிடேரியன் ஃபுட்", teRoman: "Nenu shaakaahaaram tintaannu", hiRoman: "Main shaakaahaari khaana khaata hoon", taRoman: "Naan saiva unavu saappiduven" },
      },
      {
        id: "f2-howmuch",
        text: { en: "How much is this?", te: "దీని ధర ఎంత?", hi: "यह कितने का है?", ta: "இதன் விலை என்ன?", es: "¿Cuánto cuesta esto?", fr: "Combien coûte ceci ?" },
        phonetic: { enInTe: "హౌ మచ్ ఈజ్ దిస్?", enInHi: "हाउ मच इज़ दिस?", enInTa: "ஹவ் மச் இஸ் திஸ்?", teRoman: "Deeni dhara enta?", hiRoman: "Yah kitne ka hai?", taRoman: "Ithan vilai enna?" },
      },
      {
        id: "f2-bill",
        text: { en: "The bill, please", te: "దయచేసి బిల్లు ఇవ్వండి", hi: "कृपया बिल दीजिए", ta: "தயவுசெய்து பில் கொடுங்கள்", es: "La cuenta, por favor", fr: "L'addition, s'il vous plaît" },
        phonetic: { enInTe: "ద బిల్, ప్లీజ్", enInHi: "द बिल, प्लीज़", enInTa: "த பில், ப்ளீஸ்", teRoman: "Dayachesi bill ivvandi", hiRoman: "Kripaya bill deejiye", taRoman: "Dayavuseythu bill kodungal" },
      },
      {
        id: "f2-spicy",
        text: { en: "Not too spicy, please", te: "కారం ఎక్కువ వద్దు", hi: "ज़्यादा तीखा नहीं, कृपया", ta: "அதிக காரம் வேண்டாம்", es: "No muy picante, por favor", fr: "Pas trop épicé, s'il vous plaît" },
        phonetic: { enInTe: "నాట్ టూ స్పైసీ, ప్లీజ్", enInHi: "नॉट टू स्पाइसी, प्लीज़", enInTa: "நாட் டூ ஸ்பைசி, ப்ளீஸ்", teRoman: "Kaaram ekkuva vaddu", hiRoman: "Zyaada teekha nahin, kripaya", taRoman: "Athiga kaaram vendaam" },
      },
    ],
  },

  // ---- Category 4: Travel & directions ----
  {
    id: "travel-1",
    categoryId: "travel",
    position: 7,
    estimatedMinutes: 6,
    title: {
      en: "Asking where places are",
      te: "దారి అడగడం",
      hi: "रास्ता पूछना",
      ta: "வழி கேட்பது",
      es: "Preguntar por lugares",
      fr: "Demander où se trouve un lieu",
    },
    description: {
      en: "Ask for directions and understand left, right, and straight ahead.",
      te: "స్టేషన్ ఎక్కడ ఉందో అడగడం మరియు ఎడమ, కుడి, నేరుగా వెళ్ళడం అర్థం చేసుకోండి.",
      hi: "स्टेशन का रास्ता पूछें और बाएँ, दाएँ, सीधे समझें।",
      ta: "நிலையம் எங்கே எனக் கேட்டு இடது, வலது, நேராக என்பதைப் புரிந்துகொள்ளுங்கள்.",
      es: "Pregunta direcciones y entiende izquierda, derecha y recto.",
      fr: "Demander son chemin et comprendre gauche, droite et tout droit.",
    },
    grammarNote: {
      en: "Start with 'Excuse me, where is ...?' to politely get a stranger's attention before asking directions.",
      te: "కొత్త ప్రదేశంలో దారి అడిగే ముందు 'Excuse me, where is ...?' (క్షమించండి, ... ఎక్కడ ఉంది?) అని అడగడం ఉత్తమ పద్ధతి.",
      hi: "रास्ता पूछने से पहले 'Excuse me, where is ...?' कहना सबसे विनम्र तरीका है।",
      ta: "வழி கேட்கும்போது முதலில் 'Excuse me, where is ...?' என்று கேளுங்கள்.",
      es: "Empieza con «Disculpe, ¿dónde está…?» antes de preguntar por una dirección.",
      fr: "Commencez par « Excusez-moi, où est… ? » pour aborder quelqu'un poliment.",
    },
    phrases: [
      {
        id: "t1-station",
        text: { en: "Where is the train station?", te: "రైల్వే స్టేషన్ ఎక్కడ ఉంది?", hi: "रेलवे स्टेशन कहाँ है?", ta: "ரயில் நிலையம் எங்கே உள்ளது?", es: "¿Dónde está la estación de tren?", fr: "Où est la gare ?" },
        phonetic: { enInTe: "వేర్ ఈజ్ ద ట్రైన్ స్టేషన్?", enInHi: "वेयर इज़ द ट्रेन स्टेशन?", enInTa: "வேர் இஸ் த ட்ரெயின் ஸ்டேஷன்?", teRoman: "Railway station ekkada undi?", hiRoman: "Railway station kahaan hai?", taRoman: "Rail nilaiyam enge ullathu?" },
      },
      {
        id: "t1-left",
        text: { en: "Turn left", te: "ఎడమ వైపు తిరగండి", hi: "बाएँ मुड़िए", ta: "இடதுபுறம் திரும்புங்கள்", es: "Gira a la izquierda", fr: "Tournez à gauche" },
        phonetic: { enInTe: "టర్న్ లెఫ్ట్", enInHi: "टर्न लेफ़्ट", enInTa: "டர்ன் லெஃப்ட்", teRoman: "Edama vaipu tiragandi", hiRoman: "Baayein mudiye", taRoman: "Idathupuram thirumbungal" },
      },
      {
        id: "t1-right",
        text: { en: "Turn right", te: "కుడి వైపు తిరగండి", hi: "दाएँ मुड़िए", ta: "வலதுபுறம் திரும்புங்கள்", es: "Gira a la derecha", fr: "Tournez à droite" },
        phonetic: { enInTe: "టర్న్ రైట్", enInHi: "टर्न राइट", enInTa: "டர்ன் ரைட்", teRoman: "Kudi vaipu tiragandi", hiRoman: "Daayein mudiye", taRoman: "Valathupuram thirumbungal" },
      },
      {
        id: "t1-straight",
        text: { en: "Go straight ahead", te: "నేరుగా వెళ్ళండి", hi: "सीधे आगे जाइए", ta: "நேராகச் செல்லுங்கள்", es: "Sigue todo recto", fr: "Allez tout droit" },
        phonetic: { enInTe: "గో స్ట్రెయిట్ అహెడ్", enInHi: "गो स्ट्रेट अहेड", enInTa: "கோ ஸ்ட்ரெயிட் அஹெட்", teRoman: "Nerugaa vellandi", hiRoman: "Seedhe aage jaaiye", taRoman: "Neraaga sellungal" },
      },
      {
        id: "t1-near",
        text: { en: "Is it near here?", te: "అది ఇక్కడికి దగ్గరలోనే ఉందా?", hi: "क्या यह यहाँ से पास है?", ta: "அது இங்கே பக்கத்தில் உள்ளதா?", es: "¿Está cerca de aquí?", fr: "Est-ce près d'ici ?" },
        phonetic: { enInTe: "ఈజ్ ఇట్ నియర్ హియర్?", enInHi: "इज़ इट नियर हियर?", enInTa: "இஸ் இட் நியர் ஹியர்?", teRoman: "Adi ikkadiki daggaralone undaa?", hiRoman: "Kya yah yahaan se paas hai?", taRoman: "Athu inge pakkaththil ullathaa?" },
      },
    ],
  },
  {
    id: "travel-2",
    categoryId: "travel",
    position: 8,
    estimatedMinutes: 6,
    title: {
      en: "Tickets, buses & time",
      te: "టికెట్లు, బస్సు & సమయం",
      hi: "टिकट, बस और समय",
      ta: "டிக்கெட், பேருந்து & நேரம்",
      es: "Billetes, autobús y hora",
      fr: "Billets, bus et horaires",
    },
    description: {
      en: "Buy tickets, check departure times, and confirm your stop.",
      te: "టికెట్ కొనడం, సమయం అడగడం మరియు మీ స్టాప్ తెలుసుకోవడం నేర్చుకోండి.",
      hi: "टिकट खरीदना, समय पूछना और अपना स्टॉप जानना सीखें।",
      ta: "டிக்கெட் வாங்குவது, நேரம் கேட்பது மற்றும் உங்கள் நிறுத்தத்தை அறிவது.",
      es: "Compra billetes, pregunta la hora y confirma tu parada.",
      fr: "Acheter un billet, demander l'heure et vérifier son arrêt.",
    },
    grammarNote: {
      en: "Use 'What time does the bus leave?' or 'One ticket to ...' whenever you travel by bus or train.",
      te: "బస్సు లేదా రైలు సమయం తెలుసుకోవడానికి 'What time ...?' (ఎన్ని గంటలకు...?) అని, టికెట్ కోసం 'One ticket to ...' అని అడగండి.",
      hi: "बस या ट्रेन का समय पूछने के लिए 'What time ...?' और टिकट के लिए 'One ticket to ...' बोलें।",
      ta: "நேரத்தைக் கேட்க 'What time ...?' என்றும் டிக்கெட் வாங்க 'One ticket to ...' என்றும் சொல்லுங்கள்.",
      es: "Usa «¿A qué hora sale…?» para horarios de transporte.",
      fr: "Utilisez « À quelle heure part… ? » pour vérifier les départs.",
    },
    phrases: [
      {
        id: "t2-ticket",
        text: { en: "One ticket, please", te: "ఒక టికెట్ ఇవ్వండి", hi: "एक टिकट दीजिए", ta: "ஒரு டிக்கெட் கொடுங்கள்", es: "Un billete, por favor", fr: "Un billet, s'il vous plaît" },
        phonetic: { enInTe: "వన్ టికెట్, ప్లీజ్", enInHi: "वन टिकट, प्लीज़", enInTa: "ஒன் டிக்கெட், ப்ளீஸ்", teRoman: "Oka ticket ivvandi", hiRoman: "Ek ticket deejiye", taRoman: "Oru ticket kodungal" },
      },
      {
        id: "t2-time",
        text: { en: "What time is it?", te: "ఇప్పుడు సమయం ఎంత?", hi: "अभी क्या समय हुआ है?", ta: "இப்போது மணி என்ன?", es: "¿Qué hora es?", fr: "Quelle heure est-il ?" },
        phonetic: { enInTe: "వాట్ టైమ్ ఈజ్ ఇట్?", enInHi: "वाट टाइम इज़ इट?", enInTa: "வாட் டைம் இஸ் இட்?", teRoman: "Ippudu samayam enta?", hiRoman: "Abhi kya samay hua hai?", taRoman: "Ippothu mani enna?" },
      },
      {
        id: "t2-bus",
        text: { en: "When does the bus leave?", te: "బస్సు ఎప్పుడు బయలుదేరుతుంది?", hi: "बस कब छूटेगी?", ta: "பேருந்து எப்போது புறப்படும்?", es: "¿Cuándo sale el autobús?", fr: "Quand part le bus ?" },
        phonetic: { enInTe: "వెన్ డజ్ ద బస్ లీవ్?", enInHi: "वेन डज़ द बस लीव?", enInTa: "வென் டஸ் த பஸ் லீவ்?", teRoman: "Bus eppudu bayaluderutundi?", hiRoman: "Bus kab chhootegi?", taRoman: "Perunthu eppothu purappadum?" },
      },
      {
        id: "t2-stop",
        text: { en: "Stop here, please", te: "దయచేసి ఇక్కడ ఆపండి", hi: "कृपया यहाँ रोकिए", ta: "தயவுசெய்து இங்கே நிறுத்துங்கள்", es: "Pare aquí, por favor", fr: "Arrêtez-vous ici, s'il vous plaît" },
        phonetic: { enInTe: "స్టాప్ హియర్, ప్లీజ్", enInHi: "स्टॉप हियर, प्लीज़", enInTa: "ஸ்டாப் ஹியர், ப்ளீஸ்", teRoman: "Dayachesi ikkada aapandi", hiRoman: "Kripaya yahaan rokiye", taRoman: "Dayavuseythu inge niruththungal" },
      },
      {
        id: "t2-airport",
        text: { en: "I need to go to the airport", te: "నేను విమానాశ్రయానికి వెళ్ళాలి", hi: "मुझे हवाई अड्डे जाना है", ta: "நான் விமான நிலையத்திற்குச் செல்ல வேண்டும்", es: "Necesito ir al aeropuerto", fr: "Je dois aller à l'aéroport" },
        phonetic: { enInTe: "ఐ నీడ్ టు గో టు ద ఎయిర్‌పోర్ట్", enInHi: "आई नीड टू गो टू द एयरपोर्ट", enInTa: "ஐ நீட் டு கோ டு த ஏர்போர்ட்", teRoman: "Nenu vimaanaashrayaaniki vellaali", hiRoman: "Mujhe havaai adde jaana hai", taRoman: "Naan vimaana nilaiyaththirkku sella vendum" },
      },
    ],
  },

  // ---- Category 5: Family & daily life ----
  {
    id: "daily-1",
    categoryId: "daily",
    position: 9,
    estimatedMinutes: 6,
    title: {
      en: "Talking about family",
      te: "కుటుంబం గురించి మాట్లాడటం",
      hi: "परिवार के बारे में बात करना",
      ta: "குடும்பத்தைப் பற்றிப் பேசுதல்",
      es: "Hablar de tu familia",
      fr: "Parler de sa famille",
    },
    description: {
      en: "Introduce your family members and talk about home.",
      te: "అమ్మ, నాన్న, సోదరుడు, స్నేహితుల గురించి సహజంగా చెప్పండి.",
      hi: "माँ, पिताजी, भाई-बहन और दोस्तों के बारे में बात करें।",
      ta: "அம்மா, அப்பா, சகோதரர் மற்றும் நண்பர்களைப் பற்றிப் பேசுங்கள்.",
      es: "Presenta a tu familia y habla sobre tu hogar.",
      fr: "Présenter ses proches et parler de sa maison.",
    },
    grammarNote: {
      en: "Use 'This is my ...' when introducing a family member or friend who is right next to you.",
      te: "మీ పక్కన ఉన్న కుటుంబ సభ్యులను లేదా స్నేహితులను పరిచయం చేయడానికి 'This is my ...' (ఈయన నా ... / ఈమె నా ...) అని వాడతారు.",
      hi: "अपने साथ खड़े परिवार के सदस्य या दोस्त का परिचय देने के लिए 'This is my ...' कहें।",
      ta: "உங்கள் அருகில் இருப்பவரை அறிமுகப்படுத்த 'This is my ...' என்று சொல்லுங்கள்.",
      es: "Usa «Este es mi…» o «Esta es mi…» para presentar a alguien cercano.",
      fr: "Dites « Voici mon… » ou « Voici ma… » pour présenter un proche.",
    },
    phrases: [
      {
        id: "d1-family",
        text: { en: "I love my family", te: "నాకు నా కుటుంబం అంటే చాలా ఇష్టం", hi: "मुझे अपने परिवार से प्यार है", ta: "எனக்கு என் குடும்பம் மிகவும் பிடிக்கும்", es: "Quiero mucho a mi familia", fr: "J'aime ma famille" },
        phonetic: { enInTe: "ఐ లవ్ మై ఫ్యామిలీ", enInHi: "आई लव माई फ़ैमिली", enInTa: "ஐ லவ் மை ஃபேமிலி", teRoman: "Naaku naa kutumbam ante chaalaa ishtam", hiRoman: "Mujhe apne parivaar se pyaar hai", taRoman: "Enakku en kudumbam migavum pidikkum" },
      },
      {
        id: "d1-mother",
        text: { en: "This is my mother", te: "ఈమె మా అమ్మ", hi: "यह मेरी माँ हैं", ta: "இவர் என் அம்மா", es: "Ella es mi madre", fr: "Voici ma mère" },
        phonetic: { enInTe: "దిస్ ఈజ్ మై మదర్", enInHi: "दिस इज़ माई मदर", enInTa: "திஸ் இஸ் மை மதர்", teRoman: "Eeme maa amma", hiRoman: "Yah meri maa hain", taRoman: "Ivar en ammaa" },
      },
      {
        id: "d1-friend",
        text: { en: "He is my friend", te: "అతను నా స్నేహితుడు", hi: "वह मेरा दोस्त है", ta: "அவர் என் நண்பர்", es: "Él es mi amigo", fr: "C'est mon ami" },
        phonetic: { enInTe: "హీ ఈజ్ మై ఫ్రెండ్", enInHi: "ही इज़ माई फ़्रेंड", enInTa: "ஹீ இஸ் மை ஃப்ரெண்ட்", teRoman: "Atanu naa snehitudu", hiRoman: "Vah mera dost hai", taRoman: "Avar en nanbar" },
      },
      {
        id: "d1-home",
        text: { en: "I am going home", te: "నేను ఇంటికి వెళ్తున్నాను", hi: "मैं घर जा रहा हूँ", ta: "நான் வீட்டிற்குப் போகிறேன்", es: "Voy a casa", fr: "Je rentre à la maison" },
        phonetic: { enInTe: "ఐ యామ్ గోయింగ్ హోమ్", enInHi: "आई एम गोइंग होम", enInTa: "ஐ அம் கோயிங் ஹோம்", teRoman: "Nenu intiki veltunnaanu", hiRoman: "Main ghar jaa raha hoon", taRoman: "Naan veettirkku pogiren" },
      },
      {
        id: "d1-welcome",
        text: { en: "Welcome to our home", te: "మా ఇంటికి స్వాగతం", hi: "हमारे घर में आपका स्वागत है", ta: "எங்கள் வீட்டிற்கு வருக", es: "Bienvenido a nuestra casa", fr: "Bienvenue chez nous" },
        phonetic: { enInTe: "వెల్‌కమ్ టు అవర్ హోమ్", enInHi: "वेलकम टू आवर होम", enInTa: "வெல்கம் டு அவர் ஹோம்", teRoman: "Maa intiki swaagatam", hiRoman: "Hamaare ghar mein aapka svaagat hai", taRoman: "Engal veettirkku varuga" },
      },
    ],
  },
  {
    id: "daily-2",
    categoryId: "daily",
    position: 10,
    estimatedMinutes: 6,
    title: {
      en: "Daily routine & simple plans",
      te: "రోజువారీ పనులు & ప్రణాళికలు",
      hi: "रोज़ की दिनचर्या और योजनाएँ",
      ta: "தினசரி வழக்கமும் திட்டங்களும்",
      es: "Rutina diaria y planes",
      fr: "Routine et projets du jour",
    },
    description: {
      en: "Describe your morning, work day, and plans for tomorrow.",
      te: "ఉదయం లేవడం నుండి రేపటి పనుల వరకు సులభంగా చెప్పండి.",
      hi: "सुबह उठने से लेकर कल की योजना तक आसानी से बताएँ।",
      ta: "காலை எழுவது முதல் நாளைய திட்டம் வரை எளிதாகப் பேசுங்கள்.",
      es: "Cuenta tu día a día y tus planes para mañana.",
      fr: "Décrire sa journée et parler de ses projets pour demain.",
    },
    grammarNote: {
      en: "Use 'every day' for habits and 'tomorrow' when talking about future plans.",
      te: "రోజూ చేసే పనులకు 'every day' (ప్రతిరోజూ), రేపు చేసే పనులకు 'tomorrow' (రేపు) అని వాక్యం చివర చేరుస్తారు.",
      hi: "रोज़ की आदतों के लिए 'every day' और आने वाले कल के लिए 'tomorrow' जोड़ें।",
      ta: "தினசரி பழக்கத்திற்கு 'every day' என்றும் நாளைக்கு 'tomorrow' என்றும் சேருங்கள்.",
      es: "Usa «todos los días» para rutinas y «mañana» para planes cercanos.",
      fr: "Utilisez « tous les jours » pour les habitudes et « demain » pour vos projets.",
    },
    phrases: [
      {
        id: "d2-wake",
        text: { en: "I wake up early", te: "నేను ఉదయాన్నే లేస్తాను", hi: "मैं सुबह जल्दी उठता हूँ", ta: "நான் காலையில் சீக்கிரம் எழுவேன்", es: "Me despierto temprano", fr: "Je me réveille tôt" },
        phonetic: { enInTe: "ఐ వేక్ అప్ ఎర్లీ", enInHi: "आई वेक अप अर्ली", enInTa: "ஐ வேக் அப் எர்லி", teRoman: "Nenu udayaanne lestaanu", hiRoman: "Main subah jaldi uthta hoon", taRoman: "Naan kaalaiyil seekkiram ezhuven" },
      },
      {
        id: "d2-study",
        text: { en: "I practice every day", te: "నేను ప్రతిరోజూ సాధన చేస్తాను", hi: "मैं हर दिन अभ्यास करता हूँ", ta: "நான் தினமும் பயிற்சி செய்கிறேன்", es: "Practico todos los días", fr: "Je pratique tous les jours" },
        phonetic: { enInTe: "ఐ ప్రాక్టీస్ ఎవ్రీ డే", enInHi: "आई प्रैक्टिस एवरी डे", enInTa: "ஐ ப்ராக்டீஸ் எவ்ரி டே", teRoman: "Nenu pratiroju saadhana chestaanu", hiRoman: "Main har din abhyaas karta hoon", taRoman: "Naan thinamum payirchi seykiren" },
      },
      {
        id: "d2-tomorrow",
        text: { en: "See you tomorrow", te: "రేపు కలుద్దాం", hi: "कल मिलते हैं", ta: "நாளை பார்க்கலாம்", es: "Nos vemos mañana", fr: "À demain" },
        phonetic: { enInTe: "సీ యూ టుమారో", enInHi: "सी यू टुमॉरो", enInTa: "சீ யூ டுமாரோ", teRoman: "Repu kaluddam", hiRoman: "Kal milte hain", taRoman: "Naalai paarkkalaam" },
      },
      {
        id: "d2-busy",
        text: { en: "I am busy today", te: "ఈరోజు నాకు పని ఎక్కువగా ఉంది", hi: "मैं आज व्यस्त हूँ", ta: "இன்று எனக்கு வேலை அதிகம்", es: "Estoy ocupado hoy", fr: "Je suis occupé aujourd'hui" },
        phonetic: { enInTe: "ఐ యామ్ బిజీ టుడే", enInHi: "आई एम बिज़ी टुडे", enInTa: "ஐ அம் பிஸி டுடே", teRoman: "Eeroju naaku pani ekkuvagaa undi", hiRoman: "Main aaj vyast hoon", taRoman: "Indru enakku velai athigam" },
      },
      {
        id: "d2-ready",
        text: { en: "I am ready", te: "నేను సిద్ధంగా ఉన్నాను", hi: "मैं तैयार हूँ", ta: "நான் தயாராக இருக்கிறேன்", es: "Estoy listo", fr: "Je suis prêt" },
        phonetic: { enInTe: "ఐ యామ్ రెడీ", enInHi: "आई एम रेडी", enInTa: "ஐ அம் ரெடி", teRoman: "Nenu siddhamgaa unnaanu", hiRoman: "Main taiyaar hoon", taRoman: "Naan thayaaraaga irukkiren" },
      },
    ],
  },

  // ---- Category 6: Work & polite conversations ----
  {
    id: "work-1",
    categoryId: "work",
    position: 11,
    estimatedMinutes: 6,
    title: {
      en: "Polite requests & asking for help",
      te: "సహాయం అడగడం & మర్యాదపూర్వక విజ్ఞప్తులు",
      hi: "मदद माँगना और विनम्र अनुरोध",
      ta: "உதவி கேட்பதும் மரியாதையான வேண்டுகோளும்",
      es: "Pedir ayuda con amabilidad",
      fr: "Demander de l'aide poliment",
    },
    description: {
      en: "Ask for help, repeat questions, and respond graciously.",
      te: "ఎవరినైనా సహాయం అడగడం మరియు మళ్ళీ చెప్పమని కోరడం నేర్చుకోండి.",
      hi: "मदद माँगें और बात दोहराने का विनम्र अनुरोध करें।",
      ta: "உதவி கேட்கவும் மீண்டும் சொல்லக் கேட்கவும் பழகுங்கள்.",
      es: "Pide ayuda, solicita que repitan y responde con cortesía.",
      fr: "Demander de l'aide, faire répéter et répondre avec courtoisie.",
    },
    grammarNote: {
      en: "Starting a request with 'Could you ...?' makes it polite and professional in any situation.",
      te: "ఎవరినైనా సహాయం లేదా సమాచారం అడిగేటప్పుడు 'Could you ...?' (మీరు దయచేసి ... చేయగలరా?) అని ప్రారంభించడం చాలా గౌరవంగా ఉంటుంది.",
      hi: "किसी से निवेदन करते समय 'Could you ...?' से शुरुआत करना बेहद विनम्र माना जाता है।",
      ta: "உதவி கேட்கும்போது 'Could you ...?' என்று தொடங்குவது மிகவும் மரியாதையாக இருக்கும்.",
      es: "Empezar con «¿Podría…?» hace que cualquier petición suene muy educada.",
      fr: "Commencer par « Pourriez-vous… ? » rend toute demande très polie.",
    },
    phrases: [
      {
        id: "w1-help",
        text: { en: "Could you help me?", te: "మీరు నాకు సహాయం చేయగలరా?", hi: "क्या आप मेरी मदद कर सकते हैं?", ta: "எனக்கு உதவ முடியுமா?", es: "¿Podría ayudarme?", fr: "Pourriez-vous m'aider ?" },
        phonetic: { enInTe: "కుడ్ యూ హెల్ప్ మీ?", enInHi: "कुड यू हेल्प मी?", enInTa: "குட் யூ ஹெல்ப் மீ?", teRoman: "Meeru naaku sahaayam cheyagalaraa?", hiRoman: "Kya aap meri madad kar sakte hain?", taRoman: "Enakku uthava mudiyumaa?" },
      },
      {
        id: "w1-repeat",
        text: { en: "Please say that again", te: "దయచేసి అది మళ్ళీ చెప్పండి", hi: "कृपया वह फिर से कहिए", ta: "தயவுசெய்து அதை மீண்டும் சொல்லுங்கள்", es: "Por favor repítalo", fr: "Veuillez répéter s'il vous plaît" },
        phonetic: { enInTe: "ప్లీజ్ సే దట్ అగైన్", enInHi: "प्लीज़ से दैट अगेन", enInTa: "ப்ளீஸ் சே தட் அகெய்ன்", teRoman: "Dayachesi adi malli cheppandi", hiRoman: "Kripaya vah phir se kahiye", taRoman: "Dayavuseythu athai meendum sollungal" },
      },
      {
        id: "w1-question",
        text: { en: "I have a question", te: "నాకు ఒక సందేహం ఉంది", hi: "मेरा एक सवाल है", ta: "எனக்கு ஒரு கேள்வி உள்ளது", es: "Tengo una pregunta", fr: "J'ai une question" },
        phonetic: { enInTe: "ఐ హ్యావ్ ఎ క్వశ్చన్", enInHi: "आई हैव अ क्वेश्चन", enInTa: "ஐ ஹாவ் அ கொஸ்டின்", teRoman: "Naaku oka sandeham undi", hiRoman: "Mera ek savaal hai", taRoman: "Enakku oru kelvi ullathu" },
      },
      {
        id: "w1-welcome",
        text: { en: "You are welcome", te: "ఫర్వాలేదు, ధన్యవాదాలు", hi: "आपका स्वागत है", ta: "நன்றி, பரவாயில்லை", es: "De nada", fr: "Je vous en prie" },
        phonetic: { enInTe: "యూ ఆర్ వెల్‌కమ్", enInHi: "यू आर वेलकम", enInTa: "யூ ஆர் வெல்கம்", teRoman: "Parvaaledu, dhanyavaadaalu", hiRoman: "Aapka svaagat hai", taRoman: "Nandri, paravaayillai" },
      },
      {
        id: "w1-moment",
        text: { en: "One moment, please", te: "ఒక్క నిమిషం ఆగండి", hi: "एक मिनट रुकिए", ta: "ஒரு நிமிடம் பொறுங்கள்", es: "Un momento, por favor", fr: "Un instant, s'il vous plaît" },
        phonetic: { enInTe: "వన్ మూమెంట్, ప్లీజ్", enInHi: "वन मोमेंट, प्लीज़", enInTa: "ஒன் மொமெண்ட், ப்ளீஸ்", teRoman: "Okka nimisham aagandi", hiRoman: "Ek minat rukiye", taRoman: "Oru nimidam porungal" },
      },
    ],
  },
  {
    id: "work-2",
    categoryId: "work",
    position: 12,
    estimatedMinutes: 6,
    title: {
      en: "Phone calls & meetings",
      te: "ఫోన్ కాల్స్ & మీటింగ్స్",
      hi: "फ़ोन कॉल और मीटिंग",
      ta: "தொலைபேசி & சந்திப்புகள்",
      es: "Llamadas y reuniones",
      fr: "Appels et réunions",
    },
    description: {
      en: "Speak clearly on calls, confirm schedules, and end politely.",
      te: "ఫోన్ మాట్లాడటం, మీటింగ్ సమయం నిర్ధారించుకోవడం మరియు మర్యాదగా ముగించడం.",
      hi: "फ़ोन पर साफ़ बात करें, समय तय करें और विनम्रता से समाप्त करें।",
      ta: "தொலைபேசியில் தெளிவாகப் பேசி நேரத்தை உறுதிசெய்யுங்கள்.",
      es: "Habla con seguridad por teléfono y confirma reuniones.",
      fr: "Parler clairement au téléphone et confirmer vos rendez-vous.",
    },
    grammarNote: {
      en: "Ending a conversation with 'Have a great day' leaves a warm, confident impression.",
      te: "ఫోన్ కాల్ లేదా మీటింగ్ ముగించేటప్పుడు 'Have a great day' (మీ రోజు శుభప్రదంగా ఉండాలి) అని చెప్పడం చాలా మంచి అభిప్రాయాన్ని కలిగిస్తుంది.",
      hi: "बातचीत के अंत में 'Have a great day' कहना बहुत सकारात्मक प्रभाव छोड़ता है।",
      ta: "உரையாடலின் முடிவில் 'Have a great day' என்று சொல்வது இனிமையான உணர்வைத் தரும்.",
      es: "Cerrar con «Que tengas un buen día» transmite cercanía y cortesía.",
      fr: "Terminer par « Passez une excellente journée » laisse toujours une bonne impression.",
    },
    phrases: [
      {
        id: "w2-hear",
        text: { en: "Can you hear me?", te: "నా మాట మీకు వినిపిస్తుందా?", hi: "क्या आपको मेरी आवाज़ आ रही है?", ta: "என் குரல் உங்களுக்குக் கேட்கிறதா?", es: "¿Me puedes escuchar?", fr: "M'entendez-vous ?" },
        phonetic: { enInTe: "క్యాన్ యూ హియర్ మీ?", enInHi: "कैन यू हियर मी?", enInTa: "கேன் யூ ஹியர் மீ?", teRoman: "Naa maata meeku vinipistundaa?", hiRoman: "Kya aapko meri aavaaz aa rahi hai?", taRoman: "En kural ungalukku ketkirathaa?" },
      },
      {
        id: "w2-call",
        text: { en: "I will call you later", te: "నేను తర్వాత ఫోన్ చేస్తాను", hi: "मैं आपको बाद में फ़ोन करूँगा", ta: "நான் பிறகு அழைக்கிறேன்", es: "Te llamo más tarde", fr: "Je vous rappellerai plus tard" },
        phonetic: { enInTe: "ఐ విల్ కాల్ యూ లేటర్", enInHi: "आई विल कॉल यू लेटर", enInTa: "ஐ வில் கால் யூ லேட்டர்", teRoman: "Nenu tarvaata phone chestaanu", hiRoman: "Main aapko baad mein phone karoonga", taRoman: "Naan piragu azhaikkiren" },
      },
      {
        id: "w2-agree",
        text: { en: "That sounds good", te: "అది చాలా బాగుంది", hi: "यह अच्छा लग रहा है", ta: "அது நன்றாக உள்ளது", es: "Me parece muy bien", fr: "Cela me semble très bien" },
        phonetic: { enInTe: "దట్ సౌండ్స్ గుడ్", enInHi: "दैट साउंड्स गुड", enInTa: "தட் சவுண்ட்ஸ் குட்", teRoman: "Adi chaalaa baagundi", hiRoman: "Yah achha lag raha hai", taRoman: "Athu nandraaga ullathu" },
      },
      {
        id: "w2-send",
        text: { en: "I will send the message", te: "నేను మెసేజ్ పంపుతాను", hi: "मैं संदेश भेज दूँगा", ta: "நான் செய்தி அனுப்புகிறேன்", es: "Enviaré el mensaje", fr: "Je vais envoyer le message" },
        phonetic: { enInTe: "ఐ విల్ సెండ్ ద మెసేజ్", enInHi: "आई विल सेंड द मैसेज", enInTa: "ஐ வில் செண்ட் த மெசேஜ்", teRoman: "Nenu message pamputaanu", hiRoman: "Main sandesh bhej doonga", taRoman: "Naan seythi anuppugiren" },
      },
      {
        id: "w2-day",
        text: { en: "Have a great day", te: "మీ రోజు శుభప్రదంగా ఉండాలి", hi: "आपका दिन शुभ हो", ta: "உங்கள் நாள் இனிதாக அமையட்டும்", es: "Que tengas un buen día", fr: "Passez une excellente journée" },
        phonetic: { enInTe: "హ్యావ్ ఎ గ్రేట్ డే", enInHi: "हैव अ ग्रेट डे", enInTa: "ஹாவ் அ கிரேட் டே", teRoman: "Mee roju shubhapradamgaa undaali", hiRoman: "Aapka din shubh ho", taRoman: "Ungal naal inithaaga amaiyattum" },
      },
    ],
  },
];
