import { Layout } from "@/components/layout";
import { useState, useEffect, useRef } from "react";
import { Mic, Pause, Volume2, Globe, Hand, Activity, Zap, Clock, VolumeX, Sparkles, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

// Import generated signs
import signHello from "@assets/generated_images/sign_language_gesture_hello.png";
import signStudent from "@assets/generated_images/sign_language_gesture_student.png";
import signBook from "@assets/generated_images/sign_language_gesture_book.png";
import signThankYou from "@assets/generated_images/sign_language_gesture_thank_you.png";
import signYes from "@assets/generated_images/sign_language_gesture_yes.png";
import signNo from "@assets/generated_images/sign_language_gesture_no.png";
import signPlease from "@assets/generated_images/sign_language_gesture_please.png";
import signHelp from "@assets/generated_images/sign_language_gesture_help.png";
import signEat from "@assets/generated_images/sign_language_gesture_eat.png";
import signDrink from "@assets/generated_images/sign_language_gesture_drink.png";
import signFamily from "@assets/generated_images/sign_language_gesture_family.png";
import signSchool from "@assets/generated_images/sign_language_gesture_school.png";

const SIGN_DICTIONARY: Record<string, string> = {
  "hello": signHello,
  "student": signStudent,
  "book": signBook,
  "thank": signThankYou,
  "you": signThankYou, // Map 'you' to thank you as approximation for now
  "yes": signYes,
  "no": signNo,
  "please": signPlease,
  "help": signHelp,
  "eat": signEat,
  "drink": signDrink,
  "family": signFamily,
  "school": signSchool
};

const SIMULATION_PHRASES = [
  "Hello student please help",
  "Thank you for the book",
  "Yes I eat with family",
  "No drinking in school"
];

// Enhanced Mock Translations with more Indian Languages
// Used for exact match simulation
const MOCK_TRANSLATIONS: Record<string, Record<string, string>> = {
  fr: {
    "Hello student please help": "Bonjour étudiant s'il vous plaît aider",
    "Thank you for the book": "Merci pour le livre",
    "Yes I eat with family": "Oui je mange en famille",
    "No drinking in school": "Pas de boisson à l'école"
  },
  es: {
    "Hello student please help": "Hola estudiante por favor ayuda",
    "Thank you for the book": "Gracias por el libro",
    "Yes I eat with family": "Sí, como con la familia",
    "No drinking in school": "No beber en la escuela"
  },
  hi: {
     "Hello student please help": "नमस्ते छात्र कृपया मदद करें",
     "Thank you for the book": "किताब के लिए धन्यवाद",
     "Yes I eat with family": "हां, मैं परिवार के साथ खाता हूं",
     "No drinking in school": "स्कूल में पीना मना है"
  },
  bn: { 
     "Hello student please help": "হ্যালো ছাত্র দয়া করে সাহায্য করুন",
     "Thank you for the book": "বইটির জন্য ধন্যবাদ",
     "Yes I eat with family": "হ্যাঁ আমি পরিবারের সাথে খাই",
     "No drinking in school": "স্কুলে পান করা যাবে না"
  },
  ta: { 
     "Hello student please help": "வணக்கம் மாணவர் தயவுசெய்து உதவுங்கள்",
     "Thank you for the book": "புத்தகத்திற்கு நன்றி",
     "Yes I eat with family": "ஆம் நான் குடும்பத்துடன் சாப்பிடுகிறேன்",
     "No drinking in school": "பள்ளியில் குடிக்கக்கூடாது"
  },
  te: { 
     "Hello student please help": "హలో విద్యార్థి దయచేసి సహాయం చేయండి",
     "Thank you for the book": "పుస్తకానికి ధన్యవాదాలు",
     "Yes I eat with family": "అవును నేను కుటుంబంతో తింటాను",
     "No drinking in school": "పాఠశాలలో తాగకూడదు"
  },
  mr: { 
     "Hello student please help": "नमस्कार विद्यार्थी कृपया मदत करा",
     "Thank you for the book": "पुस्तकाबद्दल धन्यवाद",
     "Yes I eat with family": "होय मी कुटुंबासह जेवतो",
     "No drinking in school": "शाळेत मद्यपान करण्यास मनाई आहे"
  },
  gu: { 
     "Hello student please help": "નમસ્તે વિદ્યાર્થી કૃપા કરીને મદદ કરો",
     "Thank you for the book": "પુસ્તક માટે આભાર",
     "Yes I eat with family": "હા હું પરિવાર સાથે જમું છું",
     "No drinking in school": "શાળામાં પીવાની મનાઈ છે"
  },
  kn: { 
     "Hello student please help": "ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿ ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ",
     "Thank you for the book": "ಪುಸ್ತಕಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು",
     "Yes I eat with family": "ಹೌದು ನಾನು ಕುಟುಂಬದೊಂದಿಗೆ ಊಟ ಮಾಡುತ್ತೇನೆ",
     "No drinking in school": "ಶಾಲೆಯಲ್ಲಿ ಕುಡಿಯಬಾರದು"
  },
  ml: { 
     "Hello student please help": "ഹലോ വിദ്യാർത്ഥി ദയവായി സഹായിക്കൂ",
     "Thank you for the book": "പുസ്തകത്തിന് നന്ദി",
     "Yes I eat with family": "അതെ ഞാൻ കുടുംബത്തോടൊപ്പം ഭക്ഷണം കഴിക്കുന്നു",
     "No drinking in school": "സ്കൂളിൽ മദ്യപാനം പാടില്ല"
  }
};

// Simple phonetic char map for mock transliteration of unknown words
const CHAR_MAPS: Record<string, Record<string, string>> = {
  hi: { a:'अ', b:'ब', c:'क', d:'ड', e:'ए', f:'फ', g:'ग', h:'ह', i:'इ', j:'ज', k:'क', l:'ल', m:'म', n:'न', o:'ओ', p:'प', q:'क', r:'र', s:'स', t:'ट', u:'उ', v:'व', w:'व', x:'क्स', y:'य', z:'ज' },
  bn: { a:'অ', b:'ব', c:'ক', d:'ড', e:'এ', f:'ফ', g:'গ', h:'হ', i:'ই', j:'জ', k:'ক', l:'ল', m:'ম', n:'ন', o:'ও', p:'প', q:'ক', r:'র', s:'স', t:'ট', u:'উ', v:'ভ', w:'ও', x:'ক্স', y:'য', z:'জ' },
  ta: { a:'அ', b:'ப', c:'க', d:'ட', e:'எ', f:'ப', g:'க', h:'ஹ', i:'இ', j:'ஜ', k:'க', l:'ல', m:'ம', n:'ந', o:'ஒ', p:'ப', q:'க', r:'ர', s:'ஸ', t:'ட', u:'உ', v:'வ', w:'வ', x:'க்ஸ்', y:'ய', z:'ஜ' },
  te: { a:'అ', b:'బ', c:'క', d:'డ', e:'ఎ', f:'ఫ', g:'గ', h:'హ', i:'ఇ', j:'జ', k:'క', l:'ల', m:'మ', n:'న', o:'ఒ', p:'ప', q:'క', r:'ర', s:'స', t:'ట', u:'ఉ', v:'వ', w:'వ', x:'క్స్', y:'య', z:'జ' },
  mr: { a:'अ', b:'ब', c:'क', d:'ड', e:'ए', f:'फ', g:'ग', h:'ह', i:'इ', j:'ज', k:'क', l:'ल', m:'म', n:'न', o:'ओ', p:'प', q:'क', r:'र', s:'स', t:'ट', u:'उ', v:'व', w:'व', x:'क्स', y:'य', z:'ज' },
  gu: { a:'અ', b:'બ', c:'ક', d:'ડ', e:'એ', f:'ફ', g:'ગ', h:'હ', i:'ઇ', j:'જ', k:'ક', l:'લ', m:'મ', n:'ન', o:'ઓ', p:'પ', q:'ક', r:'ર', s:'સ', t:'ટ', u:'ઉ', v:'વ', w:'વ', x:'ક્સ', y:'ય', z:'ઝ' },
  kn: { a:'ಅ', b:'ಬ', c:'ಕ', d:'ಡ', e:'ಎ', f:'ಫ', g:'ಗ', h:'ಹ', i:'ಇ', j:'ಜ', k:'ಕ', l:'ಲ', m:'ಮ', n:'ನ', o:'ಒ', p:'ಪ', q:'ಕ', r:'ರ', s:'ಸ', t:'ಟ', u:'ಉ', v:'ವ', w:'ವ', x:'ಕ್ಸ್', y:'ಯ', z:'ಜ' },
  ml: { a:'അ', b:'ബ', c:'ക', d:'ഡ', e:'എ', f:'ഫ', g:'ഗ', h:'ഹ', i:'ഇ', j:'ജ', k:'ക', l:'ല', m:'മ', n:'ന', o:'ഒ', p:'പ', q:'ക', r:'ര', s:'സ', t:'ട', u:'ഉ', v:'వ', w:'వ', x:'ക്സ്', y:'യ', z:'ജ' }
};

// Expanded dictionary for common words to simulate better meaning translation
const WORD_DICTIONARY: Record<string, Record<string, string>> = {
  hi: { 
    "hello": "नमस्ते", "student": "छात्र", "book": "किताब", "thank": "धन्यवाद", "you": "आप", "yes": "हाँ", "no": "नहीं", "please": "कृपया", "help": "मदद", "eat": "खाना", "drink": "पीना", "family": "परिवार", "school": "स्कूल",
    "go": "जाओ", "come": "आओ", "see": "देखो", "look": "देखो", "want": "चाहते", "need": "जरूरत", "love": "प्यार", "like": "पसंद",
    "home": "घर", "water": "पानी", "food": "खाना", "friend": "दोस्त", "teacher": "शिक्षक", "money": "पैसा", "time": "समय", "day": "दिन", "night": "रात",
    "i": "मैं", "he": "वह", "she": "वह", "we": "हम", "they": "वे", "good": "अच्छा", "bad": "बुरा", "happy": "खुश", "sad": "दुखी", "big": "बड़ा", "small": "छोटा",
    "my": "मेरा", "your": "तुम्हारा", "our": "हमारा", "where": "कहाँ", "what": "क्या", "why": "क्यों", "how": "कैसे", "is": "है", "are": "हैं", "am": "हूँ", "was": "था", "were": "थे",
    "will": "होगा", "can": "सकते", "father": "पिता", "mother": "माँ", "brother": "भाई", "sister": "बहन", "language": "भाषा", "meaning": "अर्थ", "word": "शब्द"
  },
  fr: { 
    "hello": "bonjour", "student": "étudiant", "book": "livre", "thank": "merci", "you": "vous", "yes": "oui", "no": "non", "please": "s'il vous plaît", "help": "aider", "eat": "manger", "drink": "boire", "family": "famille", "school": "école",
    "go": "aller", "come": "venir", "see": "voir", "look": "regarder", "want": "vouloir", "need": "besoin", "love": "aimer", "like": "aimer",
    "home": "maison", "water": "eau", "food": "nourriture", "friend": "ami", "teacher": "enseignant", "money": "argent", "time": "temps", "day": "jour", "night": "nuit",
    "i": "je", "he": "il", "she": "elle", "we": "nous", "they": "ils", "good": "bon", "bad": "mauvais", "happy": "heureux", "sad": "triste", "big": "grand", "small": "petit",
    "my": "mon", "your": "votre", "our": "notre", "where": "où", "what": "quoi", "why": "pourquoi", "how": "comment", "is": "est", "are": "sont", "am": "suis",
    "will": "sera", "can": "pouvez", "father": "père", "mother": "mère", "brother": "frère", "sister": "sœur", "language": "langue", "meaning": "sens", "word": "mot"
  },
  es: { 
    "hello": "hola", "student": "estudiante", "book": "libro", "thank": "gracias", "you": "tú", "yes": "sí", "no": "no", "please": "por favor", "help": "ayuda", "eat": "comer", "drink": "beber", "family": "familia", "school": "escuela",
    "go": "ir", "come": "venir", "see": "ver", "look": "mirar", "want": "querer", "need": "necesitar", "love": "amar", "like": "gustar",
    "home": "casa", "water": "agua", "food": "comida", "friend": "amigo", "teacher": "maestro", "money": "dinero", "time": "tiempo", "day": "día", "night": "noche",
    "i": "yo", "he": "él", "she": "ella", "we": "nosotros", "they": "ellos", "good": "bueno", "bad": "malo", "happy": "feliz", "sad": "triste", "big": "grande", "small": "pequeño",
    "my": "mi", "your": "tu", "our": "nuestro", "where": "dónde", "what": "qué", "why": "por qué", "how": "cómo", "is": "es", "are": "son", "am": "soy",
    "will": "será", "can": "puedes", "father": "padre", "mother": "madre", "brother": "hermano", "sister": "hermana", "language": "idioma", "meaning": "significado", "word": "palabra"
  },
  bn: { 
    "hello": "হ্যালো", "student": "ছাত্র", "book": "বই", "thank": "ধন্যবাদ", "yes": "হ্যাঁ", "no": "না", "school": "স্কুল", "please": "দয়া করে", "help": "সাহায্য",
    "go": "যাও", "come": "এসো", "water": "জল", "food": "খাবার", "home": "বাড়ি", "friend": "বন্ধু", "love": "ভালোবাসা", "good": "ভালো", "bad": "খারাপ",
    "i": "আমি", "you": "তুমি", "he": "সে", "she": "সে", "we": "আমরা", "they": "তারা", "my": "আমার", "your": "তোমার", "is": "হয়", "are": "হয়",
    "father": "বাবা", "mother": "মা", "brother": "ভাই", "sister": "বোন", "language": "ভাষা", "meaning": "অর্থ", "word": "শব্দ"
  },
  ta: { 
    "hello": "வணக்கம்", "student": "மாணவர்", "book": "புத்தகம்", "thank": "நன்றி", "yes": "ஆம்", "no": "இல்லை", "school": "பள்ளி", "please": "தயவுசெய்து", "help": "உதவி",
    "go": "செல்", "come": "வா", "water": "தண்ணீர்", "food": "உணவு", "home": "வீடு", "friend": "நண்பன்", "love": "அன்பு", "good": "நல்ல", "bad": "கெட்ட",
    "i": "நான்", "you": "நீ", "he": "அவன்", "she": "அவள்", "we": "நாங்கள்", "they": "அவர்கள்", "my": "என்", "your": "உன்",
    "is": "இருக்கிறது", "are": "இருக்கிறார்கள்", "was": "இருந்தது", "were": "இருந்தார்கள்", "will": "இருக்கும்",
    "have": "வேண்டும்", "has": "உள்ளது", "had": "இருந்தது", "do": "செய்", "does": "செய்கிறது", "did": "செய்தது",
    "can": "முடியும்", "could": "முடியும்", "would": "வேண்டும்", "should": "வேண்டும்", "must": "வேண்டும்",
    "morning": "காலை", "afternoon": "மதியம்", "evening": "மாலை", "night": "இரவு", "today": "இன்று", "tomorrow": "நாளை", "yesterday": "நேற்று",
    "beautiful": "அழகான", "happy": "மகிழ்ச்சியான", "sad": "சோகமான", "angry": "கோபமான", "tired": "சோர்வாக",
    "big": "பெரிய", "small": "சிறிய", "new": "புதிய", "old": "பழைய", "hot": "சூடான", "cold": "குளிர்ச்சியான",
    "father": "அப்பா", "mother": "அம்மா", "brother": "சகோதரன்", "sister": "சகோதரி", "son": "மகன்", "daughter": "மகள்",
    "work": "வேலை", "study": "படிப்பு", "play": "விளையாட்டு", "sleep": "தூக்கம்", "run": "ஓடு", "walk": "நட",
    "listen": "கேள்", "speak": "பேசு", "read": "வாசி", "write": "எழுது", "learn": "கற்றுக்கொள்", "teach": "கற்பி",
    "fluency": "சரளமாக", "fluent": "சரளமாக", "language": "மொழி", "english": "ஆங்கிலம்", "meaning": "பொருள்", "word": "வார்த்தை",
    "what": "என்ன", "where": "எங்கே", "why": "ஏன்", "how": "எப்படி", "who": "யார்", "when": "எப்போது",
    // Thanglish / Conversational fillers
    "actually": "உண்மையில்", "basically": "அடிப்படையில்", "super": "சூப்பர்", "okay": "சரி", "correct": "சரி", "wrong": "தவறு",
    "sorry": "மன்னிக்கவும்", "please": "தயவுசெய்து", "wait": "காத்திரு", "stop": "நிறுத்து", "start": "தொடங்கு"
  },
  te: { 
    "hello": "హలో", "student": "విద్యార్థి", "book": "పుస్తకం", "thank": "ధన్యవాదాలు", "yes": "అవును", "no": "వద్దు", "school": "పాఠశాల", "please": "దయచేసి", "help": "సహాయం",
    "go": "వెళ్ళు", "come": "రా", "water": "నీరు", "food": "ఆహారం", "home": "ఇల్లు", "friend": "స్నేహితుడు", "love": "ప్రేమ", "good": "మంచి", "bad": "చెడు",
    "i": "నేను", "you": "నువ్వు", "he": "అతను", "she": "ఆమె", "we": "మేము", "they": "వారు", "my": "నా", "your": "నీ",
    "father": "నాన్న", "mother": "అమ్మ", "brother": "సోదరుడు", "sister": "సోదరి", "language": "భాష", "meaning": "అర్థం", "word": "పదం"
  },
  mr: { 
    "hello": "नमस्कार", "student": "विद्यार्थी", "book": "पुस्तक", "thank": "धन्यवाद", "yes": "हो", "no": "नाही", "school": "शाळा", "please": "कृपया", "help": "मदत",
    "go": "जा", "come": "ये", "water": "पाणी", "food": "अन्न", "home": "घर", "friend": "मित्र", "love": "प्रेम", "good": "चांगले", "bad": "वाईट",
    "i": "मी", "you": "तू", "he": "तो", "she": "ती", "we": "आम्ही", "they": "ते", "my": "माझा", "your": "तुझा",
    "father": "वडील", "mother": "आई", "brother": "भाऊ", "sister": "बहीण", "language": "भाषा", "meaning": "अर्थ", "word": "शब्द"
  },
  gu: { 
    "hello": "નમસ્તે", "student": "વિદ્યાર્થી", "book": "પુસ્તક", "thank": "આભાર", "yes": "હા", "no": "ના", "school": "શાળા", "please": "કૃપા કરીને", "help": "મદદ",
    "go": "જાઓ", "come": "આવો", "water": "પાણી", "food": "ખોરાક", "home": "ઘર", "friend": "મિત્ર", "love": "પ્રેમ", "good": "સારું", "bad": "ખરાબ",
    "i": "હું", "you": "તમે", "he": "તે", "she": "તેણી", "we": "અમે", "they": "તેઓ", "my": "મારું", "your": "તમારું",
    "father": "પિતા", "mother": "માતા", "brother": "ભાઈ", "sister": "બહેન", "language": "ભાષા", "meaning": "અર્થ", "word": "શબ્દ"
  },
  kn: { 
    "hello": "ನಮಸ್ಕಾರ", "student": "ವಿದ್ಯಾರ್ಥಿ", "book": "ಪುಸ್ತಕ", "thank": "ಧನ್ಯವಾದಗಳು", "yes": "ಹೌದು", "no": "ಇಲ್ಲ", "school": "ಶಾಲೆ", "please": "ದಯವಿಟ್ಟು", "help": "ಸಹಾಯ",
    "go": "ಹೋಗಿ", "come": "ಬನ್ನಿ", "water": "ನೀರು", "food": "ಆಹಾರ", "home": "ಮನೆ", "friend": "ಸ್ನೇಹಿತ", "love": "ಪ್ರೀತಿ", "good": "ಒಳ್ಳೆಯ", "bad": "ಕೆಟ್ಟ",
    "i": "ನಾನು", "you": "ನೀವು", "he": "ಅವನು", "she": "ಅವಳು", "we": "ನಾವು", "they": "ಅವರು", "my": "ನನ್ನ", "your": "ನಿಮ್ಮ",
    "father": "ತಂದೆ", "mother": "ತಾಯಿ", "brother": "ಸಹೋದರ", "sister": "ಸಹೋದರಿ", "language": "ಭಾಷೆ", "meaning": "ಅರ್ಥ", "word": "ಪದ"
  },
  ml: { 
    "hello": "ഹലോ", "student": "വിദ്യാർത്ഥി", "book": "പുസ്തകം", "thank": "നന്ദി", "yes": "അതെ", "no": "ഇല്ല", "school": "സ്കൂൾ", "please": "ദയവായി", "help": "സഹായിക്കൂ",
    "go": "പോകൂ", "come": "വരൂ", "water": "വെള്ളം", "food": "ഭക്ഷണം", "home": "വീട്", "friend": "സുഹൃത്ത്", "love": "സ്നേഹം", "good": "നല്ല", "bad": "മോശം",
    "i": "ഞാൻ", "you": "നീ", "he": "അവൻ", "she": "അവൾ", "we": "ഞങ്ങൾ", "they": "അവർ", "my": "എന്റെ", "your": "നിങ്ങളുടെ",
    "father": "അച്ഛൻ", "mother": "അമ്മ", "brother": "സഹോദരൻ", "sister": "സഹോദരി", "language": "ഭാഷ", "meaning": "അർത്ഥം", "word": "വാക്ക്"
  }
};

const BATCH_DELAY_SECONDS = 2;

export default function LiveTranslation() {
  const [isRecording, setIsRecording] = useState(false);
  const [useSimulation, setUseSimulation] = useState(false);
  const [transcript, setTranscript] = useState("Waiting for speech...");
  const [translation, setTranslation] = useState("...");
  const [currentSign, setCurrentSign] = useState(signHello);
  const [lastProcessedText, setLastProcessedText] = useState("");
  const recognitionRef = useRef<any>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const { toast } = useToast();
  const [targetLang, setTargetLang] = useState("fr");
  const [isMuted, setIsMuted] = useState(false);
  const [analysisData, setAnalysisData] = useState<{word: string, translation: string, type: string}[]>([]);

  // Chunking State
  const [currentChunk, setCurrentChunk] = useState("");
  const [timer, setTimer] = useState(BATCH_DELAY_SECONDS);
  const [isProcessing, setIsProcessing] = useState(false);

  // Text-to-Speech Helper
  const speakText = (text: string, lang: string) => {
    if (isMuted || !window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const langMap: Record<string, string> = {
      'fr': 'fr-FR',
      'es': 'es-ES',
      'hi': 'hi-IN',
      'bn': 'bn-IN',
      'ta': 'ta-IN',
      'te': 'te-IN',
      'mr': 'mr-IN',
      'gu': 'gu-IN',
      'kn': 'kn-IN',
      'ml': 'ml-IN',
      'en': 'en-US'
    };
    utterance.lang = langMap[lang] || lang;
    utterance.rate = 0.9; 
    
    window.speechSynthesis.speak(utterance);
  };

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; ++i) {
           interimTranscript += event.results[i][0].transcript;
        }
        
        if (interimTranscript) {
          setCurrentChunk(interimTranscript); 
          setTranscript(interimTranscript); 

          const words = interimTranscript.toLowerCase().split(' ');
          const lastWord = words[words.length - 1];
          if (lastWord) {
             const foundKey = Object.keys(SIGN_DICTIONARY).find(k => lastWord.includes(k));
             if (foundKey) {
               setCurrentSign(SIGN_DICTIONARY[foundKey]);
             }
          }
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.warn("Speech recognition error", event.error);
        if (event.error === 'not-allowed') {
          setIsRecording(false);
          toast({
            title: "Microphone blocked",
            description: "Please allow microphone access or use Simulation Mode.",
            variant: "destructive"
          });
        }
      };
    } else {
      setUseSimulation(true); 
    }
  }, []);

  // Batch Processing Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRecording) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 0.1) { 
            processChunk();
            return BATCH_DELAY_SECONDS; 
          }
          return prev - 0.1; 
        });
      }, 100); 
    } else {
      setTimer(BATCH_DELAY_SECONDS);
      setAudioLevel(0);
    }

    return () => clearInterval(interval);
  }, [isRecording, currentChunk, useSimulation, targetLang, lastProcessedText]);

  const processChunk = () => {
    if (!currentChunk && !useSimulation) return;
    
    // Check if the current chunk is the same as the last processed one
    // We normalize by trimming whitespace to avoid minor diffs triggering repetition
    if (currentChunk.trim() === lastProcessedText.trim() && !useSimulation) return;

    setIsProcessing(true);
    
    setTimeout(() => {
       let textToTranslate = currentChunk;
       
       if (useSimulation) {
         textToTranslate = SIMULATION_PHRASES[Math.floor(Math.random() * SIMULATION_PHRASES.length)];
         setTranscript(textToTranslate); 
       }

       // 1. Try exact match in simulation phrases
       const langDict = MOCK_TRANSLATIONS[targetLang] || {};
       // Normalize text for matching (trim, lowercase, remove punctuation)
       const normalizedInput = textToTranslate.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
       
       // Find matching simulation phrase key
       const matchingKey = Object.keys(langDict).find(key => 
         key.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"") === normalizedInput ||
         normalizedInput.includes(key.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,""))
       );

       let finalTranslation = "";
       let analysis = [];

       if (matchingKey) {
         finalTranslation = langDict[matchingKey];
         // Basic analysis for pre-canned phrase
         analysis = [{ word: "Full Phrase", translation: finalTranslation, type: "Phrase" }];
       } else {
         // 2. Fallback: Word-by-word mock translation for common words
         const wordDict = WORD_DICTIONARY[targetLang] || {};
         const charMap = CHAR_MAPS[targetLang] || {};
         const words = textToTranslate.split(" ");
         
         const translatedWords = words.map(w => {
            const cleanW = w.toLowerCase().replace(/[.,]/g, "");
            // A: Check Dictionary
            const foundKey = Object.keys(wordDict).find(k => cleanW === k || cleanW.includes(k));
            if (foundKey) {
              const trans = wordDict[foundKey];
              analysis.push({ word: w, translation: trans, type: "Vocabulary" });
              return trans;
            }

            // B: Mock Transliteration (Character Mapping) for unknown words
            if (Object.keys(charMap).length > 0) {
               const transliterated = cleanW.split('').map(char => charMap[char] || char).join('');
               analysis.push({ word: w, translation: transliterated, type: "Phonetic" });
               return transliterated;
            }

            // Fallback: Use original (Thanglish style)
            analysis.push({ word: w, translation: w, type: "Thanglish" });
            return w; 
         });
         
         finalTranslation = translatedWords.join(" ");
       }

       setTranslation(finalTranslation);
       setAnalysisData(analysis);
       speakText(finalTranslation, targetLang); 
       
       setLastProcessedText(textToTranslate); // Update last processed to prevent loop
       setIsProcessing(false);
    }, 400); 
  };

  // Recording Activation
  useEffect(() => {
    if (isRecording && !useSimulation) {
      try {
        recognitionRef.current?.start();
      } catch (e) {}
    } else {
      try { recognitionRef.current?.stop(); } catch(e) {}
    }
  }, [isRecording, useSimulation]);

  // Audio Viz Effect
  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => setAudioLevel(Math.random() * 100), 100);
      return () => clearInterval(interval);
    }
  }, [isRecording]);

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimer(BATCH_DELAY_SECONDS);
      setCurrentChunk("");
      setLastProcessedText(""); // Reset history when stopping
      setAnalysisData([]);
    }
  };

  return (
    <Layout title="Live Translation">
      <div className="h-full flex flex-col gap-6">
        {/* Controls */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="flex items-center gap-2 bg-muted px-4 py-2 rounded-lg">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <Select defaultValue="en">
                <SelectTrigger className="w-[140px] border-none shadow-none bg-transparent font-medium">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English (US)</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <span className="text-muted-foreground">→</span>
            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
              <Globe className="w-4 h-4 text-primary" />
              <Select value={targetLang} onValueChange={setTargetLang}>
                <SelectTrigger className="w-[140px] border-none shadow-none bg-transparent font-medium text-primary">
                  <SelectValue placeholder="Target" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hi">Hindi (हिंदी)</SelectItem>
                  <SelectItem value="bn">Bengali (বাংলা)</SelectItem>
                  <SelectItem value="ta">Tamil (தமிழ்)</SelectItem>
                  <SelectItem value="te">Telugu (తెలుగు)</SelectItem>
                  <SelectItem value="mr">Marathi (मराठी)</SelectItem>
                  <SelectItem value="gu">Gujarati (ગુજરાતી)</SelectItem>
                  <SelectItem value="kn">Kannada (ಕನ್ನಡ)</SelectItem>
                  <SelectItem value="ml">Malayalam (മലയാളം)</SelectItem>
                  <SelectItem value="fr">French (Français)</SelectItem>
                  <SelectItem value="es">Spanish (Español)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-4 mr-4">
             {isRecording && (
               <div className="flex items-center gap-2 text-xs font-bold bg-slate-100 px-3 py-1.5 rounded-full text-slate-600 w-32 justify-center">
                 <Clock className="w-3 h-3 animate-pulse text-orange-500" />
                 <span>Update: {Math.ceil(timer)}s</span>
               </div>
             )}

             <Button 
               variant={useSimulation ? "secondary" : "ghost"} 
               size="sm"
               onClick={() => setUseSimulation(!useSimulation)}
               className="text-xs font-bold gap-2"
             >
               <Zap className={`w-3 h-3 ${useSimulation ? 'text-orange-500 fill-orange-500' : 'text-slate-400'}`} />
               Simulation Mode
             </Button>
          </div>
          
          <Button 
            size="lg"
            onClick={toggleRecording}
            className={`
              h-12 px-8 rounded-full font-bold text-lg transition-all
              ${isRecording ? 'bg-red-500 hover:bg-red-600 animate-pulse' : 'bg-primary hover:bg-primary/90'}
            `}
          >
            {isRecording ? (
              <>
                <Pause className="w-5 h-5 mr-2" /> Stop
              </>
            ) : (
              <>
                <Mic className="w-5 h-5 mr-2" /> Start Listening
              </>
            )}
          </Button>
        </div>

        {/* Display Area */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Source */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border relative flex flex-col">
            <div className="flex justify-between items-center mb-4">
               <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Current Transcript</span>
               {isRecording && (
                 <div className="flex items-end gap-0.5 h-4">
                    {[1,2,3,4,5].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ height: isRecording ? Math.random() * 16 : 4 }}
                        className="w-1 bg-primary rounded-full"
                      />
                    ))}
                 </div>
               )}
            </div>
            <div className="flex-1 flex items-center justify-center text-center overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={transcript}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl font-medium text-slate-800 leading-snug"
                >
                  {transcript}
                </motion.p>
              </AnimatePresence>
            </div>
            {isProcessing && (
               <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-3xl">
                  <div className="flex flex-col items-center gap-2">
                     <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                     <span className="text-xs font-bold text-primary">Fine-tuning & Translating...</span>
                  </div>
               </div>
            )}
          </div>

          {/* Target + Vocabulary Analysis */}
          <div className="bg-primary/5 rounded-3xl p-6 shadow-sm border border-primary/10 relative flex flex-col gap-4">
            <div className="flex justify-between items-center w-full">
              <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                 Translated Output
              </span>
              <Button
                 variant="ghost"
                 size="sm"
                 onClick={() => setIsMuted(!isMuted)}
                 className="h-6 w-6 p-0 rounded-full hover:bg-primary/20"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-primary" /> : <Volume2 className="w-4 h-4 text-primary" />}
              </Button>
            </div>
            
            <div className="flex items-center justify-center text-center py-4 border-b border-primary/10">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={translation}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl font-medium text-primary leading-snug"
                >
                  {translation}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Vocabulary Analysis Section */}
            <div className="flex-1 overflow-hidden flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-primary/60" />
                <span className="text-xs font-bold uppercase tracking-wider text-primary/60">Vocabulary Analysis</span>
              </div>
              <ScrollArea className="flex-1 pr-4">
                <div className="space-y-2">
                  {analysisData.map((item, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between bg-white/50 p-2 rounded-lg text-sm"
                    >
                      <span className="font-medium text-slate-700">{item.word}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-primary font-bold">{item.translation}</span>
                        <Badge variant="outline" className="text-[10px] h-5 px-1.5 bg-white border-primary/20 text-primary/80">
                          {item.type}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                  {analysisData.length === 0 && (
                     <div className="text-center text-primary/40 text-sm py-4 italic">
                       Speak to see vocabulary breakdown...
                     </div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>

          {/* Sign Language Live */}
          <div className="bg-blue-50 rounded-3xl p-6 shadow-sm border border-blue-100 relative flex flex-col">
             <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-4 flex items-center gap-2">
               <Hand className="w-4 h-4" /> Live Sign Language
             </span>
             <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-full aspect-square bg-white rounded-2xl shadow-inner p-4 flex items-center justify-center overflow-hidden relative">
                   {isRecording ? (
                     <motion.img 
                       key={currentSign}
                       src={currentSign} 
                       initial={{ opacity: 0.8, scale: 0.95 }}
                       animate={{ opacity: 1, scale: 1 }}
                       transition={{ duration: 0.2 }}
                       className="w-full h-full object-contain"
                     />
                   ) : (
                     <div className="text-center text-blue-300">
                        <Hand className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Waiting for audio...</p>
                     </div>
                   )}
                   
                   {/* Live Indicator */}
                   {isRecording && (
                     <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse flex items-center gap-1">
                       <Activity className="w-3 h-3" /> LIVE
                     </div>
                   )}
                </div>
                <div className="mt-4 w-full px-4">
                  <p className="text-blue-800/60 text-xs text-center font-bold uppercase mb-2">Confidence Match</p>
                  <div className="h-1.5 w-full bg-blue-200 rounded-full overflow-hidden">
                    <motion.div 
                       animate={{ width: isRecording ? `${Math.random() * 20 + 80}%` : '0%' }}
                       className="h-full bg-blue-500"
                    />
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
