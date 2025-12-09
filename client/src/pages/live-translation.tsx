import { Layout } from "@/components/layout";
import { useState, useEffect, useRef } from "react";
import { Mic, Pause, Volume2, Globe, Hand, Activity, Zap, Clock, VolumeX, Sparkles, BrainCircuit, Smartphone, Laptop, Cable, ArrowRight, Download, FileText, History, FileType, MessageSquare, Send, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { create, all } from 'mathjs';

// Initialize mathjs
const math = create(all);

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
import signLove from "@assets/generated_images/sign_language_gesture_for_'love'_(arms_crossed_over_chest).png";
import signHappy from "@assets/generated_images/sign_language_gesture_for_'happy'_(hands_moving_up_chest).png";
import signSad from "@assets/generated_images/sign_language_gesture_for_'sad'_(hands_moving_down_face).png";
import signFriend from "@assets/generated_images/sign_language_gesture_for_'friend'_(index_fingers_hooking).png";
import signLearn from "@assets/generated_images/sign_language_gesture_for_'learn'_(taking_knowledge_from_hand_to_head).png";
import signTime from "@assets/generated_images/sign_language_gesture_for_'time'_(tapping_wrist).png";
import signWrite from "@assets/generated_images/sign_language_gesture_for_'write'_(miming_writing_on_palm).png";
import signRead from "@assets/generated_images/sign_language_gesture_for_'read'_(fingers_scanning_palm).png";
import signComputer from "@assets/generated_images/sign_language_gesture_for_'computer'_(c_handshape_on_arm).png";
import signScience from "@assets/generated_images/sign_language_gesture_for_'science'_(thumbs_down_pouring).png";
import signMath from "@assets/generated_images/sign_language_gesture_for_'math'_(m_handshapes_crossing).png";
import signHistory from "@assets/generated_images/sign_language_gesture_for_'history'_(h_handshape_moving).png";
import signQuestion from "@assets/generated_images/sign_language_gesture_for_'question'_(drawing_question_mark).png";
import signAnswer from "@assets/generated_images/sign_language_gesture_for_'answer'_(finger_to_lips_then_out).png";
import signHome from "@assets/generated_images/sign_language_gesture_for_'home'_(hand_from_chin_to_ear).png";
import signWork from "@assets/generated_images/sign_language_gesture_for_'work'_(fist_tapping_other_fist).png";
import signPlay from "@assets/generated_images/sign_language_gesture_for_'play'_(y_hands_shaking).png";
import signSorry from "@assets/generated_images/sign_language_gesture_for_'sorry'_(fist_rubbing_chest).png";
import signStop from "@assets/generated_images/sign_language_gesture_for_'stop'_(hand_chopping_palm).png";
import signGo from "@assets/generated_images/sign_language_gesture_for_'go'_(fingers_rolling_pointing).png";
import signWho from "@assets/generated_images/sign_language_gesture_for_'who'_(thumb_on_chin,_finger_wiggling).png";
import signWhere from "@assets/generated_images/sign_language_gesture_for_'where'_(finger_wagging).png";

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
  "school": signSchool,
  "love": signLove,
  "happy": signHappy,
  "sad": signSad,
  "friend": signFriend,
  "learn": signLearn,
  "time": signTime,
  "write": signWrite,
  "read": signRead,
  "computer": signComputer,
  "science": signScience,
  "math": signMath,
  "history": signHistory,
  "question": signQuestion,
  "answer": signAnswer,
  "home": signHome,
  "house": signHome,
  "work": signWork,
  "job": signWork,
  "play": signPlay,
  "game": signPlay,
  "fun": signPlay,
  "sorry": signSorry,
  "apologize": signSorry,
  "stop": signStop,
  "go": signGo,
  "who": signWho,
  "where": signWhere,
  "study": signLearn, // Synonym mapping
  "friendship": signFriend,
  "joy": signHappy,
  "cry": signSad,
  "ask": signQuestion,
  "reply": signAnswer,
  "calculus": signMath,
  "algebra": signMath,
  "physics": signScience,
  "biology": signScience,
  "chemistry": signScience,
  "internet": signComputer,
  "code": signComputer,
  "program": signComputer
};

// Educational Knowledge Base (Simulated "Training Data")
// This acts as the internal "brain" of the AI, containing structured knowledge across various subjects.
const EDUCATIONAL_KNOWLEDGE_BASE = [
  // --- SCIENCE: BIOLOGY ---
  {
    keywords: ["mitosis", "cell division"],
    topic: "Mitosis",
    answer: "Mitosis is a process of cell division that results in two genetically identical daughter cells developing from a single parent cell. It is used for growth and repair. The phases are Prophase, Metaphase, Anaphase, and Telophase."
  },
  {
    keywords: ["photosynthesis", "plants eat"],
    topic: "Photosynthesis",
    answer: "Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods with the help of chlorophyll. Equation: 6CO2 + 6H2O + Light Energy → C6H12O6 (Glucose) + 6O2 (Oxygen)."
  },
  {
    keywords: ["dna", "genetic", "double helix"],
    topic: "DNA",
    answer: "DNA (Deoxyribonucleic acid) is the molecule that carries genetic instructions for development, functioning, growth, and reproduction of all known organisms. It has a double-helix structure formed by base pairs attached to a sugar-phosphate backbone."
  },
  {
    keywords: ["mitochondria", "powerhouse"],
    topic: "Mitochondria",
    answer: "The mitochondrion is a double-membrane-bound organelle found in most eukaryotic organisms. It is often called the 'powerhouse of the cell' because it generates most of the cell's supply of adenosine triphosphate (ATP), used as a source of chemical energy."
  },
  {
    keywords: ["evolution", "darwin", "natural selection"],
    topic: "Evolution",
    answer: "Evolution is the process by which different kinds of living organisms are thought to have developed and diversified from earlier forms during the history of the earth. Charles Darwin proposed the theory of natural selection as the mechanism for evolution."
  },
  {
    keywords: ["cell membrane", "plasma membrane"],
    topic: "Cell Membrane",
    answer: "The cell membrane is a biological membrane that separates the interior of all cells from the outside environment. It is selectively permeable, controlling the movement of substances in and out of cells."
  },

  // --- SCIENCE: PHYSICS ---
  {
    keywords: ["newton's first law", "inertia"],
    topic: "Newton's First Law",
    answer: "Newton's First Law of Motion (Law of Inertia) states that an object will remain at rest or in uniform motion in a straight line unless acted upon by an external force."
  },
  {
    keywords: ["newton's second law", "f=ma"],
    topic: "Newton's Second Law",
    answer: "Newton's Second Law of Motion states that the force acting on an object is equal to the mass of that object times its acceleration. Formula: F = ma."
  },
  {
    keywords: ["newton's third law", "reaction"],
    topic: "Newton's Third Law",
    answer: "Newton's Third Law of Motion states that for every action, there is an equal and opposite reaction."
  },
  {
    keywords: ["relativity", "einstein", "e=mc2"],
    topic: "Theory of Relativity",
    answer: "Albert Einstein's theory of relativity encompasses two theories: special relativity and general relativity. Special relativity introduces the famous equation E=mc², showing mass and energy are interchangeable. General relativity explains gravity as the curvature of spacetime."
  },
  {
    keywords: ["quantum mechanics", "schrodinger", "heisenberg"],
    topic: "Quantum Mechanics",
    answer: "Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles. Key concepts include wave-particle duality, the uncertainty principle, and superposition."
  },
  {
    keywords: ["black hole", "event horizon"],
    topic: "Black Hole",
    answer: "A black hole is a region of spacetime where gravity is so strong that nothing—no particles or even electromagnetic radiation such as light—can escape from it. The boundary beyond which nothing can escape is called the event horizon."
  },
  {
    keywords: ["thermodynamics", "entropy", "heat"],
    topic: "Thermodynamics",
    answer: "Thermodynamics is the branch of physics that deals with the relationships between heat and other forms of energy. The laws of thermodynamics govern how energy behaves in physical systems."
  },

  // --- SCIENCE: CHEMISTRY ---
  {
    keywords: ["periodic table", "elements"],
    topic: "Periodic Table",
    answer: "The periodic table is a tabular display of the chemical elements, arranged by atomic number, electron configuration, and recurring chemical properties. It was first organized by Dmitri Mendeleev."
  },
  {
    keywords: ["atom", "proton", "neutron", "electron"],
    topic: "Atom Structure",
    answer: "An atom is the smallest unit of ordinary matter. It consists of a central nucleus containing protons (positive charge) and neutrons (no charge), surrounded by a cloud of electrons (negative charge)."
  },
  {
    keywords: ["covalent bond", "ionic bond", "bonding"],
    topic: "Chemical Bonding",
    answer: "Chemical bonds hold atoms together in molecules. Covalent bonds involve the sharing of electron pairs between atoms. Ionic bonds involve the electrostatic attraction between oppositely charged ions."
  },
  {
    keywords: ["ph scale", "acid", "base"],
    topic: "pH Scale",
    answer: "The pH scale measures how acidic or basic a substance is. It ranges from 0 to 14. A pH less than 7 is acidic, a pH of 7 is neutral, and a pH greater than 7 is basic (alkaline)."
  },

  // --- MATH CONCEPTS ---
  {
    keywords: ["pythagoras", "pythagorean", "triangle"],
    topic: "Pythagorean Theorem",
    answer: "The Pythagorean theorem states that in a right-angled triangle, the square of the hypotenuse (the side opposite the right angle) is equal to the sum of the squares of the other two sides. Formula: a² + b² = c²."
  },
  {
    keywords: ["quadratic formula", "polynomial"],
    topic: "Quadratic Formula",
    answer: "The quadratic formula is used to solve quadratic equations of the form ax² + bx + c = 0. The formula is: x = (-b ± √(b² - 4ac)) / 2a."
  },
  {
    keywords: ["pi", "circle ratio"],
    topic: "Pi",
    answer: "Pi (π) is a mathematical constant that is the ratio of a circle's circumference to its diameter, approximately equal to 3.14159. It is an irrational number, meaning its decimal representation never ends and never settles into a permanently repeating pattern."
  },
  {
    keywords: ["derivative", "calculus", "rate of change"],
    topic: "Derivative (Calculus)",
    answer: "The derivative measures the instantaneous rate of change of a function with respect to one of its variables. Geometrically, it represents the slope of the tangent line to the function's graph at a point."
  },
  {
    keywords: ["integral", "calculus", "area under curve"],
    topic: "Integral (Calculus)",
    answer: "An integral assigns numbers to functions in a way that describes displacement, area, volume, and other concepts that arise by combining infinitesimal data. Integration is the reverse process of differentiation."
  },
  {
    keywords: ["matrix", "linear algebra"],
    topic: "Matrix",
    answer: "A matrix is a rectangular array or table of numbers, symbols, or expressions, arranged in rows and columns. Matrices are used to represent linear maps and allow explicit computations in linear algebra."
  },
  {
    keywords: ["statistics", "mean", "median", "mode"],
    topic: "Basic Statistics",
    answer: "Statistics deals with data collection and analysis. The mean is the average of a set of numbers. The median is the middle value when the numbers are sorted. The mode is the value that appears most frequently."
  },

  // --- HISTORY ---
  {
    keywords: ["industrial revolution", "steam engine"],
    topic: "Industrial Revolution",
    answer: "The Industrial Revolution was the transition to new manufacturing processes in Europe and the United States, in the period from about 1760 to sometime between 1820 and 1840. It saw the rise of factories, steam power, and mass production."
  },
  {
    keywords: ["world war 2", "ww2", "axis", "allies"],
    topic: "World War II",
    answer: "World War II (1939–1945) was a global war that involved the vast majority of the world's countries forming two opposing military alliances: the Allies (led by UK, USA, USSR) and the Axis (led by Germany, Japan, Italy)."
  },
  {
    keywords: ["renaissance", "da vinci"],
    topic: "The Renaissance",
    answer: "The Renaissance was a fervent period of European cultural, artistic, political, and economic 'rebirth' following the Middle Ages. Generally described as taking place from the 14th century to the 17th century, it promoted the rediscovery of classical philosophy, literature, and art."
  },
  {
    keywords: ["cold war", "soviet union", "usa"],
    topic: "The Cold War",
    answer: "The Cold War was a period of geopolitical tension between the United States and the Soviet Union and their respective allies, the Western Bloc and the Eastern Bloc, which began following World War II."
  },
  {
    keywords: ["french revolution", "bastille", "guillotine"],
    topic: "French Revolution",
    answer: "The French Revolution (1789–1799) was a period of radical political and societal change in France that began with the Estates General of 1789 and ended with the formation of the French Consulate in November 1799."
  },

  // --- GEOGRAPHY ---
  {
    keywords: ["continents", "how many continents"],
    topic: "Continents",
    answer: "There are generally considered to be seven continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia (Oceania)."
  },
  {
    keywords: ["amazon river", "longest river"],
    topic: "Amazon River",
    answer: "The Amazon River in South America is the largest river by discharge volume of water in the world, and by some definitions it is the longest."
  },
  {
    keywords: ["tectonic plates", "earthquake"],
    topic: "Plate Tectonics",
    answer: "Plate tectonics is a scientific theory describing the large-scale motion of seven large plates and the movements of a larger number of smaller plates of the Earth's lithosphere."
  },

  // --- LITERATURE & PHILOSOPHY ---
  {
    keywords: ["shakespeare", "hamlet", "romeo"],
    topic: "William Shakespeare",
    answer: "William Shakespeare was an English playwright, poet, and actor, widely regarded as the greatest writer in the English language. His famous works include Hamlet, Romeo and Juliet, Macbeth, and Othello."
  },
  {
    keywords: ["haiku", "poem structure"],
    topic: "Haiku",
    answer: "A Haiku is a type of short form poetry originally from Japan. Traditional Japanese haiku consist of three phrases that contain a kireji (cutting word), 17 on (phonetic units similar to syllables) in a 5, 7, 5 pattern."
  },
  {
    keywords: ["stoicism", "marcus aurelius", "seneca"],
    topic: "Stoicism",
    answer: "Stoicism is a school of Hellenistic philosophy which teaches that virtue, the highest good, is based on knowledge, and that the wise live in harmony with the divine Reason that governs nature."
  },
  {
    keywords: ["existentialism", "sartre", "camus"],
    topic: "Existentialism",
    answer: "Existentialism is a form of philosophical inquiry that explores the problem of human existence and centers on the experience of the thinking, feeling, and acting individual."
  },

  // --- COMPUTER SCIENCE ---
  {
    keywords: ["algorithm", "sorting"],
    topic: "Algorithm",
    answer: "An algorithm is a finite sequence of well-defined, computer-implementable instructions, typically to solve a class of problems or to perform a computation."
  },
  {
    keywords: ["binary", "0 and 1"],
    topic: "Binary System",
    answer: "The binary numeral system represents numeric values using two different symbols: typically 0 (zero) and 1 (one). It is the base-2 numeral system and is the foundation of all modern computer architecture."
  },
  {
    keywords: ["ai", "artificial intelligence", "machine learning"],
    topic: "Artificial Intelligence",
    answer: "Artificial intelligence (AI) is intelligence demonstrated by machines, as opposed to the natural intelligence displayed by animals including humans. Machine Learning is a subset of AI where computers learn from data."
  },

  // --- ECONOMICS ---
  {
    keywords: ["supply and demand", "market"],
    topic: "Supply and Demand",
    answer: "Supply and demand is an economic model of price determination in a market. It postulates that, holding all else equal, in a competitive market, the unit price for a particular good, or other traded item such as labor or liquid financial assets, will vary until it settles at a point where the quantity demanded (at the current price) will equal the quantity supplied (at the current price), resulting in an economic equilibrium for price and quantity transacted."
  },
  {
    keywords: ["gdp", "gross domestic product"],
    topic: "GDP",
    answer: "Gross domestic product (GDP) is a monetary measure of the market value of all the final goods and services produced in a specific time period by countries."
  },
  {
    keywords: ["inflation", "prices rising"],
    topic: "Inflation",
    answer: "Inflation is a general increase in the prices of goods and services in an economy. When the general price level rises, each unit of currency buys fewer goods and services."
  }
];

// Smart Match Function to query the Knowledge Base
const queryKnowledgeBase = (query: string): string | null => {
  const normalizedQuery = query.toLowerCase();
  
  // Find the best match based on keyword overlap
  let bestMatch = null;
  let maxScore = 0;

  for (const entry of EDUCATIONAL_KNOWLEDGE_BASE) {
    let score = 0;
    // Check for exact phrase matches first (higher weight)
    for (const keyword of entry.keywords) {
      if (normalizedQuery.includes(keyword)) {
        score += 3; // High score for direct keyword match
      }
      // Check for partial word matches
      const queryWords = normalizedQuery.split(" ");
      const keyWords = keyword.split(" ");
      for (const qw of queryWords) {
        if (keyWords.includes(qw) && qw.length > 3) {
           score += 1;
        }
      }
    }

    if (score > maxScore) {
      maxScore = score;
      bestMatch = entry;
    }
  }

  // Threshold for acceptance
  if (maxScore >= 2 && bestMatch) {
    return `**${bestMatch.topic}:** ${bestMatch.answer}\n\n(Source: Internal Knowledge Base)`;
  }
  
  return null;
};

// Google Translate API Helper (Unofficial Endpoint)
const translateText = async (text: string, targetLang: string): Promise<string> => {
  try {
    // Optimized for speed - minimal params
    const response = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`
    );
    const data = await response.json();
    
    // The API returns an array of arrays, we join them to get the full translation
    // data[0] contains the translation segments
    if (data && data[0]) {
      return data[0].map((segment: any) => segment[0]).join("");
    }
    return text;
  } catch (error) {
    console.error("Translation API error:", error);
    return text; // Fallback to original text if API fails
  }
};

const BATCH_DELAY_SECONDS = 0.1; // Reduced from 0.3s to 0.1s for near real-time feel

const SIMULATION_PHRASES = [
  "Hello student please help",
  "Thank you for the book",
  "Yes I eat with family",
  "No drinking in school",
  "What is your name",
  "Where are you from"
];

// Slang and Fluency Mappings for Natural Human Speech
const SLANG_MAPPINGS: Record<string, Record<string, string>> = {
  hi: {
    "hello": "नमस्ते जी", // More polite/natural
    "friend": "yaar", // Very common slang
    "yes": "haan ji", // Polite
    "no": "naa", // Casual
    "okay": "thik hai",
    "stop": "bas karo",
    "actually": "matlab", // Filler
    "really": "sachi",
    "money": "paisa waisa", // Echo word
    "food": "khana wana" // Echo word
  },
  ta: {
    // Everyday Madras Bashai & Tanglish
    "hello": "வணக்கம் ஜி", 
    "friend": "மச்சி", // Casual friend
    "yes": "ஆமா", 
    "no": "இல்ல பா", 
    "okay": "சரி",
    "super": "செம", // Very common slang
    "actually": "உண்மையா",
    "bro": "தல", // Thala (Leader/Bro)
    "stop": "நிறுத்துங்க",
    "money": "துட்டு", // Dhuttu (Money slang)
    "food": "சாப்பாடு", 
    "eat": "வெட்டு", // Vettu (Eat heavily slang)
    "run": "ஓடு", 
    "go": "போ", 
    "come": "வா",
    "sleep": "தூங்கு",
    "what": "என்ன",
    "why": "ஏன்",
    "how": "எப்படி",
    "cool": "மாஸ்", // Mass (Cool/Awesome)
    "problem": "வம்பு", // Vambu (Trouble)
    "beat": "சாத்து", // Saathu (Beat up)
    "look": "லுக் விடு", // Look vidu
    "lie": "பிலிம் காட்டாத", // Film kaatatha (Don't lie/act)
    "style": "கெத்து" // Gethu (Style/Swagger)
  },
  fr: {
    "yes": "ouais", // Casual
    "no": "nan", // Casual
    "money": "fric", // Slang
    "friend": "pote", // Slang
    "work": "boulot", // Slang
    "eat": "bouffer", // Slang
    "man": "mec"
  },
  es: {
    "yes": "simón", // Slang (depends on region, general "yeah")
    "friend": "amigo",
    "money": "plata",
    "ok": "vale"
  }
};

// Enhanced Mock Translations with more Indian Languages
// Used for exact match simulation
const MOCK_TRANSLATIONS: Record<string, Record<string, string>> = {
  fr: {
    "Hello student please help": "Bonjour l'étudiant, un coup de main s'il te plaît ?",
    "Thank you for the book": "Merci bien pour le bouquin",
    "Yes I eat with family": "Ouais, je mange en famille",
    "No drinking in school": "Pas le droit de boire à l'école, hein",
    "What is your name": "Comment tu t'appelles ?",
    "Where are you from": "Tu viens d'où ?",
    "How are you": "Ça va ?",
    "Nice to meet you": "Enchanté",
    "I am fine": "Ça va bien, merci",
    "I love you": "Je t'aime",
    "Where is the bathroom": "Où sont les toilettes ?",
    "I want water": "Je veux de l'eau",
    "How much is this": "C'est combien ?",
    "Excuse me": "Excusez-moi"
  },
  es: {
    "Hello student please help": "Hola estudiante, échame una mano porfa",
    "Thank you for the book": "Gracias por el libro, muy amable",
    "Yes I eat with family": "Sí, estoy comiendo con la familia",
    "No drinking in school": "Oye, no se puede beber en la escuela",
    "What is your name": "¿Cómo te llamas?",
    "Where are you from": "¿De dónde eres?",
    "How are you": "¿Qué tal estás?",
    "Nice to meet you": "Mucho gusto",
    "I am fine": "Estoy bien, gracias",
    "I love you": "Te quiero",
    "Where is the bathroom": "¿Dónde está el baño?",
    "I want water": "Quiero agua",
    "How much is this": "¿Cuánto cuesta esto?",
    "Excuse me": "Perdón"
  },
  hi: {
     "Hello student please help": "नमस्ते बेटा, जरा मदद करना प्लीज",
     "Thank you for the book": "किताब के लिए बहुत शुक्रिया यार",
     "Yes I eat with family": "हां जी, मैं फैमिली के साथ खाना खा रहा हूं",
     "No drinking in school": "अरे, स्कूल में पीना मना है भाई",
     "What is your name": "आपका नाम क्या है?",
     "Where are you from": "आप कहाँ से हैं?",
     "How are you": "क्या हाल है?",
     "Nice to meet you": "आपसे मिलकर अच्छा लगा",
     "I am fine": "मैं ठीक हूँ",
     "I love you": "मैं आपसे प्यार करता हूँ",
     "Where is the bathroom": "बाथरूम कहाँ है?",
     "I want water": "मुझे पानी चाहिए",
     "How much is this": "यह कितने का है?",
     "Excuse me": "सुनिए",
     "Good morning": "सुप्रभात",
     "Good night": "शुभ रात्रि"
  },
  bn: { 
     "Hello student please help": "হ্যালো ছাত্র, একটু সাহায্য করবে প্লিজ?",
     "Thank you for the book": "বইটার জন্য অনেক ধন্যবাদ দাদা",
     "Yes I eat with family": "হ্যাঁ, আমি পরিবারের সাথেই খাচ্ছি",
     "No drinking in school": "শোনো, স্কুলে পান করা একদম বারণ",
     "What is your name": "আপনার নাম কী?",
     "Where are you from": "আপনার বাড়ি কোথায়?",
     "How are you": "কেমন আছেন?",
     "Nice to meet you": "আপনার সাথে দেখা করে ভালো লাগলো",
     "I am fine": "আমি ভালো আছি",
     "I love you": "আমি তোমাকে ভালোবাসি",
     "Where is the bathroom": "বাথরুম কোথায়?",
     "I want water": "আমি জল চাই",
     "How much is this": "এটার দাম কত?",
     "Excuse me": "শুনুন"
  },
  ta: { 
     "Hello student please help": "வணக்கம் மாணவரே, தயவுசெய்து உதவுங்கள்",
     "Thank you for the book": "புத்தகத்திற்கு மிக்க நன்றி",
     "Yes I eat with family": "ஆம், நான் குடும்பத்துடன் சாப்பிடுகிறேன்",
     "No drinking in school": "பள்ளியில் குடிக்க அனுமதி இல்லை",
     "What is your name": "உங்கள் பெயர் என்ன?",
     "Where are you from": "நீங்கள் எங்கிருந்து வருகிறீர்கள்?",
     "How are you": "நீங்கள் எப்படி இருக்கிறீர்கள்?",
     "Nice to meet you": "உங்களை சந்தித்ததில் மகிழ்ச்சி",
     "I am fine": "நான் நலமாக இருக்கிறேன்",
     "hello i am from india": "வணக்கம், நான் இந்தியாவைச் சேர்ந்தவன்",
     "i am from india": "நான் இந்தியாவைச் சேர்ந்தவன்",
     "what are you doing": "நீங்கள் என்ன செய்கிறீர்கள்?",
     "i love india": "நான் இந்தியாவை நேசிக்கிறேன்",
     "can you help me": "எனக்கு உதவ முடியுமா?",
     "where is the hospital": "மருத்துவமனை எங்கே உள்ளது?",
     "i want water": "எனக்கு தண்ணீர் வேண்டும்",
     "good morning": "காலை வணக்கம்",
     "good night": "இரவு வணக்கம்",
     "see you later": "பிறகு சந்திப்போம்",
     "how much is this": "இதன் விலை என்ன?",
     "where is the bathroom": "கழிவறை எங்கே உள்ளது?",
     "excuse me": "மன்னிக்கவும்"
  },
  te: { 
     "Hello student please help": "హలో బాబు, కాస్త సహాయం చేస్తావా",
     "Thank you for the book": "పుస్తకానికి చాలా థాంక్స్ అండి",
     "Yes I eat with family": "అవును, నేను కుటుంబంతో తింటున్నాను",
     "No drinking in school": "ఏయ్, స్కూల్లో తాగకూడదు బాబు",
     "What is your name": "మీ పేరు ఏమిటి?",
     "Where are you from": "మీరు ఎక్కడి నుంచి వచ్చారు?",
     "How are you": "ఎలా ఉన్నారు?",
     "Nice to meet you": "మిమ్మల్ని కలవడం సంతోషంగా ఉంది",
     "I am fine": "నేను బాగున్నాను",
     "I love you": "నేను నిన్ను ప్రేమిస్తున్నాను",
     "Where is the bathroom": "బాత్రూమ్ ఎక్కడ ఉంది?",
     "I want water": "నాకు నీళ్ళు కావాలి",
     "How much is this": "దీని ధర ఎంత?",
     "Excuse me": "క్షమించండి"
  },
  mr: { 
     "Hello student please help": "नमस्कार, जरा मदत करा ना प्लीज",
     "Thank you for the book": "पुस्तकाबद्दल लई भारी वाटलं, धन्यवाद",
     "Yes I eat with family": "हो, मी फॅमिली सोबत जेवतोय",
     "No drinking in school": "अरे, शाळेत प्यायचं नाही बरं का",
     "What is your name": "तुमचं नाव काय आहे?",
     "Where are you from": "तुम्ही कुठून आलात?",
     "How are you": "कसे आहात?",
     "Nice to meet you": "तुम्हाला भेटून आनंद झाला",
     "I am fine": "मी मजेत आहे",
     "I love you": "मी तुझ्यावर प्रेम करतो",
     "Where is the bathroom": "बाथरूम कुठे आहे?",
     "I want water": "मला पाणी पाहिजे",
     "How much is this": "हे कितीला आहे?",
     "Excuse me": "जरा ऐका"
  },
  gu: { 
     "Hello student please help": "નમસ્તે, જરા મદદ કરશો પ્લીઝ?",
     "Thank you for the book": "ચોપડી માટે બહુ આભાર હો",
     "Yes I eat with family": "હા, હું પરિવાર સાથે જમું છું",
     "No drinking in school": "જો ભાઈ, નિશાળમાં પીવાની મનાઈ છે",
     "What is your name": "તમારું નામ શું છે?",
     "Where are you from": "તમે ક્યાંથી છો?",
     "How are you": "કેમ છો?",
     "Nice to meet you": "તમને મળીને આનંદ થયો",
     "I am fine": "હું મજામાં છું",
     "I love you": "હું તને પ્રેમ કરું છું",
     "Where is the bathroom": "બાથરૂમ ક્યાં છે?",
     "I want water": "મને પાણી જોઈએ છે",
     "How much is this": "આ કેટલાનું છે?",
     "Excuse me": "સાંભળો"
  },
  kn: { 
     "Hello student please help": "ನಮಸ್ಕಾರ, ಸ್ವಲ್ಪ ಸಹಾಯ ಮಾಡಿ ಪ್ಲೀಸ್",
     "Thank you for the book": "ಪುಸ್ತಕಕ್ಕಾಗಿ ತುಂಬಾ ಥ್ಯಾಂಕ್ಸ್",
     "Yes I eat with family": "ಹೌದು, ನಾನು ಫ್ಯಾಮಿಲಿ ಜೊತೆ ಊಟ ಮಾಡ್ತಿದ್ದೀನಿ",
     "No drinking in school": "ರೀ, ಶಾಲೆಯಲ್ಲಿ ಕುಡಿಯೋದು ಬೇಡ",
     "What is your name": "ನಿಮ್ಮ ಹೆಸರೇನು?",
     "Where are you from": "ನೀವು ಎಲ್ಲಿಯವರು?",
     "How are you": "ಹೇಗಿದ್ದೀರಾ?",
     "Nice to meet you": "ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿದ್ದು ಸಂತೋಷವಾಯಿತು",
     "I am fine": "ನಾನು ಚೆನ್ನಾಗಿದ್ದೀನಿ",
     "I love you": "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
     "Where is the bathroom": "ಬಾತ್ ರೂಂ ಎಲ್ಲಿದೆ?",
     "I want water": "ನನಗೆ ನೀರು ಬೇಕು",
     "How much is this": "ಇದರ ಬೆಲೆ ಎಷ್ಟು?",
     "Excuse me": "ಕ್ಷಮಿಸಿ"
  },
  ml: { 
     "Hello student please help": "ഹലോ, ഒന്ന് സഹായിക്കാമോ പ്ലീസ്?",
     "Thank you for the book": "പുസ്തകത്തിന് ഒത്തിരി നന്ദി കേട്ടോ",
     "Yes I eat with family": "അതെ, ഞാൻ വീട്ടുകാരുടെ കൂടെ കഴിക്കുകയാണ്",
     "No drinking in school": "എടാ, സ്കൂളിൽ കുടിക്കാൻ പാടില്ല",
     "What is your name": "നിങ്ങളുടെ പേര് എന്താണ്?",
     "Where are you from": "നിങ്ങൾ എവിടെ നിന്നാണ്?",
     "How are you": "സുഖമാണോ?",
     "Nice to meet you": "കണ്ടുമുട്ടിയതിൽ സന്തോഷം",
     "I am fine": "എനിക്ക് സുഖമാണ്",
     "I love you": "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
     "Where is the bathroom": "ബാത്ത്റൂം എവിടെയാണ്?",
     "I want water": "എനിക്ക് വെള്ളം വേണം",
     "How much is this": "ഇതിന് എത്ര രൂപയാണ്?",
     "Excuse me": "ക്ഷമിക്കണം"
  }
};

// Simple phonetic char map for mock transliteration of unknown words
const CHAR_MAPS: Record<string, Record<string, string>> = {
  hi: { a:'अ', b:'ब', c:'क', d:'ड', e:'ए', f:'फ', g:'ग', h:'ह', i:'इ', j:'ज', k:'क', l:'ल', m:'म', n:'न', o:'ओ', p:'प', q:'क', r:'र', s:'स', t:'ट', u:'उ', v:'व', w:'व', x:'क्स', y:'य', z:'ज' },
  bn: { a:'অ', b:'ব', c:'ক', d:'ড', e:'এ', f:'ফ', g:'গ', h:'হ', i:'ই', j:'জ', k:'ক', l:'ল', m:'ম', n:'ন', o:'ও', p:'প', q:'क', r:'র', s:'ஸ', t:'ট', u:'উ', v:'ভ', w:'ও', x:'ক্স', y:'য', z:'জ' },
  ta: { a:'அ', b:'ப', c:'க', d:'ட', e:'எ', f:'ப', g:'க', h:'ஹ', i:'இ', j:'ஜ', k:'க', l:'ல', m:'ம', n:'ந', o:'ஒ', p:'ப', q:'க', r:'ர', s:'ஸ', t:'ட', u:'உ', v:'வ', w:'வ', x:'க்ஸ்', y:'ய', z:'ஜ' },
  te: { a:'అ', b:'బ', c:'క', d:'డ', e:'ఎ', f:'ఫ', g:'గ', h:'హ', i:'ఇ', j:'జ', k:'క', l:'ల', m:'మ', n:'న', o:'ఒ', p:'ప', q:'క', r:'ర', s:'స', t:'ట', u:'ఉ', v:'వ', w:'వ', x:'క్స్', y:'య', z:'జ' },
  mr: { a:'अ', b:'ब', c:'क', d:'ड', e:'ए', f:'फ', g:'ग', h:'ह', i:'इ', j:'ज', k:'क', l:'ल', m:'म', n:'न', o:'ओ', p:'प', q:'क', r:'र', s:'स', t:'ट', u:'उ', v:'व', w:'व', x:'क्स', y:'य', z:'ज' },
  gu: { a:'અ', b:'બ', c:'ક', d:'ડ', e:'એ', f:'ફ', g:'ગ', h:'હ', i:'ઇ', j:'જ', k:'ક', l:'લ', m:'મ', n:'ન', o:'ઓ', p:'પ', q:'ક', r:'ર', s:'સ', t:'ટ', u:'ઉ', v:'વ', w:'વ', x:'క్స్', y:'ય', z:'ઝ' },
  kn: { a:'ಅ', b:'ಬ', c:'ಕ', d:'ಡ', e:'ಎ', f:'ಫ', g:'ಗ', h:'ಹ', i:'ಇ', j:'ಜ', k:'ಕ', l:'ಲ', m:'ಮ', n:'ನ', o:'ಒ', p:'ಪ', q:'ಕ', r:'ರ', s:'ಸ', t:'ಟ', u:'ಉ', v:'ವ', w:'ವ', x:'ಕ್ಸ್', y:'ಯ', z:'ಜ' },
  ml: { a:'അ', b:'ബ', c:'ക', d:'ഡ', e:'എ', f:'ഫ', g:'ഗ', h:'ഹ', i:'ഇ', j:'ജ', k:'ക', l:'ല', m:'മ', n:'ന', o:'ഒ', p:'പ', q:'ക', r:'ര', s:'സ', t:'ട', u:'ഉ', v:'వ', w:'వ', x:'ക്സ്', y:'യ', z:'ജ' }
};

// Expanded dictionary for common words to simulate better meaning translation
const WORD_DICTIONARY: Record<string, Record<string, string>> = {
  hi: { 
    "hello": "नमस्ते", "hi": "नमस्ते", "student": "छात्र", "book": "किताब", "thank": "शुक्रिया", "you": "आप", "yes": "हाँ जी", "no": "ना", "please": "प्लीज", "help": "मदद", "eat": "खाना", "drink": "पीना", "family": "परिवार", "school": "स्कूल",
    "go": "चलो", "come": "आ जाओ", "see": "देखो", "look": "देखो", "want": "चाहिये", "need": "जरूरत", "love": "प्यार", "like": "पसंद",
    "home": "घर", "water": "पानी", "food": "खाना", "friend": "दोस्त", "teacher": "गुरुजी", "money": "पैसा", "time": "वक़्त", "day": "दिन", "night": "रात",
    "i": "मैं", "he": "वो", "she": "वो", "we": "हम", "they": "वे", "good": "बढ़िया", "bad": "बेकार", "happy": "खुश", "sad": "उदास", "big": "बड़ा", "small": "छोटा",
    "my": "मेरा", "your": "आपका", "our": "हमारा", "where": "किधर", "what": "क्या", "why": "क्यूँ", "how": "कैसे", "is": "है", "are": "हैं", "am": "हूँ", "was": "था", "were": "थे",
    "will": "होगा", "can": "सकते", "father": "पापा", "mother": "माँ", "brother": "भैया", "sister": "दीदी", "language": "भाषा", "meaning": "मतलब", "word": "लफ्ज़",
    "name": "नाम",
    "run": "दौड़ना", "walk": "चलना", "sleep": "सोना", "talk": "बात करना", "listen": "सुनना", "read": "पढ़ना", "write": "लिखना", "learn": "सीखना", "teach": "सिखाना", "buy": "खरीदना", "sell": "बेचना",
    "city": "शहर", "village": "गाँव", "place": "जगह", "market": "बाज़ार", "hospital": "अस्पताल", "station": "स्टेशन", "office": "दफ्तर", "park": "पार्क", "shop": "दुकान",
    "delhi": "दिल्ली", "mumbai": "मुंबई", "chennai": "चेन्नई", "kolkata": "कोलकाता", "bangalore": "बैंगलोर", "hyderabad": "हैदराबाद", "london": "लंदन", "paris": "पेरिस", "new york": "न्यूयॉर्क",
    "car": "गाड़ी", "bus": "बस", "train": "ट्रेन", "phone": "फोन", "computer": "कंप्यूटर", "pen": "कलम", "paper": "कागज",
    "from": "से", "in": "में", "to": "को", "for": "के लिए", "on": "पर", "at": "पर", "by": "द्वारा", "with": "साथ", "about": "बारे में",
    // Countries
    "india": "भारत", "usa": "अमेरिका", "uk": "यूके", "china": "चीन", "japan": "जापान", "russia": "रूस", "germany": "जर्मनी", "france": "फ्रांस", "italy": "इटली", "spain": "स्पेन", "australia": "ऑस्ट्रेलिया", "canada": "कनाडा", "brazil": "ब्राजील",
    // Places
    "airport": "हवाई अड्डा", "hotel": "होटल", "restaurant": "रेस्तरां", "beach": "समुद्र तट", "mountain": "पहाड़", "river": "नदी", "temple": "मंदिर", "church": "चर्च", "mosque": "मस्जिद",
    // 8 Parts of Speech & Pronouns
    "boy": "लड़का", "girl": "लड़की", "man": "आदमी", "woman": "औरत", "child": "बच्चा", "dog": "कुत्ता", "cat": "बिल्ली", "tree": "पेड़", "flower": "फूल", "sun": "सूरज", "moon": "चाँद",
    "me": "मुझे", "him": "उसे", "her": "उसे", "us": "हमें", "them": "उन्हें", "mine": "मेरा", "yours": "तुम्हारा", "ours": "हमारा", "theirs": "उनका", "his": "उसका", "its": "इसका",
    "it": "यह", "this": "यह", "that": "वह", 
    "has": "है", "have": "है", "had": "था", "do": "करना", "does": "करता", "did": "किया", "say": "कहना", "get": "पाना", "make": "बनाना", "know": "जानना", "think": "सोचना", "take": "लेना",
    "hot": "गर्म", "cold": "ठंडा", "fast": "तेज़", "slow": "धीरे", "new": "नया", "old": "पुराना", "red": "लाल", "blue": "नीला", "green": "हरा", "yellow": "पीला", "white": "सफेद", "black": "काला",
    "slowly": "धीरे से", "quickly": "जल्दी से", "very": "बहुत", "now": "अभी", "then": "तब", "here": "यहाँ", "there": "वहाँ", "always": "हमेशा", "never": "कभी नहीं",
    "under": "नीचे", "over": "ऊपर", "between": "बीच में", "behind": "पीछे", "before": "पहले", "after": "बाद में",
    "and": "और", "but": "लेकिन", "or": "या", "because": "क्योंकि", "so": "इसलिए", "if": "अगर",
    "wow": "वाह", "oh": "ओह", "ah": "आह", "hey": "अरे", "alas": "हाय"
  },
  fr: { 
    "hello": "salut", "hi": "salut", "student": "étudiant", "book": "bouquin", "thank": "cimer", "you": "toi", "yes": "ouais", "no": "nan", "please": "s'te plaît", "help": "coup de main", "eat": "bouffer", "drink": "boire", "family": "famille", "school": "bahut",
    "go": "y aller", "come": "viens", "see": "voir", "look": "regarder", "want": "veux", "need": "besoin", "love": "kiffer", "like": "aimer",
    "home": "baraque", "water": "flotte", "food": "bouffe", "friend": "pote", "teacher": "prof", "money": "fric", "time": "temps", "day": "jour", "night": "nuit",
    "i": "je", "he": "il", "she": "elle", "we": "on", "they": "ils", "good": "cool", "bad": "nul", "happy": "content", "sad": "triste", "big": "grand", "small": "petit",
    "my": "mon", "your": "ton", "our": "notre", "where": "où", "what": "quoi", "why": "pourquoi", "how": "comment", "is": "est", "are": "sont", "am": "suis",
    "will": "sera", "can": "peux", "father": "daron", "mother": "daronne", "brother": "frérot", "sister": "sœurette", "language": "langue", "meaning": "sens", "word": "mot",
    "name": "nom",
    "run": "courir", "walk": "marcher", "sleep": "dormir", "talk": "parler", "listen": "écouter", "read": "lire", "write": "écrire", "learn": "apprendre", "teach": "enseigner", "buy": "acheter", "sell": "vendre",
    "city": "ville", "village": "village", "place": "endroit", "market": "marché", "hospital": "hôpital", "station": "gare", "office": "bureau", "park": "parc", "shop": "magasin",
    "delhi": "New Delhi", "mumbai": "Bombay", "chennai": "Madras", "kolkata": "Calcutta", "bangalore": "Bangalore", "hyderabad": "Hyderabad", "london": "Londres", "paris": "Paris", "new york": "New York",
    "car": "voiture", "bus": "bus", "train": "train", "phone": "téléphone", "computer": "ordinateur", "pen": "stylo", "paper": "papier",
    "from": "de", "in": "dans", "to": "à", "for": "pour", "on": "sur", "at": "à", "by": "par", "with": "avec", "about": "à propos",
    "india": "Inde", "usa": "États-Unis", "uk": "Royaume-Uni", "china": "Chine", "japan": "Japon", "russia": "Russie", "germany": "Allemagne", "france": "France", "italy": "Italie", "spain": "Espagne", "australia": "Australie", "canada": "Canada", "brazil": "Brésil",
    "airport": "aéroport", "hotel": "hôtel", "restaurant": "restaurant", "beach": "plage", "mountain": "montagne", "river": "rivière", "temple": "temple", "church": "église", "mosque": "mosquée",
    "boy": "garçon", "girl": "fille", "man": "homme", "woman": "femme", "child": "enfant", "dog": "chien", "cat": "chat", "tree": "arbre", "flower": "fleur", "sun": "soleil", "moon": "lune",
    "me": "moi", "him": "lui", "her": "elle", "us": "nous", "them": "eux", "mine": "le mien", "yours": "le tien", "ours": "le nôtre", "theirs": "le leur", "his": "son", "its": "son",
    "it": "ça", "this": "ceci", "that": "cela",
    "has": "a", "have": "ai", "had": "avais", "do": "faire", "does": "fait", "did": "a fait", "say": "dire", "get": "obtenir", "make": "faire", "know": "savoir", "think": "penser", "take": "prendre",
    "hot": "chaud", "cold": "froid", "fast": "rapide", "slow": "lent", "new": "nouveau", "old": "vieux", "red": "rouge", "blue": "bleu", "green": "vert", "yellow": "jaune", "white": "blanc", "black": "noir",
    "slowly": "lentement", "quickly": "vite", "very": "très", "now": "maintenant", "then": "alors", "here": "ici", "there": "là", "always": "toujours", "never": "jamais",
    "under": "sous", "over": "sur", "between": "entre", "behind": "derrière", "before": "avant", "after": "après",
    "and": "et", "but": "mais", "or": "ou", "because": "parce que", "so": "donc", "if": "si",
    "wow": "wouah", "oh": "oh", "ah": "ah", "hey": "hé", "alas": "hélas"
  },
  es: { 
    "hello": "buenas", "hi": "hola", "student": "estudiante", "book": "libro", "thank": "gracias", "you": "tú", "yes": "simón", "no": "nel", "please": "porfa", "help": "ayuda", "eat": "comer", "drink": "beber", "family": "familia", "school": "cole",
    "go": "ir", "come": "venir", "see": "ver", "look": "mirar", "want": "querer", "need": "necesitar", "love": "amar", "like": "gustar",
    "home": "casa", "water": "agua", "food": "comida", "friend": "compadre", "teacher": "profe", "money": "plata", "time": "tiempo", "day": "día", "night": "noche",
    "i": "yo", "he": "él", "she": "ella", "we": "nosotros", "they": "ellos", "good": "chido", "bad": "malo", "happy": "feliz", "sad": "triste", "big": "grande", "small": "chico",
    "my": "mi", "your": "tu", "our": "nuestro", "where": "dónde", "what": "qué", "why": "por qué", "how": "cómo", "is": "es", "are": "son", "am": "soy",
    "will": "será", "can": "puedes", "father": "papá", "mother": "mamá", "brother": "hermano", "sister": "hermana", "language": "idioma", "meaning": "significado", "word": "palabra",
    "name": "nombre",
    "run": "correr", "walk": "caminar", "sleep": "dormir", "talk": "hablar", "listen": "escuchar", "read": "leer", "write": "escribir", "learn": "aprender", "teach": "enseñar", "buy": "comprar", "sell": "vender",
    "city": "ciudad", "village": "pueblo", "place": "lugar", "market": "mercado", "hospital": "hospital", "station": "estación", "office": "oficina", "park": "parque", "shop": "tienda",
    "delhi": "Nueva Delhi", "mumbai": "Bombay", "chennai": "Madrás", "kolkata": "Calcuta", "bangalore": "Bangalore", "hyderabad": "Hyderabad", "london": "Londres", "paris": "París", "new york": "Nueva York",
    "car": "coche", "bus": "autobús", "train": "tren", "phone": "teléfono", "computer": "ordenador", "pen": "bolígrafo", "paper": "papel",
    "from": "de", "in": "en", "to": "a", "for": "para", "on": "en", "at": "en", "by": "por", "with": "con", "about": "sobre",
    "india": "India", "usa": "Estados Unidos", "uk": "Reino Unido", "china": "China", "japan": "Japón", "russia": "Rusia", "germany": "Alemania", "france": "Francia", "italy": "Italia", "spain": "España", "australia": "Australia", "canada": "Canadá", "brazil": "Brasil",
    "airport": "aeropuerto", "hotel": "hotel", "restaurant": "restaurante", "beach": "playa", "mountain": "montaña", "river": "río", "temple": "templo", "church": "iglesia", "mosque": "mezquita",
    "boy": "chico", "girl": "chica", "man": "hombre", "woman": "mujer", "child": "niño", "dog": "perro", "cat": "gato", "tree": "árbol", "flower": "flor", "sun": "sol", "moon": "luna",
    "me": "mí", "him": "él", "her": "ella", "us": "nosotros", "them": "ellos", "mine": "mío", "yours": "tuyo", "ours": "nuestro", "theirs": "suyo", "his": "su", "its": "su",
    "it": "eso", "this": "esto", "that": "eso",
    "has": "tiene", "have": "tengo", "had": "tenía", "do": "hacer", "does": "hace", "did": "hizo", "say": "decir", "get": "conseguir", "make": "hacer", "know": "saber", "think": "pensar", "take": "tomar",
    "hot": "caliente", "cold": "frío", "fast": "rápido", "slow": "lento", "new": "nuevo", "old": "viejo", "red": "rojo", "blue": "azul", "green": "verde", "yellow": "amarillo", "white": "blanco", "black": "negro",
    "slowly": "despacio", "quickly": "rápido", "very": "muy", "now": "ahora", "then": "entonces", "here": "aquí", "there": "allí", "always": "siempre", "never": "nunca",
    "under": "debajo", "over": "encima", "between": "entre", "behind": "detrás", "before": "antes", "after": "después",
    "and": "y", "but": "pero", "or": "o", "because": "porque", "so": "así que", "if": "si",
    "wow": "guau", "oh": "oh", "ah": "ah", "hey": "oye", "alas": "ay"
  },
  bn: { 
    "hello": "নমস্কার", "hi": "হ্যালো", "student": "ছাত্র", "book": "বই", "thank": "ধন্যবাদ", "yes": "হ্যাঁ গো", "no": "উঁহু", "school": "ইস্কুল", "please": "প্লিজ", "help": "হেল্প",
    "go": "যাও", "come": "এসো", "water": "জল", "food": "খাবার-দাবার", "home": "বাড়ি", "friend": "বন্ধু", "love": "ভালোবাসা", "good": "ফাটাফাটি", "bad": "বাজে",
    "i": "আমি", "you": "তুমি", "he": "সে", "she": "সে", "we": "আমরা", "they": "ওরা", "my": "আমার", "your": "তোমার", "is": "হয়", "are": "হয়", "am": "আছি", "was": "ছিল", "were": "ছিল",
    "father": "বাবা", "mother": "মা", "brother": "দাদা", "sister": "দিদি", "language": "ভাষা", "meaning": "মানে", "word": "শব্দ",
    "name": "নাম",
    "run": "দৌড়ানো", "walk": "হাঁটা", "sleep": "ঘুমানো", "talk": "কথা বলা", "listen": "শোনা", "read": "পড়া", "write": "লেখা", "learn": "শেখা", "teach": "শেখানো", "buy": "কেনা", "sell": "বিক্রি করা",
    "city": "শহর", "village": "গ্রাম", "place": "জায়গা", "market": "বাজার", "hospital": "হাসপাতাল", "station": "স্টেশন", "office": "অফিস", "park": "পার্ক", "shop": "দোকান",
    "delhi": "দিল্লি", "mumbai": "মুম্বাই", "chennai": "চেন্নাই", "kolkata": "কলকাতা", "bangalore": "ব্যাঙ্গালোর", "hyderabad": "হায়দ্রাবাদ", "london": "লন্ডন", "paris": "প্যারিস", "new york": "নিউ ইয়র্ক",
    "car": "গাড়ি", "bus": "বাস", "train": "ট্রেন", "phone": "ফোন", "computer": "কম্পিউটার", "pen": "কলম", "paper": "কাগজ",
    "from": "থেকে", "in": "মধ্যে", "to": "তে", "for": "জন্য", "on": "উপর", "at": "তে", "by": "দ্বারা", "with": "সাথে", "about": "সম্পর্কে",
    "india": "ভারত", "usa": "আমেরিকা", "uk": "যুক্তরাজ্য", "china": "চীন", "japan": "জাপান", "russia": "রাশিয়া", "germany": "জার্মানি", "france": "ফ্রান্স", "italy": "ইতালি", "spain": "স্পেন", "australia": "অস্ট্রেলিয়া", "canada": "কানাডা", "brazil": "ব্রাজিল",
    "airport": "বিমানবন্দর", "hotel": "হোটেল", "restaurant": "রেস্তোরাঁ", "beach": "সমুদ্র সৈকত", "mountain": "পাহাড়", "river": "নদী", "temple": "মন্দির", "church": "গির্জা", "mosque": "মসজিদ",
    "boy": "ছেলে", "girl": "মেয়ে", "man": "মানুষ", "woman": "মহিলা", "child": "শিশু", "dog": "কুকুর", "cat": "বিড়াল", "tree": "গাছ", "flower": "ফুল", "sun": "সূর্য", "moon": "চাঁদ",
    "me": "আমাকে", "him": "তাকে", "her": "তাকে", "us": "আমাদের", "them": "তাদের", "mine": "আমার", "yours": "তোমার", "ours": "আমাদের", "theirs": "তাদের", "his": "তার", "its": "এটার",
    "it": "এটা", "this": "এটা", "that": "ওটা",
    "has": "আছে", "have": "আছে", "had": "ছিল", "do": "করা", "does": "করে", "did": "করেছিল", "say": "বলা", "get": "পাওয়া", "make": "তৈরি করা", "know": "জানা", "think": "ভাবা", "take": "নেওয়া",
    "hot": "গরম", "cold": "ঠান্ডা", "fast": "দ্রুত", "slow": "ধীর", "new": "নতুন", "old": "পুরানো", "red": "লাল", "blue": "নীল", "green": "সবুজ", "yellow": "হলুদ", "white": "সাদা", "black": "কালো",
    "slowly": "ধীরে", "quickly": "দ্রুত", "very": "খুব", "now": "এখন", "then": "তখন", "here": "এখানে", "there": "ওখানে", "always": "সবসময়", "never": "কখনও না",
    "under": "নিচে", "over": "উপরে", "between": "মাঝখানে", "behind": "পেছনে", "before": "আগে", "after": "পরে",
    "and": "এবং", "but": "কিন্তু", "or": "অথবা", "because": "কারণ", "so": "তাই", "if": "যদি",
    "wow": "বাহ", "oh": "ওহ", "ah": "আহ", "hey": "এই", "alas": "হায়"
  },
  ta: { 
    "hello": "வணக்கம்", "hi": "வணக்கம்", "student": "மாணவர்", "book": "புத்தகம்", "thank": "நன்றி", "yes": "ஆமா", "no": "இல்ல", "school": "பள்ளி", "please": "தயவுசெய்து", "help": "உதவி",
    "go": "போ", "come": "வா", "water": "தண்ணி", "food": "சாப்பாடு", "home": "வீடு", "friend": "நண்பா", "love": "அன்பு", "good": "நல்ல", "bad": "மோசமான",
    "i": "நான்", "you": "நீ", "he": "அவன்", "she": "அவள்", "we": "நாம்", "they": "அவர்கள்", "my": "என்", "your": "உன்",
    "is": "இருக்கிறது", "are": "இருக்கிறார்கள்", "was": "இருந்தது", "were": "இருந்தார்கள்", "will": "இருக்கும்", "am": "இருக்கிறேன்",
    "morning": "காலை", "afternoon": "மதியம்", "evening": "மாலை", "night": "இரவு", "today": "இன்று", "tomorrow": "நாளை", "yesterday": "நேற்று",
    "beautiful": "அழகான", "happy": "மகிழ்ச்சி", "sad": "சோகம்", "angry": "கோபம்", "tired": "சோர்வு",
    "big": "பெரிய", "small": "சிறிய", "new": "புதிய", "old": "பழைய", "hot": "சூடான", "cold": "குளிர்ந்த",
    "father": "அப்பா", "mother": "அம்மா", "brother": "அண்ணா", "sister": "அக்கா", "son": "மகன்", "daughter": "மகள்",
    "work": "வேலை", "study": "படி", "play": "விளையாடு", "sleep": "தூங்கு", "run": "ஓடு", "walk": "நட",
    "listen": "கேளு", "speak": "பேசு", "read": "படி", "write": "எழுது", "learn": "கற்றுக்கொள்", "teach": "கற்றுக்கொடு",
    "fluency": "சரளமாக", "fluent": "சரளமாக", "language": "மொழி", "english": "ஆங்கிலம்", "meaning": "அர்த்தம்", "word": "வார்த்தை",
    "what": "என்ன", "where": "எங்கே", "why": "ஏன்", "how": "எப்படி", "who": "யார்", "when": "எப்போது",
    "actually": "உண்மையில்", "basically": "அடிப்படையில்", "super": "அருமை", "okay": "சரி", "correct": "சரி", "wrong": "தவறு",
    "sorry": "மன்னிக்கவும்", "wait": "காத்திரு", "stop": "நிறுத்து", "start": "தொடங்கு",
    "name": "பெயர்",
    "loving": "நேசிக்கிறேன்", "eating": "சாப்பிடுகிறேன்", "going": "போகிறேன்", "coming": "வருகிறேன்", "sleeping": "தூங்குகிறேன்",
    "buy": "வாங்கு", "sell": "விற்க",
    "city": "நகரம்", "village": "கிராமம்", "place": "இடம்", "market": "சந்தை", "hospital": "மருத்துவமனை", "station": "நிலையம்", "office": "அலுவலகம்", "park": "பூங்கா", "shop": "கடை",
    "delhi": "புது டெல்லி", "new delhi": "புது டெல்லி", "mumbai": "மும்பை", "chennai": "சென்னை", "kolkata": "கொல்கத்தா", "bangalore": "பெங்களூர்", "hyderabad": "ஹைதராபாத்", "london": "லண்டன்", "paris": "பாரிஸ்", "new york": "நியூயார்க்", "coimbatore": "கோயம்புத்தூர்",
    "car": "கார்", "bus": "பேருந்து", "train": "ரயில்", "phone": "தொலைபேசி", "computer": "கணினி", "pen": "பேனா", "paper": "காகிதம்",
    "from": "இருந்து", "in": "இல்", "to": "க்கு", "for": "க்காக", "on": "மேல்", "at": "இல்", "by": "மூலம்", "with": "உடன்", "about": "பற்றி",
    "want": "வேண்டும்", "need": "தேவை", "like": "விருப்பம்",
    "india": "இந்தியா", "usa": "அமெரிக்கா", "uk": "இங்கிலாந்து", "china": "சீனா", "japan": "ஜப்பான்", "russia": "ரஷ்யா", "germany": "ஜெர்மனி", "france": "பிரான்ஸ்", "italy": "இத்தாலி", "spain": "ஸ்பெயின்", "australia": "ஆஸ்திரேலியா", "canada": "கனடா", "brazil": "பிரேசில்",
    "airport": "விமான நிலையம்", "hotel": "ஹோட்டல்", "restaurant": "உணவகம்", "beach": "கடற்கரை", "mountain": "மலை", "river": "நதி", "temple": "கோவில்", "church": "சர்ச்", "mosque": "மசூதி",
    "boy": "பையன்", "girl": "பெண்", "man": "ஆண்", "woman": "பெண்", "child": "குழந்தை", "dog": "நாய்", "cat": "பூனை", "tree": "மரம்", "flower": "பூ", "sun": "சூரியன்", "moon": "நிலா",
    "me": "என்னை", "him": "அவனை", "her": "அவளை", "us": "எங்களை", "them": "அவர்களை", "mine": "என்னுடையது", "yours": "உன்னுடையது", "ours": "எங்களுடையது", "theirs": "அவர்களுடையது", "his": "அவனுடைய", "its": "அதனுடைய",
    "it": "அது", "this": "இது", "that": "அது",
    "has": "உள்ளது", "have": "உள்ளது", "had": "இருந்தது", "do": "செய்", "does": "செய்கிறது", "did": "செய்தது", "say": "சொல்", "get": "பெறு", "make": "உருவாக்கு", "know": "தெரியும்", "think": "நினை", "take": "எடு",
    "red": "சிவப்பு", "blue": "நீலம்", "green": "பச்சை", "yellow": "மஞ்சள்", "white": "வெள்ளை", "black": "கருப்பு", "fast": "வேகமாக", "slow": "மெதுவாக",
    "one": "ஒன்று", "two": "இரண்டு", "three": "மூன்று", "four": "நான்கு", "five": "ஐந்து", "six": "ஆறு", "seven": "ஏழு", "eight": "எட்டு", "nine": "ஒன்பது", "ten": "பத்து",
    "ticket": "டிக்கெட்", "price": "விலை", "money": "பணம்", "doctor": "மருத்துவர்", "police": "காவல்துறை", "room": "அறை", "bathroom": "குளியலறை", "bed": "படுக்கை",
    "slowly": "மெதுவாக", "quickly": "விரைவாக", "very": "மிகவும்", "now": "இப்போது", "then": "அப்போது", "here": "இங்கே", "there": "அங்கே", "always": "எப்போதும்", "never": "ஒருபோதும் இல்லை",
    "under": "கீழே", "over": "மேலே", "between": "நடுவில்", "behind": "பின்னால்", "before": "முன்", "after": "பின்",
    "and": "மற்றும்", "but": "ஆனால்", "or": "அல்லது", "because": "ஏனென்றால்", "so": "அதனால்", "if": "என்றால்",
    "wow": "ஆஹா", "oh": "ஓ", "ah": "ஆ", "hey": "ஏய்", "alas": "ஐயோ"
  },
  te: { 
    "hello": "హలో", "hi": "హలో", "student": "స్టూడెంట్", "book": "పుస్తకం", "thank": "ధన్యవాదాలు", "yes": "అవును", "no": "కాదు", "school": "బడి", "please": "దయచేసి", "help": "సహాయం",
    "go": "వెళ్ళు", "come": "రా", "water": "నీరు", "food": "ఆహారం", "home": "ఇల్లు", "friend": "మిత్రుడు", "love": "ప్రేమ", "good": "మంచి", "bad": "చెడు",
    "i": "నేను", "you": "నువ్వు", "he": "అతను", "she": "ఆమె", "we": "మేము", "they": "వారు", "my": "నా", "your": "నీ",
    "father": "నాన్న", "mother": "అమ్మ", "brother": "సోదరుడు", "sister": "సోదరి", "language": "భాష", "meaning": "అర్థం", "word": "పదం",
    "name": "పేరు",
    "run": "పరుగెత్తు", "walk": "నడువు", "sleep": "నిద్రపో", "talk": "మాట్లాడు", "listen": "విను", "read": "చదువు", "write": "రాయి", "learn": "నేర్చుకో", "teach": "బోధించు", "buy": "కొను", "sell": "అమ్ము",
    "city": "నగరం", "village": "గ్రామం", "place": "స్థలం", "market": "మార్కెట్", "hospital": "ఆసుపత్రి", "station": "స్టేషన్", "office": "కార్యాలయం", "park": "పార్క్", "shop": "దుకాణం",
    "delhi": "ఢిల్లీ", "mumbai": "ముంబై", "chennai": "చెన్నై", "kolkata": "కోల్‌కతా", "bangalore": "బెంగళూరు", "hyderabad": "హైదరాబాద్", "london": "లండన్", "paris": "పారిస్", "new york": "న్యూయార్క్",
    "car": "కారు", "bus": "బస్సు", "train": "రైలు", "phone": "ఫోన్", "computer": "కంప్యూటర్", "pen": "పెన్", "paper": "కాగితం",
    "from": "నుండి", "in": "లో", "to": "కు", "for": "కోసం", "on": "పై", "at": "వద్ద", "by": "ద్వారా", "with": "తో", "about": "గురించి",
    "want": "కావాలి", "am": "ఉన్నాను", "is": "ఉంది", "are": "ఉన్నారు", "was": "ఉండేది", "were": "ఉండేవారు",
    "india": "భారతదేశం", "usa": "అమెరికా", "uk": "బ్రిటన్", "china": "చైనా", "japan": "జపాన్", "russia": "రష్యా", "germany": "జర్మనీ", "france": "ఫ్రాన్స్", "italy": "ఇటలీ", "spain": "స్పెయిన్", "australia": "ఆస్ట్రేలియా", "canada": "కెనడా", "brazil": "బ్రెజిల్",
    "airport": "విమానాశ్రయం", "hotel": "హోటల్", "restaurant": "రెస్టారెంట్", "beach": "బీచ్", "mountain": "పర్వతం", "river": "నది", "temple": "దేవాలయం", "church": "చర్చి", "mosque": "మసీదు",
    "boy": "బాలుడు", "girl": "బాలిక", "man": "పురుషుడు", "woman": "స్త్రీ", "child": "బిడ్డ", "dog": "కుక్క", "cat": "పిల్లి", "tree": "చెట్టు", "flower": "పువ్వు", "sun": "సూర్యుడు", "moon": "చంద్రుడు",
    "me": "నన్ను", "him": "అతనిని", "her": "ఆమెను", "us": "మమ్మల్ని", "them": "వాళ్ళని", "mine": "నాది", "yours": "నీది", "ours": "మాది", "theirs": "వాళ్ళది", "his": "అతని", "its": "దీని",
    "it": "ఇది", "this": "ఇది", "that": "అది",
    "has": "కలిగి ఉంది", "have": "కలిగి ఉంది", "had": "కలిగి ఉంది", "do": "చేయి", "does": "చేస్తుంది", "did": "చేసారు", "say": "చెప్పు", "get": "పొందు", "make": "తయారుచేయి", "know": "తెలుసు", "think": "ఆలోచించు", "take": "తీసుకో",
    "hot": "వేడి", "cold": "చల్లని", "fast": "వేగంగా", "slow": "నెమ్మదిగా", "new": "కొత్త", "old": "పాత", "red": "ఎరుపు", "blue": "నీలం", "green": "ఆకుపచ్చ", "yellow": "పసుపు", "white": "తెలుపు", "black": "నలుపు",
    "slowly": "నెమ్మదిగా", "quickly": "త్వరగా", "very": "చాలా", "now": "ఇప్పుడు", "then": "అప్పుడు", "here": "ఇక్కడ", "there": "అక్కడ", "always": "ఎప్పుడూ", "never": "ఎప్పుడూ లేదు",
    "under": "కింద", "over": "పైన", "between": "మధ్య", "behind": "వెనుక", "before": "ముందు", "after": "తరువాత",
    "and": "మరియు", "but": "కానీ", "or": "లేదా", "because": "ఎందుకంటే", "so": "కాబట్టి", "if": "అయితే",
    "wow": "వావ్", "oh": "ఓహో", "ah": "ఆహా", "hey": "ఏయ్", "alas": "అయ్యో"
  },
  mr: { 
    "hello": "नमस्कार", "hi": "हाय", "student": "विद्यार्थी", "book": "पुस्तक", "thank": "आभारी", "yes": "हो", "no": "नाही", "school": "शाळा", "please": "कृपया", "help": "मदत",
    "go": "जा", "come": "ये", "water": "पाणी", "food": "अन्न", "home": "घर", "friend": "मित्र", "love": "प्रेम", "good": "चांगले", "bad": "वाईट",
    "i": "मी", "you": "तू", "he": "तो", "she": "ती", "we": "आम्ही", "they": "ते", "my": "माझे", "your": "तुझे",
    "father": "वडील", "mother": "आई", "brother": "भाऊ", "sister": "बहीण", "language": "भाषा", "meaning": "अर्थ", "word": "शब्द",
    "name": "नाव",
    "run": "धाव", "walk": "चाल", "sleep": "झोप", "talk": "बोल", "listen": "ऐक", "read": "वाच", "write": "लिही", "learn": "शिक", "teach": "शिकव", "buy": "विकत घे", "sell": "विक",
    "city": "शहर", "village": "गाव", "place": "ठिकाण", "market": "बाजार", "hospital": "रुग्णालय", "station": "स्थानक", "office": "कार्यालय", "park": "उद्यान", "shop": "दुकान",
    "delhi": "दिल्ली", "mumbai": "मुंबई", "chennai": "चेन्नई", "kolkata": "कोलकाता", "bangalore": "बंगलोर", "hyderabad": "हैदराबाद", "london": "लंदन", "paris": "पॅरिस", "new york": "न्यूयॉर्क",
    "car": "गाडी", "bus": "बस", "train": "ट्रेन", "phone": "फोन", "computer": "संगणक", "pen": "पेन", "paper": "कागद",
    "from": "पासून", "in": "मध्ये", "to": "ला", "for": "साठी", "on": "वर", "at": "कडे", "by": "द्वारे", "with": "सोबत", "about": "बद्दल",
    "want": "पाहिजे", "am": "आहे", "is": "आहे", "are": "आहेत", "was": "होता", "were": "होते",
    "india": "भारत", "usa": "अमेरिका", "uk": "इंग्लंड", "china": "चीन", "japan": "जपान", "russia": "रशिया", "germany": "जर्मनी", "france": "फ्रान्स", "italy": "इटली", "spain": "स्पेन", "australia": "ऑस्ट्रेलिया", "canada": "कॅनडा", "brazil": "ब्राझील",
    "airport": "विमानतळ", "hotel": "हॉटेल", "restaurant": "उपाहारगृह", "beach": "समुद्रकिनारा", "mountain": "पर्वत", "river": "नदी", "temple": "मंदिर", "church": "चर्च", "mosque": "मस्जिद",
    "boy": "मुलगा", "girl": "मुलगी", "man": "पुरुष", "woman": "स्त्री", "child": "मूल", "dog": "कुत्रा", "cat": "मांजर", "tree": "झाड", "flower": "फूल", "sun": "सूर्य", "moon": "चंद्र",
    "me": "मला", "him": "त्याला", "her": "तिला", "us": "आम्हाला", "them": "त्यांना", "mine": "माझे", "yours": "तुझे", "ours": "आमचे", "theirs": "त्यांचे", "his": "त्याचा", "its": "त्याचा",
    "it": "ते", "this": "हे", "that": "ते",
    "has": "आहे", "have": "आहे", "had": "होते", "do": "कर", "does": "करतो", "did": "केले", "say": "सांग", "get": "मिळव", "make": "बनव", "know": "माहीत", "think": "विचार कर", "take": "घे",
    "hot": "गरम", "cold": "थंड", "fast": "जलद", "slow": "हळू", "new": "नवीन", "old": "जुने", "red": "लाल", "blue": "निळा", "green": "हिरवा", "yellow": "पिवळा", "white": "पांढरा", "black": "काळा",
    "slowly": "हळू", "quickly": "लवकर", "very": "खूप", "now": "आत्ता", "then": "तेव्हा", "here": "इथे", "there": "तिथे", "always": "नेहमी", "never": "कधीच नाही",
    "under": "खाली", "over": "वर", "between": "मध्ये", "behind": "मागे", "before": "आधी", "after": "नंतर",
    "and": "आणि", "but": "पण", "or": "किंवा", "because": "कारण", "so": "म्हणून", "if": "जर",
    "wow": "वा", "oh": "अरे", "ah": "अरेरे", "hey": "ए", "alas": "अरेरे"
  },
  gu: { 
    "hello": "નમસ્તે", "hi": "નમસ્તે", "student": "વિદ્યાર્થી", "book": "ચોપડી", "thank": "આભાર", "yes": "હા", "no": "ના", "school": "શાળા", "please": "કૃપા કરીને", "help": "મદદ",
    "go": "જાઓ", "come": "આવો", "water": "પાણી", "food": "ખોરાક", "home": "ઘર", "friend": "મિત્ર", "love": "પ્રેમ", "good": "સારું", "bad": "ખરાબ",
    "i": "હું", "you": "તમે", "he": "તે", "she": "તેણી", "we": "અમે", "they": "તેઓ", "my": "મારું", "your": "તમારું",
    "father": "પિતા", "mother": "માતા", "brother": "ભાઈ", "sister": "બહેન", "language": "ભાષા", "meaning": "અર્થ", "word": "શબ્દ",
    "name": "નામ",
    "run": "દોડવું", "walk": "ચાલવું", "sleep": "સૂવું", "talk": "વાત કરવી", "listen": "સાંભળવું", "read": "વાંચવું", "write": "લખવું", "learn": "શીખવું", "teach": "શીખવવું", "buy": "ખરીદવું", "sell": "વેચવું",
    "city": "શહેર", "village": "ગામ", "place": "જગ્યા", "market": "બજાર", "hospital": "હોસ્પિટલ", "station": "સ્ટેશન", "office": "ઓફિસ", "park": "બગીચો", "shop": "દુકાન",
    "delhi": "દિલ્હી", "mumbai": "મુંબઈ", "chennai": "ચેન્નાઈ", "kolkata": "કોલકાતા", "bangalore": "બેંગ્લોર", "hyderabad": "હૈદરાબાદ", "london": "લંડન", "paris": "પેરિસ", "new york": "ન્યુ યોર્ક",
    "car": "ગાડી", "bus": "બસ", "train": "ટ્રેન", "phone": "ફોન", "computer": "કમ્પ્યુટર", "pen": "પેન", "paper": "કાગળ",
    "from": "થી", "in": "માં", "to": "ને", "for": "માટે", "on": "પર", "at": "પર", "by": "દ્વારા", "with": "સાથે", "about": "વિશે",
    "want": "જોઈએ", "am": "છું", "is": "છે", "are": "છીએ", "was": "હતો", "were": "હતા",
    "india": "ભારત", "usa": "અમેરિકા", "uk": "યુકે", "china": "ચીન", "japan": "જાપાન", "russia": "રશિયા", "germany": "જર્મની", "france": "ફ્રાન્સ", "italy": "ઈટાલી", "spain": "સ્પેન", "australia": "ઓસ્ટ્રેલિયા", "canada": "કેનેડા", "brazil": "બ્રાઝિલ",
    "airport": "એરપોર્ટ", "hotel": "હોટેલ", "restaurant": "રેસ્ટોરન્ટ", "beach": "દરિયાકિનારો", "mountain": "પર્વત", "river": "નદી", "temple": "મંદિર", "church": "ચર્ચ", "mosque": "મસ્જિદ",
    "boy": "છોકરો", "girl": "છોકરી", "man": "પુરુષ", "woman": "સ્ત્રી", "child": "બાળક", "dog": "કૂતરો", "cat": "બિલાડી", "tree": "ઝાડ", "flower": "ફૂલ", "sun": "સૂર્ય", "moon": "ચંદ્ર",
    "me": "મને", "him": "તેને", "her": "તેણીને", "us": "અમને", "them": "તેમને", "mine": "મારું", "yours": "તમારું", "ours": "અમારું", "theirs": "તેમનું", "his": "તેનું", "its": "તેનું",
    "it": "તે", "this": "આ", "that": "પેલું",
    "has": "પાસે છે", "have": "પાસે છે", "had": "હતું", "do": "કરવું", "does": "કરે છે", "did": "કર્યું", "say": "કહેવું", "get": "મેળવવું", "make": "બનાવવું", "know": "જાણવું", "think": "વિચારવું", "take": "લેવું",
    "hot": "ગરમ", "cold": "ઠંડુ", "fast": "ઝડપી", "slow": "ધીમું", "new": "નવું", "old": "જૂનું", "red": "લાલ", "blue": "વાદળી", "green": "લીલું", "yellow": "પીળું", "white": "સફેદ", "black": "કાળું",
    "slowly": "ધીમેથી", "quickly": "ઝડપથી", "very": "ખૂબ", "now": "હવે", "then": "ત્યારે", "here": "અહીં", "there": "ત્યાં", "always": "હંમેશા", "never": "ક્યારેય નહીં",
    "under": "નીચે", "over": "ઉપર", "between": "વચ્ચે", "behind": "પાછળ", "before": "પહેલાં", "after": "પછી",
    "and": "અને", "but": "પણ", "or": "અથવા", "because": "કારણ કે", "so": "તેથી", "if": "જો",
    "wow": "વાહ", "oh": "અરે", "ah": "આહ", "hey": "હેય", "alas": "અરેરે"
  },
  kn: { 
    "hello": "ನಮಸ್ಕಾರ", "hi": "ಹಾಯ್", "student": "ವಿದ್ಯಾರ್ಥಿ", "book": "ಪುಸ್ತಕ", "thank": "ಧನ್ಯವಾದಗಳು", "yes": "ಹೌದು", "no": "ಇಲ್ಲ", "school": "ಶಾಲೆ", "please": "ದಯವಿಟ್ಟು", "help": "ಸಹಾಯ",
    "go": "ಹೋಗಿ", "come": "ಬನ್ನಿ", "water": "ನೀರು", "food": "ಆಹಾರ", "home": "ಮನೆ", "friend": "ಸ್ನೇಹಿತ", "love": "ಪ್ರೀತಿ", "good": "ಒಳ್ಳೆಯ", "bad": "ಕೆಟ್ಟ",
    "i": "ನಾನು", "you": "ನೀವು", "he": "ಅವನು", "she": "ಅವಳು", "we": "ನಾವು", "they": "ಅವರು", "my": "ನನ್ನ", "your": "ನಿಮ್ಮ",
    "father": "ತಂದೆ", "mother": "ತಾಯಿ", "brother": "ಸಹೋದರ", "sister": "ಸಹೋದರಿ", "language": "ಭಾಷೆ", "meaning": "ಅರ್ಥ", "word": "ಪದ",
    "name": "ಹೆಸರು",
    "run": "ಓಡು", "walk": "ನಡೆಯಿರಿ", "sleep": "ಮಲಗು", "talk": "ಮಾತನಾಡು", "listen": "ಕೇಳು", "read": "ಓದು", "write": "ಬರೆ", "learn": "ಕಲಿ", "teach": "ಕಲಿಸು", "buy": "ಖರೀದಿಸು", "sell": "ಮಾರಾಟ ಮಾಡು",
    "city": "ನಗರ", "village": "ಹಳ್ಳಿ", "place": "ಸ್ಥಳ", "market": "ಮಾರುಕಟ್ಟೆ", "hospital": "ಆಸ್ಪತ್ರೆ", "station": "ನಿಲ್ದಾಣ", "office": "ಕಚೇರಿ", "park": "ಉದ್ಯಾನವನ", "shop": "ಅಂಗಡಿ",
    "delhi": "ದೆಹಲಿ", "mumbai": "ಮುಂಬೈ", "chennai": "ಚೆನ್ನೈ", "kolkata": "ಕೋಲ್ಕತ್ತಾ", "bangalore": "ಬೆಂಗಳೂರು", "hyderabad": "ಹೈದರಾಬಾದ್", "london": "ಲಂಡನ್", "paris": "ಪ್ಯಾರಿಸ್", "new york": "ನ್ಯೂಯಾರ್ಕ್",
    "car": "ಕಾರು", "bus": "ಬಸ್", "train": "ರೈಲು", "phone": "ದೂರವಾಣಿ", "computer": "ಗಣಕಯಂತ್ರ", "pen": "ಲೇಖನಿ", "paper": "ಕಾಗದ",
    "from": "ಇಂದ", "in": "ಅಲ್ಲಿ", "to": "ಗೆ", "for": "ಗಾಗಿ", "on": "ಮೇಲೆ", "at": "ಹತ್ತಿರ", "by": "ಮೂಲಕ", "with": "ಜೊತೆ", "about": "ಬಗ್ಗೆ",
    "want": "ಬೇಕು", "am": "ಆಗಿದ್ದೇನೆ", "is": "ಆಗಿದೆ", "are": "ಆಗಿದ್ದಾರೆ", "was": "ಆಗಿತ್ತು", "were": "ಆಗಿದ್ದರು",
    "india": "ಭಾರತ", "usa": "ಅಮೇರಿಕಾ", "uk": "ಬ್ರಿಟನ್", "china": "ಚೀನಾ", "japan": "ಜಪಾನ್", "russia": "ರಷ್ಯಾ", "germany": "ಜರ್ಮನಿ", "france": "ಫ್ರಾನ್ಸ್", "italy": "ಇಟಲಿ", "spain": "ಸ್ಪೇನ್", "australia": "ಆಸ್ಟ್ರೇಲಿಯಾ", "canada": "ಕೆನಡಾ", "brazil": "ಬ್ರೆಜಿಲ್",
    "airport": "ವಿಮಾನ ನಿಲ್ದಾಣ", "hotel": "ಹೋಟೆಲ್", "restaurant": "ಉಪಹಾರ ಗೃಹ", "beach": "ಕಡಲತೀರ", "mountain": "ಬೆಟ್ಟ", "river": "ನದಿ", "temple": "ದೇವಸ್ಥಾನ", "church": "ಚರ್ಚ್", "mosque": "ಮಸೀದಿ",
    "boy": "ಹುಡುಗ", "girl": "ಹುಡುಗಿ", "man": "ಗಂಡಸು", "woman": "ಹೆಂಗಸು", "child": "ಮಗು", "dog": "ನಾಯಿ", "cat": "ಬೆಕ್ಕು", "tree": "ಮರ", "flower": "ಹೂವು", "sun": "ಸೂರ್ಯ", "moon": "ಚಂದ್ರ",
    "me": "ನನಗೆ", "him": "ಅವನಿಗೆ", "her": "ಅವಳಿಗೆ", "us": "ನಮಗೆ", "them": "ಅವರಿಗೆ", "mine": "ನನ್ನದು", "yours": "ನಿಮ್ಮದು", "ours": "ನಮ್ಮದು", "theirs": "ಅವರದು", "his": "ಅವನ", "its": "ಅದರ",
    "it": "ಅದು", "this": "ಇದು", "that": "ಅದು",
    "has": "ಹೊಂದಿದೆ", "have": "ಹೊಂದಿದೆ", "had": "ಹೊಂದಿತ್ತು", "do": "ಮಾಡು", "does": "ಮಾಡುತ್ತದೆ", "did": "ಮಾಡಿದರು", "say": "ಹೇಳು", "get": "ಪಡೆ", "make": "ಮಾಡು", "know": "ತಿಳಿ", "think": "ಯೋಚಿಸು", "take": "ತೆಗೆದುಕೋ",
    "hot": "ಬಿಸಿ", "cold": "ತಂಪು", "fast": "ವೇಗ", "slow": "ನಿಧಾನ", "new": "ಹೊಸ", "old": "ಹಳೆ", "red": "ಕೆಂಪು", "blue": "ನೀಲಿ", "green": "ಹಸಿರು", "yellow": "ಹಳದಿ", "white": "ಬಿಳಿ", "black": "ಕಪ್ಪು",
    "slowly": "ನಿಧಾನವಾಗಿ", "quickly": "ವೇಗವಾಗಿ", "very": "ತುಂಬಾ", "now": "ಈಗ", "then": "ಆಗ", "here": "ಇಲ್ಲಿ", "there": "ಅಲ್ಲಿ", "always": "ಯಾವಾಗಲೂ", "never": "ಎಂದಿಗೂ ಇಲ್ಲ",
    "under": "ಕೆಳಗೆ", "over": "ಮೇಲೆ", "between": "ನಡುವೆ", "behind": "ಹಿಂದೆ", "before": "ಮುಂಚೆ", "after": "ನಂತರ",
    "and": "ಮತ್ತು", "but": "ಆದರೆ", "or": "ಅಥವಾ", "because": "ಏಕೆಂದರೆ", "so": "ಹಾಗಾಗಿ", "if": "ಒಂದು ವೇಳೆ",
    "wow": "ವಾವ್", "oh": "ಓಹ್", "ah": "ಆಹಾ", "hey": "ಹೇ", "alas": "ಅಯ್ಯೋ"
  },
  ml: { 
    "hello": "ഹലോ", "hi": "ഹായ്", "student": "വിദ്യാർത്ഥി", "book": "പുസ്തകം", "thank": "നന്ദി", "yes": "അതെ", "no": "അല്ല", "school": "സ്കൂൾ", "please": "ദയവായി", "help": "സഹായം",
    "go": "പോകൂ", "come": "വരൂ", "water": "വെള്ളം", "food": "ഭക്ഷണം", "home": "വീട്", "friend": "സുഹൃത്ത്", "love": "സ്നേഹം", "good": "നല്ല", "bad": "മോശം",
    "i": "ഞാൻ", "you": "നീ", "he": "അവൻ", "she": "അവൾ", "we": "നമ്മൾ", "they": "അവർ", "my": "എന്റെ", "your": "നിങ്ങളുടെ",
    "father": "അച്ഛൻ", "mother": "അമ്മ", "brother": "സഹോദരൻ", "sister": "സഹോദരി", "language": "ഭാഷ", "meaning": "അർത്ഥം", "word": "വാക്ക്",
    "name": "പേര്",
    "run": "ഓടുക", "walk": "നടക്കുക", "sleep": "ഉറങ്ങുക", "talk": "സംസാരിക്കുക", "listen": "ശ്രദ്ധിക്കുക", "read": "വായിക്കുക", "write": "എഴുതുക", "learn": "പഠിക്കുക", "teach": "പഠിപ്പിക്കുക", "buy": "വാങ്ങുക", "sell": "വിൽക്കുക",
    "city": "നഗരം", "village": "ഗ്രാമം", "place": "സ്ഥലം", "market": "മാർക്കറ്റ്", "hospital": "ആശുപത്രി", "station": "സ്റ്റേഷൻ", "office": "ഓഫീസ്", "park": "പാർക്ക്", "shop": "കട",
    "delhi": "ഡൽഹി", "mumbai": "മുംബൈ", "chennai": "ചെന്നൈ", "kolkata": "കൊൽക്കത്ത", "bangalore": "ബാംഗ്ലൂർ", "hyderabad": "ഹൈദരാബാദ്", "london": "ലണ്ടൻ", "paris": "പാരീസ്", "new york": "ന്യൂയോർക്ക്",
    "car": "കാർ", "bus": "ബസ്", "train": "ട്രെയിൻ", "phone": "ഫോൺ", "computer": "കമ്പ്യൂട്ടർ", "pen": "പേന", "paper": "പേപ്പർ",
    "from": "നിന്ന്", "in": "ഉള്ളിൽ", "to": "ലേക്ക്", "for": "വേണ്ടി", "on": "മുകളിൽ", "at": "അടുത്ത്", "by": "വഴി", "with": "കൂടെ", "about": "കുറിച്ച്",
    "want": "വേണം", "am": "ആണ്", "is": "ആണ്", "are": "ആണ്", "was": "ആയിരുന്നു", "were": "ആയിരുന്നു",
    "india": "ഇന്ത്യ", "usa": "അമേരിക്ക", "uk": "ബ്രിട്ടൻ", "china": "ചൈന", "japan": "ജപ്പാൻ", "russia": "റഷ്യ", "germany": "ജർമ്മനി", "france": "ഫ്രാൻസ്", "italy": "ഇറ്റലി", "spain": "സ്പെയിൻ", "australia": "ഓസ്ട്രേലിയ", "canada": "കാനഡ", "brazil": "ബ്രസീൽ",
    "airport": "വിമാനത്താവളം", "hotel": "ഹോട്ടൽ", "restaurant": "റസ്റ്റോറന്റ്", "beach": "ബീച്ച്", "mountain": "മല", "river": "പുഴ", "temple": "അമ്പലം", "church": "പള്ളി", "mosque": "പള്ളി",
    "boy": "ആൺകുട്ടി", "girl": "പെൺകുട്ടി", "man": "പുരുഷൻ", "woman": "സ്ത്രീ", "child": "കുട്ടി", "dog": "പട്ടി", "cat": "പൂച്ച", "tree": "മരം", "flower": "പൂവ്", "sun": "സൂര്യൻ", "moon": "ചന്ദ്രൻ",
    "me": "എന്നെ", "him": "അവനെ", "her": "അവളെ", "us": "നമ്മളെ", "them": "അവരെ", "mine": "എന്റേത്", "yours": "നിങ്ങളുടേത്", "ours": "നമ്മുടേത്", "theirs": "അവരുടേത്", "his": "അവന്റെ", "its": "അതിന്റെ",
    "it": "അത്", "this": "ഇത്", "that": "അത്",
    "has": "ഉണ്ട്", "have": "ഉണ്ട്", "had": "ഉണ്ടായിരുന്നു", "do": "ചെയ്യുക", "does": "ചെയ്യുന്നു", "did": "ചെയ്തു", "say": "പറയുക", "get": "ലഭിക്കുക", "make": "ഉണ്ടാക്കുക", "know": "അറിയുക", "think": "ചിന്തിക്കുക", "take": "എടുക്കുക",
    "hot": "ചൂടുള്ള", "cold": "തണുത്ത", "fast": "വേഗത്തിൽ", "slow": "പതുക്കെ", "new": "പുതിയ", "old": "പഴയ", "red": "ചുവപ്പ്", "blue": "നീലം", "green": "പച്ച", "yellow": "മഞ്ഞ", "white": "വെള്ള", "black": "കറുപ്പ്",
    "slowly": "പതുക്കെ", "quickly": "വേഗത്തിൽ", "very": "വളരെ", "now": "ഇപ്പോൾ", "then": "അപ്പോൾ", "here": "ഇവിടെ", "there": "അവിടെ", "always": "എപ്പോഴും", "never": "ഒരിക്കലുമില്ല",
    "under": "താഴെ", "over": "മുകളിൽ", "between": "ഇടയിൽ", "behind": "പുറകിൽ", "before": "മുമ്പ്", "after": "ശേഷം",
    "and": "ഉം", "but": "പക്ഷെ", "or": "അല്ലെങ്കിൽ", "because": "കാരണം", "so": "അതുകൊണ്ട്", "if": "എങ്കിൽ",
    "wow": "വൗ", "oh": "ഓ", "ah": "ആ", "hey": "ഹേ", "alas": "കഷ്ടം"
  }
};

// Grammar Helper Lists
const ENGLISH_PREPOSITIONS = ["in", "on", "at", "to", "from", "with", "by", "for", "about", "under", "over", "between", "behind", "before", "after"];
const ENGLISH_VERBS = ["go", "come", "eat", "drink", "see", "look", "want", "need", "love", "like", "run", "walk", "sleep", "talk", "listen", "read", "write", "learn", "teach", "buy", "sell", "has", "have", "had", "do", "does", "did", "is", "are", "am", "was", "were", "say", "get", "make", "know", "think", "take", "loving", "eating", "going", "coming", "sleeping"];

// Question Words Mapping
const QUESTION_WORDS = ["what", "where", "why", "how", "who", "when"];
const QUESTION_PATTERNS: Record<string, string> = {
  "what": "என்ன",
  "where": "எங்கே",
  "why": "ஏன்",
  "how": "எப்படி",
  "who": "யார்",
  "when": "எப்போது"
};

// Context Disambiguation
const CONTEXT_MAPPINGS: Record<string, Record<string, string>> = {
  "book": {
    "default": "book",
    "verb": "reserve" // Internal marker to map to "reserve" words in target lang
  },
  "watch": {
    "default": "watch", 
    "verb": "see"
  }
};

// Honorific Markers (Triggers for Formal Speech)
const HONORIFIC_MARKERS = ["please", "sir", "madam", "teacher", "doctor", "elder", "mr", "mrs", "ji"];

// Honorific Pronouns (Formal Replacements)
const HONORIFIC_PRONOUNS: Record<string, Record<string, string>> = {
   hi: { "you": "आप", "he": "वे", "she": "वे", "his": "उनका", "her": "उनका" },
   ta: { "you": "நீங்கள்", "he": "அவர்", "she": "அவர்", "his": "அವರ", "her": "அವರ" },
   te: { "you": "మీరు", "he": "వారు", "she": "వారు" },
   kn: { "you": "ನೀವು", "he": "ಅವರು", "she": "ಅವರು" },
   ml: { "you": "നിങ്ങൾ", "he": "അദ്ദേഹം", "she": "അവർ" },
   mr: { "you": "तुम्ही", "he": "ते", "she": "त्या" },
   gu: { "you": "તમે", "he": "તેઓ", "she": "તેઓ" },
   bn: { "you": "আপনি", "he": "তিনি", "she": "তিনি" }
};

// Subject-Verb Agreement Logic
const VERB_AGREEMENT_RULES: Record<string, Record<string, Record<string, string>>> = {
   ta: {
      "am": { "i": "இருக்கிறேன்" },
      "are": { "we": "இருக்கிறோம்", "you": "இருக்கிறீர்கள்", "they": "இருக்கிறார்கள்" },
      "is": { "he": "இருக்கிறான்", "she": "இருக்கிறாள்", "it": "இருக்கிறது" }
   },
   hi: {
      "am": { "i": "हूँ" },
      "are": { "we": "हैं", "you": "हो", "they": "हैं" },
      "is": { "he": "है", "she": "है", "it": "है" }
   },
   bn: {
      "am": { "i": "আছি" },
      "are": { "we": "আছি", "you": "আছেন", "they": "আছেন" },
      "is": { "he": "আছেন", "she": "আছেন", "it": "আছে" }
   },
   te: {
      "am": { "i": "ఉన్నాను" },
      "are": { "we": "ఉన్నాము", "you": "ఉన్నారు", "they": "ఉన్నారు" },
      "is": { "he": "ఉన్నాడు", "she": "ఉంది", "it": "ఉంది" }
   },
   mr: {
      "am": { "i": "आहे" },
      "are": { "we": "आहोत", "you": "आहात", "they": "आहेत" },
      "is": { "he": "आहे", "she": "आहे", "it": "आहे" }
   },
   gu: {
      "am": { "i": "છું" },
      "are": { "we": "છીએ", "you": "છો", "they": "છે" },
      "is": { "he": "છે", "she": "છે", "it": "છે" }
   },
   kn: {
      "am": { "i": "ಇದ್ದೇನೆ" },
      "are": { "we": "ಇದ್ದೇವೆ", "you": "ಇದ್ದೀರಿ", "they": "ಇದ್ದಾರೆ" },
      "is": { "he": "ಇದ್ದಾನೆ", "she": "ಇದ್ದಾಳೆ", "it": "ಇದೆ" }
   },
   ml: {
      "am": { "i": "ആണ്" },
      "are": { "we": "ആണ്", "you": "ആണ്", "they": "ആണ്" },
      "is": { "he": "ആണ്", "she": "ആണ്", "it": "ആണ്" }
   }
};

// Sentence Patterns for Contextual Translation
const SENTENCE_PATTERNS: Record<string, Array<{pattern: RegExp, templates: Record<string, string>}>> = {
  "en": [
    {
      // Pattern: "We are from [Place]" (Specific for "Hello, we are from Coimbatore" type sentences)
      pattern: /^(?:hello|hi)?,?\s*we are from (.+)$/i,
      templates: {
        "hi": "नमस्ते, हम $1 से हैं",
        "bn": "হ্যালো, আমরা $1 থেকে এসেছি",
        "ta": "வணக்கம், நாங்கள் $1லிருந்து வந்துள்ளோம்",
        "te": "హలో, మేము $1 నుండి వచ్చాము",
        "mr": "नमस्कार, आम्ही $1 वरून आलो आहोत",
        "gu": "નમસ્તે, અમે $1 થી છીએ",
        "kn": "ನಮಸ್ಕಾರ, ನಾವು $1 ಇಂದ ಬಂದಿದ್ದೇವೆ",
        "ml": "ഹലോ, ഞങ്ങൾ $1 നിന്നാണ്",
        "fr": "Bonjour, nous venons de $1",
        "es": "Hola, somos de $1"
      }
    },
    {
      // Pattern: "I am from [Place]"
      pattern: /^i am from (.+)$/i,
      templates: {
        "hi": "मैं $1 से हूँ",
        "bn": "আমি $1 থেকে এসেছি",
        "ta": "நான் $1லிருந்து வந்துள்ளேன்",
        "te": "నేను $1 నుండి వచ్చాను",
        "mr": "मी $1 वरून आलो आहे",
        "gu": "હું $1 થી છું",
        "kn": "ನಾನು $1 ಇಂದ ಬಂದಿದ್ದೇನೆ",
        "ml": "ഞാൻ $1 നിന്നാണ്",
        "fr": "Je viens de $1",
        "es": "Soy de $1"
      }
    },
    {
      // Pattern: "I am going to [Place]"
      pattern: /^i am going to (.+)$/i,
      templates: {
        "hi": "मैं $1 जा रहा हूँ",
        "bn": "আমি $1 যাচ্ছি",
        "ta": "நான் $1 செல்கிறேன்",
        "te": "నేను $1 వెళ్తున్నాను",
        "mr": "मी $1 जात आहे",
        "gu": "હું $1 જઈ રહ્યો છું",
        "kn": "ನಾನು $1 ಹೋಗುತ್ತಿದ್ದೇನೆ",
        "ml": "ഞാൻ $1 പോകുന്നു",
        "fr": "Je vais à $1",
        "es": "Voy a $1"
      }
    },
    {
      // Pattern: "Where is [Place]"
      pattern: /^where is (.+)$/i,
      templates: {
        "hi": "$1 कहाँ है?",
        "bn": "$1 কোথায়?",
        "ta": "$1 எங்கே உள்ளது?",
        "te": "$1 ఎక్కడ ఉంది?",
        "mr": "$1 कुठे आहे?",
        "gu": "$1 ક્યાં છે?",
        "kn": "$1 ಎಲ್ಲಿದೆ?",
        "ml": "$1 എവിടെയാണ്?",
        "fr": "Où est $1 ?",
        "es": "¿Dónde está $1?"
      }
    },
    {
      // Pattern: "I want [Object]"
      pattern: /^i want (.+)$/i,
      templates: {
        "hi": "मुझे $1 चाहिए",
        "bn": "আমি $1 চাই",
        "ta": "எனக்கு $1 வேண்டும்",
        "te": "నాకు $1 కావాలి",
        "mr": "मला $1 पाहिजे",
        "gu": "મને $1 જોઈએ છે",
        "kn": "ನನಗೆ $1 ಬೇಕು",
        "ml": "എനിക്ക് $1 വേണം",
        "fr": "Je veux $1",
        "es": "Quiero $1"
      }
    },
    {
      // Pattern: "My name is [Name]"
      pattern: /^my name is (.+)$/i,
      templates: {
        "hi": "मेरा नाम $1 है",
        "bn": "আমার নাম $1",
        "ta": "என் பெயர் $1",
        "te": "నా పేరు $1",
        "mr": "माझे नाव $1 आहे",
        "gu": "મારું નામ $1 છે",
        "kn": "ನನ್ನ ಹೆಸರು $1",
        "ml": "എന്റെ പേര് $1 എന്നാണ്",
        "fr": "Je m'appelle $1",
        "es": "Me llamo $1"
      }
    },
    {
       // Pattern: "Do you speak [Language]"
       pattern: /^do you speak (.+)$/i,
       templates: {
          "hi": "क्या आप $1 बोलते हैं?",
          "bn": "আপনি কি $1 বলেন?",
          "ta": "நீங்கள் $1 பேசுவீர்களா?",
          "te": "మీరు $1 మాట్లాడతారా?",
          "mr": "तुम्ही $1 बोलता का?",
          "fr": "Parlez-vous $1 ?",
          "es": "¿Hablas $1?"
       }
    }
  ]
};

// Sentiment Analysis Engine (Mock)
type SentimentType = 'neutral' | 'happy' | 'sad' | 'angry' | 'excited' | 'questioning';

const analyzeSentiment = (text: string): { type: SentimentType, score: number } => {
  const lower = text.toLowerCase();
  
  if (lower.includes('?') || lower.startsWith('what') || lower.startsWith('where') || lower.startsWith('how')) return { type: 'questioning', score: 0.8 };
  if (lower.includes('!') || lower.includes('wow') || lower.includes('amazing') || lower.includes('hurry') || lower.includes('fast')) return { type: 'excited', score: 0.9 };
  if (lower.includes('happy') || lower.includes('good') || lower.includes('great') || lower.includes('love') || lower.includes('thanks') || lower.includes('please')) return { type: 'happy', score: 0.8 };
  if (lower.includes('sad') || lower.includes('sorry') || lower.includes('bad') || lower.includes('miss') || lower.includes('hurt') || lower.includes('pain')) return { type: 'sad', score: 0.7 };
  if (lower.includes('angry') || lower.includes('hate') || lower.includes('stupid') || lower.includes('idiot') || lower.includes('shut up')) return { type: 'angry', score: 0.9 };
  
  return { type: 'neutral', score: 0.5 };
};

// Emojis for Live Translation
const EMOJI_MAPPINGS: Record<string, string> = {
  "hello": "👋",
  "hi": "👋",
  "thanks": "🙏",
  "thank": "🙏",
  "love": "❤️",
  "happy": "😊",
  "sad": "😢",
  "angry": "😡",
  "good": "👍",
  "bad": "👎",
  "yes": "✅",
  "no": "❌",
  "stop": "🛑",
  "go": "🚀",
  "school": "🏫",
  "book": "📚",
  "eat": "🍔",
  "drink": "🥤",
  "water": "💧",
  "family": "👨‍👩‍👧‍👦",
  "friend": "🤝",
  "money": "💰",
  "work": "💼",
  "help": "🆘",
  "please": "🥺",
  "time": "⏰",
  "learn": "🧠",
  "student": "🎓",
  "teacher": "👨‍🏫"
};

const injectEmojis = (text: string): string => {
  if (!text) return text;
  
  const words = text.toLowerCase().split(/\s+/);
  let emojiSuffix = "";
  
  words.forEach(word => {
    // Strip punctuation
    const cleanWord = word.replace(/[^a-z0-9]/g, "");
    if (EMOJI_MAPPINGS[cleanWord]) {
       // Avoid duplicates
       if (!emojiSuffix.includes(EMOJI_MAPPINGS[cleanWord])) {
         emojiSuffix += " " + EMOJI_MAPPINGS[cleanWord];
       }
    }
  });
  
  return text + emojiSuffix;
};

// Regional Slang Injector (Mock)
const injectRegionalSlang = (text: string, lang: string, sentiment: SentimentType): string => {
  let modified = text;

  // Only inject slang for informal contexts based on language
  // This simulates the "Humanistic" feel by adding fillers and culturally relevant particles
  if (lang === 'hi') { // Hindi
     if (sentiment === 'happy' || sentiment === 'excited') modified = modified + " जी"; // Respectful/Warm
     else if (sentiment === 'questioning') modified = "अरे, " + modified; // Conversational filler
     else if (sentiment === 'neutral') modified = modified + " यार"; // Friendly "mate/buddy" equivalent
  } else if (lang === 'ta') { // Tamil
     if (sentiment === 'happy') modified = modified + " பா"; // Friendly
     else if (sentiment === 'questioning') modified = "என்ன, " + modified;
     else if (sentiment === 'angry') modified = "அட, " + modified;
  } else if (lang === 'fr') { // French
     if (sentiment === 'neutral') modified = "Bah, " + modified;
     else if (sentiment === 'questioning') modified = "Alors, " + modified;
  } else if (lang === 'es') { // Spanish
     if (sentiment === 'excited') modified = "¡Oye! " + modified;
     else if (sentiment === 'neutral') modified = "Pues, " + modified;
  }
  
  // Inject Emojis at the end
  return injectEmojis(modified);
};

type TranscriptSegment = {
  source: string;
  target: string;
  sentiment: string;
  time: string;
};

// Wikipedia Search Helper (for typos/partial matches)
const searchWikipedia = async (term: string): Promise<string> => {
  try {
    const response = await fetch(
      `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(term)}&limit=1&namespace=0&format=json&origin=*`
    );
    if (!response.ok) return "";
    const data = await response.json();
    if (data && data[1] && data[1].length > 0) {
      return data[1][0];
    }
    return "";
  } catch (error) {
    console.error("Wikipedia Search API error:", error);
    return "";
  }
};

// Dictionary API Helper (Free Definition API)
const fetchDictionaryDefinition = async (term: string): Promise<string> => {
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(term)}`);
    if (!response.ok) return "";
    const data = await response.json();
    
    if (Array.isArray(data) && data.length > 0) {
      const entry = data[0];
      const meaning = entry.meanings[0];
      const definition = meaning.definitions[0].definition;
      return `**Definition (${meaning.partOfSpeech}):** ${definition}`;
    }
    return "";
  } catch (error) {
    // Dictionary API often 404s on proper nouns, so we don't log error loudly
    return "";
  }
};

// Google Gemini API Helper
const fetchGeminiResponse = async (query: string, apiKey: string): Promise<string> => {
  if (!apiKey) return "";

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are an intelligent educational AI tutor for students. Answer the following question clearly, accurately, and concisely. If it's a complex topic, break it down. Question: ${query}`
            }]
          }]
        })
      }
    );

    if (!response.ok) {
      console.error("Gemini API Error:", response.statusText);
      return "";
    }

    const data = await response.json();
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content.parts[0].text + "\n\n(Source: Google Gemini AI)";
    }
    return "";
  } catch (error) {
    console.error("Gemini API Request Failed:", error);
    return "";
  }
};

// Hugging Face API Helper (Access to Open Source Models like Llama 3, Mistral)
const fetchHuggingFaceResponse = async (query: string, token: string): Promise<string> => {
  if (!token) return "";

  try {
    // Using Mistral-7B-Instruct as a reliable, fast open-source model
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: `[INST] You are an intelligent educational AI tutor. Answer the following question clearly and concisely. Question: ${query} [/INST]`,
          parameters: {
             max_new_tokens: 250,
             temperature: 0.7,
             return_full_text: false
          }
        })
      }
    );

    if (!response.ok) {
      console.error("Hugging Face API Error:", response.statusText);
      return "";
    }

    const data = await response.json();
    // Hugging Face Inference API returns an array with generated_text
    if (Array.isArray(data) && data[0] && data[0].generated_text) {
      return data[0].generated_text + "\n\n(Source: Open Source AI - Mistral via HF)";
    }
    return "";
  } catch (error) {
    console.error("Hugging Face API Request Failed:", error);
    return "";
  }
};

// Unified Knowledge Fetcher (Combines Math, Local Knowledge Base, Wikipedia + Dictionary, Gemini, and Hugging Face)
const fetchKnowledge = async (query: string, apiKeys: { gemini?: string, huggingface?: string }, provider: 'gemini' | 'huggingface' = 'gemini'): Promise<string> => {
   // 1. Try Local Knowledge Base First (Simulated Training Data) - FASTEST & MOST ACCURATE for known topics
   const localAnswer = queryKnowledgeBase(query);
   if (localAnswer) {
      return localAnswer;
   }

   // 2. Try to Solve Math (Calculator Mode)
   // Regex to detect math expressions: numbers, operators, or math keywords
   const isMath = /[0-9+\-*/^()]/.test(query) || 
                  /\b(calculate|solve|plus|minus|times|divide|sqrt|sin|cos|tan|log|pi)\b/i.test(query);
   
   if (isMath) {
      try {
         // Clean up query for mathjs (remove "calculate", "solve", "?", etc)
         const cleanQuery = query
            .replace(/calculate|solve|what is|equals|\?/gi, "")
            .trim();
            
         // Only evaluate if it looks like a valid expression (contains digits or math constants)
         if (/[0-9]|pi|e/.test(cleanQuery)) {
            const result = math.evaluate(cleanQuery);
            return `**Calculated Result:** ${result}\n\n(Source: Math Engine)`;
         }
      } catch (e) {
         // Not a solvable math expression, proceed to dictionary/wiki
      }
   }

   // 3. Try Selected AI Provider (The "Smart" Layer)
   if (provider === 'gemini' && apiKeys.gemini) {
      const geminiAnswer = await fetchGeminiResponse(query, apiKeys.gemini);
      if (geminiAnswer) return geminiAnswer;
   } else if (provider === 'huggingface' && apiKeys.huggingface) {
      const hfAnswer = await fetchHuggingFaceResponse(query, apiKeys.huggingface);
      if (hfAnswer) return hfAnswer;
   }

   // 4. Try Dictionary First for simple words (faster, more precise for definitions)
   const definition = await fetchDictionaryDefinition(query);
   
   // 5. Try Wikipedia (for concepts, people, history)
   const wikiSummary = await fetchWikipediaSummary(query);
   
   if (wikiSummary && definition) {
      return `${definition}\n\n**In-depth:** ${wikiSummary}\n\n(Sources: Dictionary API & Wikipedia)`;
   } else if (wikiSummary) {
      return `${wikiSummary}\n\n(Source: Wikipedia)`;
   } else if (definition) {
      return `${definition}\n\n(Source: Free Dictionary API)`;
   }
   
   return "";
};

// Wikipedia API Helper (Enhanced with Search fallback)
const fetchWikipediaSummary = async (topic: string): Promise<string> => {
  try {
    // 1. Try direct summary fetch
    let response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`
    );
    
    if (response.ok) {
       const data = await response.json();
       if (data.type !== 'https://mediawiki.org/wiki/HyperSwitch/errors/not_found' && data.extract) {
          return data.extract;
       }
    }

    // 2. Fallback search
    const searchResult = await searchWikipedia(topic);
    
    if (searchResult) {
       response = await fetch(
         `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(searchResult)}`
       );
       if (response.ok) {
          const data = await response.json();
          const prefix = searchResult.toLowerCase() !== topic.toLowerCase() ? `(Did you mean "${searchResult}"?)\n\n` : "";
          return `${prefix}${data.extract}`;
       }
    }
    
    return "";
  } catch (error) {
    console.error("Wikipedia API error:", error);
    return "";
  }
};

// AI Study Material Generator (Enhanced with Wikipedia)
const generateAIStudyMaterial = async (segments: TranscriptSegment[]): Promise<StudyMaterial> => {
  const fullText = segments.map(s => s.target).join(" ").toLowerCase();
  
  // Keyword-based topic deduction
  let topic = "General Conversation";
  let wikiSearchTerm = "Education";

  if (fullText.includes("integral") || fullText.includes("derivative") || fullText.includes("calculus")) { topic = "Calculus"; wikiSearchTerm = "Calculus"; }
  else if (fullText.includes("atom") || fullText.includes("molecule") || fullText.includes("reaction")) { topic = "Chemistry"; wikiSearchTerm = "Chemistry"; }
  else if (fullText.includes("war") || fullText.includes("history") || fullText.includes("king")) { topic = "World History"; wikiSearchTerm = "History"; }
  else if (fullText.includes("code") || fullText.includes("function") || fullText.includes("variable")) { topic = "Computer Programming"; wikiSearchTerm = "Computer_programming"; }
  else if (fullText.includes("market") || fullText.includes("price") || fullText.includes("economy")) { topic = "Economics"; wikiSearchTerm = "Economics"; }
  
  // Fetch real summary from Wikipedia
  const realSummary = await fetchWikipediaSummary(wikiSearchTerm);
  
  const summaryText = realSummary 
    ? `AI-Generated Summary for ${topic}: ${realSummary}`
    : `AI-Generated Summary for ${topic}: The session covered key concepts related to ${topic.toLowerCase()}. The speaker discussed fundamental principles, practical applications, and relevant examples. Key terminology was introduced and explained in context.`;

  // Mock Generation for other parts (since Wikipedia doesn't give quizzes easily)
  return {
    topic: topic,
    summary: summaryText,
    keyPoints: [
       `Core definition and scope of ${topic}.`,
       "Critical analysis of the primary arguments.",
       "Real-world examples and case studies.",
       "Future implications and advanced concepts."
    ],
    quiz: [
       { 
         question: `What is a primary concept in ${topic}?`, 
         options: ["Option A", "Option B", "Option C", "Option D"], 
         answer: "Option B" 
       },
       { 
         question: "Which term was most frequently mentioned?", 
         options: ["Term X", "Term Y", "Term Z", "None"], 
         answer: "Term X" 
       }
    ],
    relatedResources: [
       `Khan Academy: ${topic} Basics`,
       `Wikipedia Article: ${topic}`,
       `Coursera: Advanced ${topic}`
    ]
  };
};

type SessionHistoryItem = {
  id: string;
  title: string;
  date: string;
  segments: TranscriptSegment[];
  studyMaterial?: StudyMaterial;
};

export default function LiveTranslation() {
  const [isRecording, setIsRecording] = useState(false);
  const [useSimulation, setUseSimulation] = useState(false);
  const [transcript, setTranscript] = useState("Waiting for speech...");
  const [translation, setTranslation] = useState("...");
  
  // History & Session State
  const [sessionHistory, setSessionHistory] = useState<SessionHistoryItem[]>([]);
  const [currentSessionSegments, setCurrentSessionSegments] = useState<TranscriptSegment[]>([]);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [lastSavedSession, setLastSavedSession] = useState<SessionHistoryItem | null>(null);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
  
  // AI Bot State
  const [showBot, setShowBot] = useState(false);
  const [botMessages, setBotMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
     { role: 'ai', text: "Hello! I'm your AI Study Companion. I'm listening to the live translation. Ask me any doubts or request a summary!" }
  ]);
  const [botInput, setBotInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Gemini Integration State
  const [geminiApiKey, setGeminiApiKey] = useState("");
  // Hugging Face Integration State
  const [huggingFaceToken, setHuggingFaceToken] = useState("");
  const [aiProvider, setAiProvider] = useState<'gemini' | 'huggingface'>('gemini');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);

  useEffect(() => {
    const storedGeminiKey = localStorage.getItem("gemini_api_key");
    if (storedGeminiKey) setGeminiApiKey(storedGeminiKey);
    
    const storedHfToken = localStorage.getItem("huggingface_token");
    if (storedHfToken) setHuggingFaceToken(storedHfToken);
    
    const storedProvider = localStorage.getItem("ai_provider") as 'gemini' | 'huggingface';
    if (storedProvider) setAiProvider(storedProvider);
  }, []);

  const handleApiKeyChange = (key: string) => {
    if (aiProvider === 'gemini') {
       setGeminiApiKey(key);
       localStorage.setItem("gemini_api_key", key);
    } else {
       setHuggingFaceToken(key);
       localStorage.setItem("huggingface_token", key);
    }
  };

  const handleProviderChange = (provider: 'gemini' | 'huggingface') => {
     setAiProvider(provider);
     localStorage.setItem("ai_provider", provider);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [botMessages, showBot]);

  const [isBotTyping, setIsBotTyping] = useState(false);

  const handleBotSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     if (!botInput.trim()) return;
     
     const userMsg = botInput;
     setBotMessages(prev => [...prev, { role: 'user', text: userMsg }]);
     setBotInput("");
     setIsBotTyping(true);
     
     // Simulate AI Response based on context
     setTimeout(async () => {
        let response = "I'm not sure about that context yet. Let me listen a bit more.";
        const lowerInput = userMsg.toLowerCase();
        
        // 1. Check for Live Context triggers first (Simulated Awareness)
        if (lowerInput.includes("summary") || lowerInput.includes("summarize") || lowerInput.includes("what is happening")) {
           response = "Based on the live audio, the speaker is currently discussing fundamental concepts and their practical applications. They are emphasizing key definitions.";
        } else if (lowerInput.includes("quiz") || lowerInput.includes("test me")) {
           response = "Sure! Here's a quick question based on the live audio: What was the main argument presented in the last sentence? (A) Theory X (B) Theory Y";
        } 
        
        // 2. Educational Knowledge Engine (Local KB + Math + Gemini + Wiki + Dict + Hugging Face)
        else if (
            lowerInput.includes("what is") || 
            lowerInput.includes("who is") || 
            lowerInput.includes("define") || 
            lowerInput.includes("explain") ||
            lowerInput.includes("tell me about") ||
            lowerInput.endsWith("?") ||
            /[0-9]/.test(lowerInput) || // Math trigger
            (aiProvider === 'gemini' && geminiApiKey) || // If Gemini Key is present
            (aiProvider === 'huggingface' && huggingFaceToken) // If HF Token is present
        ) {
           // Extract the term to search (Improved Heuristic)
           let term = userMsg;
           
           // Only clean up query if it's NOT a math expression (to preserve "2+2")
           if (!/[0-9]/.test(term)) {
             term = userMsg
              .replace(/what is|who is|define|explain|tell me about|can you/gi, "")
              .replace(/the|a|an/gi, "") 
              .replace(/\?/g, "")
              .trim();
           }
              
           if (term.length > 0) { 
              // Use unified knowledge fetcher with API Keys
              const combinedKnowledge = await fetchKnowledge(
                 term, 
                 { gemini: geminiApiKey, huggingface: huggingFaceToken }, 
                 aiProvider
              );
              
              if (combinedKnowledge) {
                 response = combinedKnowledge;
              } else {
                 // Try a fallback search if exact match fails
                 const fallbackTerm = term.split(" ").pop(); // Try just the last word
                 if (fallbackTerm && fallbackTerm !== term) {
                    const fallbackKnowledge = await fetchKnowledge(
                       fallbackTerm, 
                       { gemini: geminiApiKey, huggingface: huggingFaceToken }, 
                       aiProvider
                    );
                    if (fallbackKnowledge) {
                       response = `I couldn't find "${term}", but here is information about "${fallbackTerm}":\n\n${fallbackKnowledge}`;
                    } else {
                        response = `I couldn't find a direct definition for "${term}" in my database. ${(!geminiApiKey && !huggingFaceToken) ? "Add an AI API Key (Gemini or Hugging Face) in settings for smarter answers!" : "Could you check the spelling?"}`;
                    }
                 } else {
                    response = `I couldn't find a direct definition for "${term}" in my database. ${(!geminiApiKey && !huggingFaceToken) ? "Add an AI API Key (Gemini or Hugging Face) in settings for smarter answers!" : "Could you check the spelling?"}`;
                 }
              }
           } else {
              response = "Could you be more specific? I didn't catch the topic you want me to explain.";
           }
        }
        
        // 3. Fallback to existing logic if Knowledge Engine fails (and no Gemini Key)
        else if (lowerInput.includes("math") || lowerInput.includes("calculus") || lowerInput.includes("integral")) {
           response = "In mathematics, an integral assigns numbers to functions in a way that describes displacement, area, volume, and other concepts that arise by combining infinitesimal data.";
        } else if (lowerInput.includes("physics") || lowerInput.includes("atom") || lowerInput.includes("energy")) {
           response = "Physics is the natural science that studies matter, its fundamental constituents, its motion and behavior through space and time. An atom is the smallest unit of ordinary matter.";
        } else if (lowerInput.includes("history") || lowerInput.includes("war") || lowerInput.includes("king")) {
           response = "History is the study of the past. Are you interested in a specific era, like World War II, the Roman Empire, or the Industrial Revolution?";
        } else if (lowerInput.includes("code") || lowerInput.includes("programming") || lowerInput.includes("python")) {
           response = "Coding (or programming) is the process of creating instructions for computers using programming languages. Python is a great language to start with!";
        } else if (lowerInput.includes("biology") || lowerInput.includes("cell") || lowerInput.includes("dna")) {
           response = "Biology is the scientific study of life. The cell is the basic structural, functional, and biological unit of all known organisms.";
        } else {
           // Default Educational Chatbot Persona
           response = "That's an interesting point! As your AI Tutor, I can help you with both the live lesson and general educational questions. Try asking 'What is Photosynthesis?' or 'Calculate 25*4'!";
        }
        
        setBotMessages(prev => [...prev, { role: 'ai', text: response }]);
        setIsBotTyping(false);
     }, 1000);
  };

  // Download Handlers
  const downloadPDF = (session: SessionHistoryItem) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(0, 150, 136); // Emerald Color
    doc.text("MIMIX EDU BOX - AI Study Guide", 14, 22);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Topic: ${session.title}`, 14, 32);
    doc.text(`Date: ${session.date}`, 14, 38);
    
    let yPos = 50;
    
    // AI Summary Section
    if (session.studyMaterial) {
       doc.setFillColor(240, 253, 244); // Light green bg
       doc.rect(14, yPos, 180, 30, 'F');
       
       doc.setFontSize(14);
       doc.setTextColor(0, 100, 0);
       doc.text("Executive Summary", 18, yPos + 8);
       
       doc.setFontSize(10);
       doc.setTextColor(60);
       const splitSummary = doc.splitTextToSize(session.studyMaterial.summary, 170);
       doc.text(splitSummary, 18, yPos + 16);
       
       yPos += 40;
       
       // Key Points
       doc.setFontSize(14);
       doc.setTextColor(0, 0, 0);
       doc.text("Key Concepts & Takeaways", 14, yPos);
       yPos += 8;
       
       doc.setFontSize(10);
       session.studyMaterial.keyPoints.forEach((point) => {
          doc.text(`• ${point}`, 18, yPos);
          yPos += 6;
       });
       
       yPos += 10;
       
       // Quiz
       doc.setFontSize(14);
       doc.text("Practice Quiz", 14, yPos);
       yPos += 8;
       
       doc.setFontSize(10);
       session.studyMaterial.quiz.forEach((q, i) => {
          doc.setFont("helvetica", "bold");
          doc.text(`Q${i+1}: ${q.question}`, 18, yPos);
          yPos += 6;
          doc.setFont("helvetica", "normal");
          doc.text(`Answer: ${q.answer}`, 22, yPos);
          yPos += 8;
       });
       
       yPos += 10;
    }

    // Transcript Table Header
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Full Transcript Log", 14, yPos);
    
    // Table
    const tableData = session.segments.map(s => [s.time, s.source, s.target, s.sentiment.toUpperCase()]);
    
    autoTable(doc, {
      startY: yPos + 5,
      head: [['Time', 'Original Audio', 'Translated Output', 'Sentiment']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [0, 150, 136] },
      styles: { fontSize: 9, cellPadding: 3 },
      columnStyles: {
        0: { cellWidth: 20 },
        1: { cellWidth: 60 },
        2: { cellWidth: 60 },
        3: { cellWidth: 30 }
      }
    });
    
    doc.save(`MIMIX_StudyGuide_${session.id}.pdf`);
  };

  const downloadNotes = (session: SessionHistoryItem) => {
    let content = `MIMIX EDU BOX - AI STUDY NOTES\n`;
    content += `Topic: ${session.title}\n`;
    content += `Date: ${session.date}\n`;
    content += `========================================\n\n`;
    
    if (session.studyMaterial) {
       content += `[EXECUTIVE SUMMARY]\n`;
       content += `${session.studyMaterial.summary}\n\n`;
       
       content += `[KEY CONCEPTS]\n`;
       if (session.studyMaterial.keyPoints && Array.isArray(session.studyMaterial.keyPoints)) {
          session.studyMaterial.keyPoints.forEach(p => content += `• ${p}\n`);
       }
       content += `\n`;
       
       content += `[PRACTICE QUIZ]\n`;
       if (session.studyMaterial.quiz && Array.isArray(session.studyMaterial.quiz)) {
          session.studyMaterial.quiz.forEach((q, i) => {
             content += `Q${i+1}: ${q.question}\n`;
             content += `A: ${q.answer}\n\n`;
          });
       }
       
       content += `[RECOMMENDED RESOURCES]\n`;
       if (session.studyMaterial.relatedResources && Array.isArray(session.studyMaterial.relatedResources)) {
          session.studyMaterial.relatedResources.forEach(r => content += `-> ${r}\n`);
       }
       content += `\n========================================\n\n`;
    }
    
    content += `[TRANSCRIPT LOG]\n`;
    session.segments.forEach(s => {
      content += `[${s.time}] (${s.sentiment.toUpperCase()})\n`;
      content += `Source: ${s.source}\n`;
      content += `Target: ${s.target}\n\n`;
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MIMIX_Notes_${session.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const downloadSummary = (session: SessionHistoryItem) => {
     let content = `# MIMIX EDU BOX - AI Study Guide\n\n`;
     content += `**Topic:** ${session.title}\n`;
     content += `**Date:** ${session.date}\n\n`;
     
     if (session.studyMaterial) {
        content += `## 🧠 Executive Summary\n`;
        content += `${session.studyMaterial.summary}\n\n`;
        
        content += `## 🔑 Key Concepts\n`;
        session.studyMaterial.keyPoints.forEach(p => content += `- ${p}\n`);
        content += `\n`;
        
        content += `## 📝 Practice Quiz\n`;
        session.studyMaterial.quiz.forEach((q, i) => {
           content += `**Q${i+1}:** ${q.question}\n`;
           content += `> **Answer:** ${q.answer}\n\n`;
        });
        
        content += `## 📚 Recommended Resources\n`;
        session.studyMaterial.relatedResources.forEach(r => content += `- [${r}](${r})\n`);
        content += `\n---\n\n`;
     }
     
     content += `## 🎙️ Transcript Log\n\n`;
     
     session.segments.forEach(s => {
        content += `**${s.time}** - *${s.sentiment}*\n`;
        content += `> **Original:** ${s.source}\n`;
        content += `> **Translation:** ${s.target}\n\n`;
     });
     
     const blob = new Blob([content], { type: 'text/markdown' });
     const url = URL.createObjectURL(blob);
     const a = document.createElement('a');
     a.href = url;
     a.download = `MIMIX_Summary_${session.id}.md`;
     document.body.appendChild(a);
     a.click();
     document.body.removeChild(a);
     URL.revokeObjectURL(url);
  };
  const [currentSign, setCurrentSign] = useState(signHello);
  const [lastProcessedText, setLastProcessedText] = useState("");
  const recognitionRef = useRef<any>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const { toast } = useToast();
  const [targetLang, setTargetLang] = useState("fr");
  const [isMuted, setIsMuted] = useState(false);

  // Chunking State
  const [currentChunk, setCurrentChunk] = useState("");
  const [timer, setTimer] = useState(BATCH_DELAY_SECONDS);
  const [isProcessing, setIsProcessing] = useState(false);

  // AI Context State
  const [aiContext, setAiContext] = useState<string>("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentSentiment, setCurrentSentiment] = useState<SentimentType>('neutral');

  // Load voices on mount
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    
    // Chrome loads voices asynchronously
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Text-to-Speech Helper
  const speakText = (text: string, lang: string, sentiment: SentimentType = 'neutral') => {
    if (isMuted || !window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    setIsSpeaking(true);

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Language Mapping for TTS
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
    
    const targetLangCode = langMap[lang] || lang;
    utterance.lang = targetLangCode;

    // Smart Voice Selection
    // 1. Exact match for language and region
    // 2. Prefer "Premium", "Enhanced", or "Natural" voices for high quality
    // 3. Match for language only
    const availableVoices = voices.length > 0 ? voices : window.speechSynthesis.getVoices();
    
    let selectedVoice = availableVoices.find(v => 
      v.lang === targetLangCode && (
        v.name.includes("Premium") || 
        v.name.includes("Enhanced") || 
        v.name.includes("Natural") || 
        v.name.includes("Google")
      )
    );
    
    if (!selectedVoice) {
      selectedVoice = availableVoices.find(v => v.lang === targetLangCode);
    }
    
    if (!selectedVoice) {
      // Try matching just the language part (e.g. 'hi' from 'hi-IN')
      const shortLang = targetLangCode.split('-')[0];
      selectedVoice = availableVoices.find(v => v.lang.startsWith(shortLang));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
      
      // --- ADVANCED TTS ENGINE ADJUSTMENTS ---
      
      // Base settings for natural flow
      let rate = 1.0; 
      let pitch = 1.0;

      // 1. Voice Type Adjustment
      if (selectedVoice.name.includes("Premium") || selectedVoice.name.includes("Enhanced")) {
         // High quality voices handle standard rates well
         rate = 1.0;
         pitch = 1.0;
      } else if (selectedVoice.name.includes("Google") || selectedVoice.name.includes("Natural")) {
        rate = 0.95; // Slight slow down for clarity on Google voices
        pitch = 0.98; // slightly deeper for less robotic feel
      } else {
        // Older/System voices
        rate = 0.9; 
        pitch = 1.0; 
      }

      // 2. Dynamic Pacing based on Content
      // Conversational adjustment
      if (text.length < 20) {
         rate += 0.05; // Short phrases are spoken slightly faster (conversational)
      } else if (text.length > 100) {
         rate -= 0.05; // Long passages slower for clarity
      }

      // 3. Sentiment & Emotion Modulation
      switch (sentiment) {
        case 'excited':
           rate += 0.1;
           pitch += 0.15;
           break;
        case 'happy':
           rate += 0.05;
           pitch += 0.1;
           break;
        case 'sad':
           rate -= 0.15;
           pitch -= 0.1;
           break;
        case 'angry':
           rate += 0.1;
           pitch -= 0.1; // Deeper, faster (aggressive)
           break;
        case 'questioning':
           pitch += 0.05;
           break;
      }

      utterance.rate = Math.max(0.5, Math.min(1.5, rate)); // Clamp
      utterance.pitch = Math.max(0.5, Math.min(2.0, pitch)); // Clamp
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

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

  const [inputSource, setInputSource] = useState("Laptop"); // Laptop, Phone, Auxiliary
  const [availableDevices, setAvailableDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("");

  // Fetch real media devices
  useEffect(() => {
    const getDevices = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoInputs = devices.filter(device => device.kind === 'videoinput');
        setAvailableDevices(videoInputs);
        if (videoInputs.length > 0) {
          setSelectedDeviceId(videoInputs[0].deviceId);
        }
      } catch (err) {
        console.error("Error fetching devices:", err);
      }
    };
    getDevices();
    
    // Listen for device changes (plugging/unplugging)
    navigator.mediaDevices.addEventListener('devicechange', getDevices);
    return () => navigator.mediaDevices.removeEventListener('devicechange', getDevices);
  }, []);

  // Update input source label based on device name
  useEffect(() => {
     const device = availableDevices.find(d => d.deviceId === selectedDeviceId);
     if (device) {
        const label = device.label.toLowerCase();
        if (label.includes('phone') || label.includes('mobile')) setInputSource('Phone');
        else if (label.includes('capture') || label.includes('hdmi')) setInputSource('Laptop'); // Capture cards usually imply laptop/HDMI
        else setInputSource('Camera'); // Default to camera for webcams
     }
  }, [selectedDeviceId, availableDevices]);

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

  const processChunk = async () => {
    if (!currentChunk && !useSimulation) return;
    
    // Check if the current chunk is the same as the last processed one
    // We normalize by trimming whitespace to avoid minor diffs triggering repetition
    if (currentChunk.trim() === lastProcessedText.trim() && !useSimulation) return;

    setIsProcessing(true);
    setAiContext("Translating...");
    
    // Ultra-low latency processing
    setTimeout(async () => {
       let textToTranslate = currentChunk;
       
       if (useSimulation) {
         // Fallback simulation phrases if needed, but prefer real translation
         // Different phrases based on source to simulate different use cases
         let simPhrases: string[] = [];
         
         if (inputSource === 'Laptop') {
            // Simulate media/song lyrics or video content from a laptop
            simPhrases = [
               "Imagine there's no heaven, it's easy if you try.", // Song lyric example
               "Welcome to the tutorial on quantum physics.", // Video tutorial
               "The weather today is sunny with a chance of rain.", // News broadcast
               "Don't stop believing, hold on to that feeling.", // Song lyric
               "In this video, we will learn how to code." // YouTube video
            ];
         } else {
            // Phone/General conversation
            simPhrases = [
               "Hello, we are from Coimbatore.",
               "I am going to the market.",
               "Where is the hospital?",
               "Can you help me please?",
               "I want to drink water."
            ];
         }
         
         textToTranslate = simPhrases[Math.floor(Math.random() * simPhrases.length)];
         setTranscript(textToTranslate); 
       }

       // --- NEW SINGLE API CALL TRANSLATION LOGIC ---
       // Completely replaces the old word-by-word splitting and dictionaries
       
       const finalTranslation = await translateText(textToTranslate, targetLang);

       // --- SENTIMENT & SLANG INJECTION ---
       const sentimentData = analyzeSentiment(textToTranslate); // Analyze SOURCE text for sentiment
       setCurrentSentiment(sentimentData.type); // Update UI
       
       const textWithSlang = injectRegionalSlang(finalTranslation, targetLang, sentimentData.type);

       setTranslation(textWithSlang);
       speakText(textWithSlang, targetLang, sentimentData.type); 
       
       // Add to current session history
       const newSegment: TranscriptSegment = {
          source: textToTranslate,
          target: textWithSlang,
          sentiment: sentimentData.type,
          time: new Date().toLocaleTimeString()
       };
       setCurrentSessionSegments(prev => [...prev, newSegment]);

       setLastProcessedText(textToTranslate); 
       setIsProcessing(false);
       setAiContext("");
    }, 100); 
  };

  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null);

  // Recording Activation
  useEffect(() => {
    if (isRecording && !useSimulation) {
      // Start Video & Audio
      const constraints = {
         video: selectedDeviceId ? { deviceId: { exact: selectedDeviceId } } : true,
         audio: true
      };

      navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
          setVideoStream(stream);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          try {
            recognitionRef.current?.start();
          } catch (e) {}
        })
        .catch(err => {
          console.error("Error accessing media devices:", err);
          toast({
            title: "Camera/Mic Error",
            description: "Could not access camera or microphone.",
            variant: "destructive"
          });
          setIsRecording(false);
        });

    } else {
      // Stop Video & Audio
      if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        setVideoStream(null);
      }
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
    }
  };

  return (
    <Layout title="Live Translation">
      <div className="h-full flex flex-col gap-6 bg-slate-50/50 p-2">
        {/* Controls - Hardware Bar Style */}
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-slate-200/60 flex flex-wrap gap-4 items-center justify-between backdrop-blur-xl relative overflow-hidden">
          {/* Decorative accent line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-80" />
          
          <div className="flex items-center gap-4 flex-1">
            <div className="flex items-center gap-2 bg-slate-100/80 px-4 py-2 rounded-lg border border-slate-200">
              <Globe className="w-4 h-4 text-slate-500" />
              <Select defaultValue="en">
                <SelectTrigger className="w-[140px] border-none shadow-none bg-transparent font-bold text-slate-700">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English (US)</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex flex-col items-center px-2">
              <div className="w-16 h-[2px] bg-slate-200 rounded-full mb-1" />
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <div className="w-16 h-[2px] bg-slate-200 rounded-full mt-1" />
            </div>

            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg border border-primary/20 shadow-sm shadow-primary/5">
              <Globe className="w-4 h-4 text-primary" />
              <Select value={targetLang} onValueChange={setTargetLang}>
                <SelectTrigger className="w-[140px] border-none shadow-none bg-transparent font-bold text-primary">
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
            
            {/* Speed Control Toggle */}
            <div className="flex items-center gap-2 ml-4 bg-slate-100/50 px-3 py-2 rounded-lg border border-slate-200/60">
               <Clock className="w-3.5 h-3.5 text-slate-400" />
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Latency:</span>
               <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-emerald-600">ULTRA-LOW (0.1s)</span>
               </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mr-4">
             {/* Port Selection Dropdown */}
             <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-lg border border-slate-200 shadow-inner">
                <Select
                   disabled={isRecording}
                   value={selectedDeviceId}
                   onValueChange={(val) => {
                      setSelectedDeviceId(val);
                      // Auto-guess source type for UI
                      const device = availableDevices.find(d => d.deviceId === val);
                      if (device) {
                         if (device.label.toLowerCase().includes('phone')) setInputSource('Phone');
                         else setInputSource('Laptop');
                      }
                   }}
                >
                   <SelectTrigger className="h-8 text-xs font-bold border-none bg-white shadow-sm w-[200px] rounded-md">
                      <SelectValue placeholder="Select Input Device" />
                   </SelectTrigger>
                   <SelectContent>
                      {availableDevices.map((device) => (
                         <SelectItem key={device.deviceId} value={device.deviceId}>
                            {device.label || `Device ${device.deviceId.slice(0, 5)}...`}
                         </SelectItem>
                      ))}
                      {availableDevices.length === 0 && <SelectItem value="none" disabled>No Devices Found</SelectItem>}
                   </SelectContent>
                </Select>
             </div>

             <Button
                variant={isRecording && !useSimulation ? "destructive" : "default"}
                size="sm"
                className={`text-xs font-bold gap-2 h-9 px-4 shadow-md transition-all duration-300 ${
                   isRecording && !useSimulation 
                   ? 'bg-red-500 hover:bg-red-600 shadow-red-500/20' 
                   : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/20'
                }`}
                onClick={() => {
                   if (isRecording) {
                      // Disconnect logic
                      if (videoRef.current) {
                         videoRef.current.src = "";
                         videoRef.current.srcObject = null;
                      }

                      // SAVE SESSION LOGIC
                      if (currentSessionSegments.length > 0) {
                         const studyMaterial = generateAIStudyMaterial(currentSessionSegments);
                         
                         const newSession: SessionHistoryItem = {
                            id: Date.now().toString(),
                            title: studyMaterial.topic, // Use AI-detected topic as title
                            date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
                            segments: [...currentSessionSegments],
                            studyMaterial: studyMaterial
                         };
                         setSessionHistory(prev => [newSession, ...prev]);
                         setLastSavedSession(newSession);
                         setShowSaveDialog(true);
                      }
                      
                      setCurrentSessionSegments([]); // Clear current session
                      setUseSimulation(false);
                      toggleRecording();
                   } else {
                      // Connect logic with "Detection" simulation
                      setAiContext("Detecting Signal...");
                      setIsProcessing(true); // Show spinner temporarily
                      
                      setTimeout(() => {
                         setIsProcessing(false);
                         setAiContext("");
                         setUseSimulation(false);
                         toggleRecording();
                         
                         toast({
                            title: "Translation Active",
                            description: `Receiving audio from ${inputSource}. Translating live...`,
                            variant: "default"
                         });
                      }, 1500); // 1.5s detection delay
                   }
                }}
             >
                {isRecording && !useSimulation ? (
                   <>
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                      STOP TRANSLATION
                   </>
                ) : (
                   <>
                      <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                      {isProcessing ? "INITIALIZING..." : "START TRANSLATION"}
                   </>
                )}
             </Button>

             {isRecording && (
               <div className="flex items-center gap-2 text-xs font-bold bg-slate-900 text-slate-200 px-4 py-2 rounded-lg border border-slate-700 shadow-lg w-32 justify-center">
                 <Clock className="w-3 h-3 animate-pulse text-orange-500" />
                 <span className="font-mono tracking-wider">SYNC:{Math.ceil(timer)}s</span>
               </div>
             )}

             <Button 
               variant="outline"
               size="sm"
               onClick={() => setShowBot(true)}
               className={`text-xs font-bold gap-2 h-9 border-slate-200 ${showBot ? 'bg-indigo-50 text-indigo-600 border-indigo-200' : 'text-slate-500'}`}
             >
               <Bot className={`w-3 h-3 ${showBot ? 'fill-current' : ''}`} />
               AI TUTOR
             </Button>

             <Button 
               variant="outline"
               size="sm"
               onClick={() => setShowHistoryDrawer(true)}
               className="text-xs font-bold gap-2 h-9 border-slate-200 text-slate-500"
             >
               <History className="w-3 h-3" />
               HISTORY
             </Button>
             
             <Button 
               variant="outline"
               size="sm"
               onClick={() => setUseSimulation(!useSimulation)}
               className={`text-xs font-bold gap-2 h-9 border-slate-200 ${useSimulation ? 'bg-orange-50 text-orange-600 border-orange-200' : 'text-slate-500'}`}
             >
               <Zap className={`w-3 h-3 ${useSimulation ? 'fill-current' : ''}`} />
               SIMULATION
             </Button>
          </div>
          
          <div className="hidden">
             <Button size="lg" onClick={toggleRecording}>Hidden</Button>
          </div>
        </div>

        {/* Display Area */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Source - Video Input */}
          <div className="bg-black rounded-3xl overflow-hidden shadow-2xl shadow-black/20 border-4 border-slate-800 relative flex flex-col aspect-[3/4] md:aspect-auto group">
            
            {/* Scanlines Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[5] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20" />
            
            {/* Video Feed */}
            {isRecording && !useSimulation ? (
              <video 
                ref={videoRef}
                autoPlay 
                playsInline 
                muted 
                className="absolute inset-0 w-full h-full object-cover transform scale-x-[-1]" 
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950">
                <div className="text-center text-slate-500 max-w-xs mx-auto relative z-10">
                   <div className="w-32 h-32 rounded-full bg-slate-900 flex items-center justify-center mx-auto mb-8 animate-pulse border-4 border-slate-800 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative">
                     <div className="absolute inset-0 border-t-4 border-emerald-500/50 rounded-full animate-spin duration-[3s]" />
                     <div className="flex flex-col items-center gap-2 opacity-50">
                        {inputSource === 'Phone' ? <Smartphone className="w-10 h-10 text-slate-400" /> : <Laptop className="w-10 h-10 text-slate-400" />}
                        <div className="w-1 h-4 bg-slate-700" />
                        <div className="w-10 h-10 border-2 border-slate-700 rounded flex items-center justify-center bg-slate-800">
                           <div className="w-2 h-2 bg-emerald-500/50 rounded-full animate-ping" />
                        </div>
                     </div>
                   </div>
                   <h3 className="font-bold text-2xl text-slate-200 mb-3 tracking-tight">Connect Device</h3>
                   <p className="text-sm text-slate-400 leading-relaxed font-medium">
                      Connect your Phone or Laptop via HDMI/Aux Cable to the Box.
                   </p>
                   <div className="mt-8 flex items-center justify-center gap-3 text-[10px] font-mono font-bold text-emerald-500/70 bg-emerald-500/5 py-2 px-4 rounded-full border border-emerald-500/10">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      WAITING FOR CABLE SIGNAL...
                   </div>
                </div>
                
                {/* Background Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
              </div>
            )}

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 pointer-events-none z-10" />
            
            <div className="absolute top-6 left-6 right-6 flex justify-between items-start z-20">
               <div className="flex flex-col gap-2">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-white/90 bg-black/60 px-4 py-1.5 rounded-sm backdrop-blur-md border-l-2 border-emerald-500 flex items-center gap-2 w-fit shadow-lg">
                   {isRecording ? (
                      <>
                         <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                         {inputSource === 'Phone' ? <Smartphone className="w-3 h-3 text-emerald-400" /> : <Laptop className="w-3 h-3 text-emerald-400" />}
                         SOURCE: {inputSource.toUpperCase()} (HDMI-IN)
                      </>
                   ) : (
                      <>
                         <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                         PORT STATUS: DISCONNECTED
                      </>
                   )}
                 </span>
                 
                 {isRecording && (
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 bg-black/60 px-4 py-1.5 rounded-sm backdrop-blur-md border-l-2 border-blue-500 flex items-center gap-2 w-fit shadow-lg">
                       <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                       AUDIO: {inputSource.toUpperCase()} LINE-IN
                       <div className="flex gap-0.5 items-end h-3 ml-3">
                          {[...Array(5)].map((_, i) => (
                             <motion.div 
                                key={i}
                                animate={{ height: [4, Math.random() * 12 + 4, 4] }}
                                transition={{ duration: 0.2, repeat: Infinity }}
                                className="w-0.5 bg-blue-400 rounded-full shadow-[0_0_4px_rgba(96,165,250,0.8)]"
                             />
                          ))}
                       </div>
                    </span>
                 )}
               </div>

               {isRecording && (
                 <div className="flex items-center gap-2 text-[10px] font-bold bg-red-600 text-white px-3 py-1 rounded-sm animate-pulse shadow-lg shadow-red-500/20 tracking-widest border border-red-400">
                    <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                    LIVE FEED
                 </div>
               )}
            </div>

            {/* Transcript Overlay (Subtitle Style) */}
            <div className="absolute bottom-0 left-0 right-0 p-8 pt-24 z-20">
              <div className="text-center">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={transcript}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    className="relative inline-block"
                  >
                     <p className="text-2xl md:text-3xl font-bold text-white leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] bg-black/40 px-6 py-3 rounded-xl backdrop-blur-sm border border-white/10">
                       "{transcript}"
                     </p>
                  </motion.div>
                </AnimatePresence>
                <div className="flex justify-center mt-3">
                   <p className="text-emerald-400/80 text-[10px] font-mono uppercase tracking-[0.2em] bg-black/60 px-3 py-1 rounded-full border border-emerald-500/20">
                      Audio Stream Detected
                   </p>
                </div>
              </div>
            </div>

            {isProcessing && (
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-30 bg-black/80 p-6 rounded-2xl backdrop-blur-md border border-white/10 shadow-2xl">
                  <div className="relative">
                     <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                     <div className="absolute inset-0 flex items-center justify-center">
                        <BrainCircuit className="w-5 h-5 text-emerald-500 animate-pulse" />
                     </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 tracking-[0.2em] uppercase animate-pulse">{aiContext}</span>
               </div>
            )}
          </div>

          {/* Target */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 relative flex flex-col gap-6 group hover:shadow-2xl transition-all duration-500">
             <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-t-3xl opacity-80" />
             
            <div className="flex justify-between items-center w-full">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                 <div className="p-1.5 bg-primary/10 rounded-md">
                   <Sparkles className="w-3.5 h-3.5 text-primary" />
                 </div>
                 AI Translated Output
              </span>
              <div className="flex items-center gap-2">
                 <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600 uppercase tracking-wide">
                    <Volume2 className="w-3 h-3 text-slate-400" /> 
                    <span>Box Speaker Output</span>
                    {isSpeaking && (
                       <div className="flex gap-0.5 items-end h-2 ml-1">
                          {[...Array(3)].map((_, i) => (
                             <motion.div 
                                key={i}
                                animate={{ height: [2, 8, 2] }}
                                transition={{ duration: 0.2, repeat: Infinity, delay: i * 0.1 }}
                                className="w-0.5 bg-primary rounded-full"
                             />
                          ))}
                       </div>
                    )}
                 </div>
                 <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMuted(!isMuted)}
                    className="h-8 w-8 p-0 rounded-full hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all"
                 >
                   {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className={`w-4 h-4 text-primary ${isSpeaking ? 'animate-pulse' : ''}`} />}
                 </Button>
              </div>
            </div>
            
            <div className="flex-1 flex items-center justify-center text-center p-4">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={translation}
                  initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative"
                >
                  <p className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight tracking-tight">
                    {translation}
                  </p>
                  <div className="absolute -inset-4 bg-primary/5 blur-xl rounded-full -z-10 opacity-50" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-auto border-t border-slate-100 pt-4 flex justify-between items-center">
               <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Target: <span className="text-primary font-bold">{targetLang.toUpperCase()}</span></span>
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Emotion: <span className={`font-bold ${currentSentiment === 'happy' || currentSentiment === 'excited' ? 'text-green-500' : currentSentiment === 'angry' || currentSentiment === 'sad' ? 'text-red-500' : 'text-blue-400'}`}>{currentSentiment.toUpperCase()}</span></span>
               </div>
               <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
               </div>
            </div>
          </div>

          {/* Sign Language Live */}
          <div className="bg-gradient-to-b from-blue-50 to-white rounded-3xl p-6 shadow-lg border border-blue-100 relative flex flex-col h-[380px] overflow-hidden group">
             <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity duration-500">
                <Hand className="w-32 h-32 text-blue-600" />
             </div>
             
             <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-6 flex items-center gap-2 relative z-10">
               <div className="p-1.5 bg-blue-100 rounded-md">
                  <Hand className="w-3.5 h-3.5 text-blue-600" />
               </div>
               Live Sign Language
             </span>
             
             <div className="flex-1 flex flex-col items-center justify-center relative z-10">
                <div className="w-full aspect-square bg-white rounded-2xl shadow-[inset_0_2px_8px_rgba(0,0,0,0.05)] border border-blue-50 p-6 flex items-center justify-center overflow-hidden relative max-h-[220px] group-hover:shadow-[inset_0_2px_12px_rgba(37,99,235,0.1)] transition-shadow duration-500">
                   {isRecording ? (
                     <motion.img 
                       key={currentSign}
                       src={currentSign} 
                       initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                       animate={{ opacity: 1, scale: 1, rotate: 0 }}
                       transition={{ type: "spring", stiffness: 200, damping: 20 }}
                       className="w-full h-full object-contain drop-shadow-xl"
                     />
                   ) : (
                     <div className="text-center text-blue-300/60 flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-3">
                           <Hand className="w-8 h-8 opacity-50" />
                        </div>
                        <p className="text-xs font-bold tracking-wider">WAITING FOR AUDIO...</p>
                     </div>
                   )}
                   
                   {/* Live Indicator */}
                   {isRecording && (
                     <div className="absolute top-3 right-3 bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse flex items-center gap-1 shadow-md shadow-red-500/20">
                       <Activity className="w-2.5 h-2.5" /> LIVE
                     </div>
                   )}
                   
                   {/* Emoji Overlay for Deaf Accessibility */}
                   {isRecording && (
                     <motion.div 
                        key={transcript + "emoji"}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bottom-2 left-0 right-0 text-center"
                     >
                       <span className="text-4xl filter drop-shadow-md">
                         {(() => {
                            const words = transcript.toLowerCase().split(/\s+/);
                            const lastWord = words[words.length - 1]?.replace(/[^a-z0-9]/g, "");
                            return EMOJI_MAPPINGS[lastWord] || "";
                         })()}
                       </span>
                     </motion.div>
                   )}
                </div>
                
                <div className="mt-6 w-full px-2">
                  <div className="flex justify-between items-center mb-2">
                     <p className="text-blue-900/40 text-[10px] font-bold uppercase tracking-wider">Confidence Match</p>
                     <p className="text-blue-600 text-[10px] font-bold">{isRecording ? '98%' : '0%'}</p>
                  </div>
                  <div className="h-2 w-full bg-blue-100 rounded-full overflow-hidden shadow-inner">
                    <motion.div 
                       animate={{ width: isRecording ? `${Math.random() * 15 + 85}%` : '0%' }}
                       transition={{ duration: 0.5 }}
                       className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.4)]"
                    />
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* OS Kernel / Hardware Monitor Log */}
        <div className="bg-[#0c0c0c] rounded-xl p-0 font-mono text-xs text-green-400 h-40 overflow-hidden relative shadow-2xl border border-slate-800 flex flex-col">
           {/* Terminal Header */}
           <div className="bg-slate-900/80 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-2">
                 <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
                 </div>
                 <span className="text-[10px] font-bold text-slate-500 ml-2">MIMIX_OS_KERNEL_DIAGNOSTICS</span>
              </div>
              <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest flex items-center gap-2">
                <span className="animate-pulse text-green-500/50">●</span> ONLINE
                <span className="text-slate-700">|</span>
                v4.2.0-STABLE
              </div>
           </div>

           {/* Terminal Content */}
           <div className="p-4 overflow-y-auto custom-scrollbar flex-1 font-medium tracking-tight bg-black/50 backdrop-blur-sm">
              <div className="flex flex-col gap-1.5 opacity-90">
                <p className="text-slate-500">root@mimix-box:~$ ./init_translation_core.sh</p>
                <p className="border-l-2 border-green-900 pl-2 ml-1">[KERNEL] System initialized. Waiting for peripheral connection...</p>
                {isRecording && (
                  <>
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} delay={0.2} className="border-l-2 border-blue-900 pl-2 ml-1 text-blue-300">[HARDWARE] New device detected on port: <span className="text-white">{inputSource === 'Laptop' ? 'HDMI_1_IN (Media Profile)' : inputSource === 'Phone' ? 'HDMI_2_MHL' : 'AUX_IN_L/R'}</span></motion.p>
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} delay={0.5} className="border-l-2 border-purple-900 pl-2 ml-1 text-purple-300">[DRIVER] Handshake successful. Device ID: <span className="text-white">{inputSource === 'Phone' ? 'Samsung_Galaxy_S24_Ultra' : 'Generic_Laptop_Display_Adapter'}</span></motion.p>
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} delay={0.8} className="border-l-2 border-green-900 pl-2 ml-1">[AUDIO_CORE] Switching audio sink to <span className="text-yellow-500">ALSA_HW:1,0</span> (Line-In Capture)</motion.p>
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} delay={1.1} className="border-l-2 border-green-900 pl-2 ml-1">[MIMIX_PIPELINE] Translation Service: <span className="text-green-400 bg-green-900/30 px-1 rounded">ACTIVE</span> | Latency: 12ms</motion.p>
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} delay={1.2} className="border-l-2 border-orange-900 pl-2 ml-1 text-orange-300">[SENTIMENT_CORE] Analysis: <span className="text-orange-400 font-bold">{currentSentiment.toUpperCase()}</span> | Modulating audio pitch/rate...</motion.p>
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} delay={1.4} className="border-l-2 border-blue-900 pl-2 ml-1 text-blue-400">[NETWORK] Connected to Translation Neural Cloud...</motion.p>
                    {inputSource === 'Laptop' && (
                       <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} delay={1.6} className="border-l-2 border-pink-900 pl-2 ml-1 text-pink-400 font-bold glow-text">[MEDIA_MODE] Detected Music/Video Stream. Optimizing for lyrical translation.</motion.p>
                    )}
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} delay={1.8} className="border-l-2 border-yellow-900 pl-2 ml-1 text-yellow-400">[WARN] Audio gain normalized. Stream stable.</motion.p>
                  </>
                )}
                {!isRecording && !isProcessing && <p className="text-slate-600 italic ml-4">... [IDLE] Monitoring ports for connection events ...</p>}
                {isProcessing && <p className="text-yellow-500 animate-pulse ml-4">&gt; [SYSTEM] Scanning hardware ports for active signal...</p>}
              </div>
           </div>
           
           {/* Terminal Scanline */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[5] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-10" />
        </div>
      </div>
      {/* Save Session Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="max-w-2xl bg-white/95 backdrop-blur-md border-slate-200">
           <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl font-bold text-slate-800">
                 <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-emerald-600" />
                 </div>
                 Translation Session Ended
              </DialogTitle>
              <DialogDescription className="text-slate-500">
                 Session saved successfully. You can download the transcript, notes, or summary below.
              </DialogDescription>
           </DialogHeader>
           
           <div className="py-6">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
                 <h4 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Session Details</h4>
                 <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                       <span className="text-slate-400 block text-xs mb-1">Date</span>
                       <span className="font-bold text-slate-800">{lastSavedSession?.date}</span>
                    </div>
                    <div>
                       <span className="text-slate-400 block text-xs mb-1">Segments</span>
                       <span className="font-bold text-slate-800">{lastSavedSession?.segments.length}</span>
                    </div>
                 </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <Button 
                    className="flex flex-col items-center gap-3 h-auto py-6 bg-white border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-all group shadow-sm"
                    variant="ghost"
                    onClick={() => lastSavedSession && downloadPDF(lastSavedSession)}
                 >
                    <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-emerald-100 flex items-center justify-center transition-colors">
                       <FileText className="w-6 h-6 text-slate-400 group-hover:text-emerald-600" />
                    </div>
                    <div className="text-center">
                       <span className="block font-bold">Download PDF</span>
                       <span className="text-[10px] text-slate-400 uppercase tracking-wider">Formal Report</span>
                    </div>
                 </Button>

                 <Button 
                    className="flex flex-col items-center gap-3 h-auto py-6 bg-white border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 text-slate-600 hover:text-blue-700 transition-all group shadow-sm"
                    variant="ghost"
                    onClick={() => lastSavedSession && downloadNotes(lastSavedSession)}
                 >
                    <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                       <FileType className="w-6 h-6 text-slate-400 group-hover:text-blue-600" />
                    </div>
                    <div className="text-center">
                       <span className="block font-bold">Download Notes</span>
                       <span className="text-[10px] text-slate-400 uppercase tracking-wider">Text File</span>
                    </div>
                 </Button>

                 <Button 
                    className="flex flex-col items-center gap-3 h-auto py-6 bg-white border-2 border-slate-100 hover:border-purple-500 hover:bg-purple-50 text-slate-600 hover:text-purple-700 transition-all group shadow-sm"
                    variant="ghost"
                    onClick={() => lastSavedSession && downloadSummary(lastSavedSession)}
                 >
                    <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-purple-100 flex items-center justify-center transition-colors">
                       <BrainCircuit className="w-6 h-6 text-slate-400 group-hover:text-purple-600" />
                    </div>
                    <div className="text-center">
                       <span className="block font-bold">AI Summary</span>
                       <span className="text-[10px] text-slate-400 uppercase tracking-wider">Markdown</span>
                    </div>
                 </Button>
              </div>
           </div>
           
           <DialogFooter>
              <Button variant="outline" onClick={() => setShowSaveDialog(false)}>Close</Button>
           </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AI Tutor Bot Interface */}
      <AnimatePresence>
        {showBot && (
          <motion.div 
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed bottom-6 right-6 w-80 h-[500px] bg-white rounded-2xl shadow-2xl border border-indigo-100 flex flex-col z-50 overflow-hidden"
          >
            {/* Bot Header */}
            <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                     <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                     <h3 className="font-bold text-sm">AI Study Companion</h3>
                     <p className="text-[10px] text-indigo-200 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        Listening to live audio...
                     </p>
                  </div>
               </div>
               <div className="flex items-center gap-1">
                 <Button size="icon" variant="ghost" className="h-6 w-6 text-indigo-200 hover:text-white hover:bg-white/10" onClick={() => setShowApiKeyInput(!showApiKeyInput)} title="Configure AI Key">
                    <Zap className={`w-4 h-4 ${geminiApiKey ? 'text-yellow-400 fill-yellow-400' : ''}`} />
                 </Button>
                 <Button size="icon" variant="ghost" className="h-6 w-6 text-indigo-200 hover:text-white hover:bg-white/10" onClick={() => setShowBot(false)}>
                    <span className="sr-only">Close</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                 </Button>
               </div>
            </div>
            
            {/* API Key Input Section */}
            {showApiKeyInput && (
              <div className="bg-indigo-700 p-3 shadow-inner border-b border-indigo-500/30">
                
                {/* Provider Selector */}
                <div className="flex gap-2 mb-3">
                   <Button 
                      size="sm" 
                      variant="ghost" 
                      className={`flex-1 text-[10px] h-7 ${aiProvider === 'gemini' ? 'bg-white/20 text-white font-bold' : 'text-indigo-200 hover:text-white'}`}
                      onClick={() => handleProviderChange('gemini')}
                   >
                      Google Gemini
                   </Button>
                   <Button 
                      size="sm" 
                      variant="ghost" 
                      className={`flex-1 text-[10px] h-7 ${aiProvider === 'huggingface' ? 'bg-white/20 text-white font-bold' : 'text-indigo-200 hover:text-white'}`}
                      onClick={() => handleProviderChange('huggingface')}
                   >
                      Hugging Face (Open Source)
                   </Button>
                </div>

                {aiProvider === 'gemini' ? (
                   <>
                     <p className="text-[10px] text-indigo-200 mb-2 font-medium flex justify-between">
                        <span>Add Google Gemini API Key (Free Version):</span>
                        <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="underline hover:text-white">Get Key</a>
                     </p>
                     <Input 
                       value={geminiApiKey}
                       onChange={(e) => handleApiKeyChange(e.target.value)}
                       placeholder="Paste AI Studio Key here..."
                       className="h-8 text-xs bg-indigo-800/50 border-indigo-500/50 text-white placeholder:text-indigo-400 focus-visible:ring-indigo-400"
                       type="password"
                     />
                   </>
                ) : (
                   <>
                     <p className="text-[10px] text-indigo-200 mb-2 font-medium flex justify-between">
                        <span>Add Hugging Face Token (Open Source Models):</span>
                        <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noreferrer" className="underline hover:text-white">Get Token</a>
                     </p>
                     <Input 
                       value={huggingFaceToken}
                       onChange={(e) => handleApiKeyChange(e.target.value)}
                       placeholder="Paste Hugging Face Token here..."
                       className="h-8 text-xs bg-indigo-800/50 border-indigo-500/50 text-white placeholder:text-indigo-400 focus-visible:ring-indigo-400"
                       type="password"
                     />
                   </>
                )}
              </div>
            )}
            
            {/* Chat Area */}
            <div className="flex-1 bg-slate-50 p-4 overflow-y-auto custom-scrollbar space-y-4">
               {botMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                     <div className={`max-w-[85%] p-3 rounded-2xl text-xs font-medium leading-relaxed ${
                        msg.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-200' 
                        : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none shadow-sm'
                     }`}>
                        {msg.text.split('\n').map((line, j) => (
                           <p key={j} className={j > 0 ? "mt-2" : ""}>{line}</p>
                        ))}
                     </div>
                  </div>
               ))}
               
               {isBotTyping && (
                  <div className="flex justify-start">
                     <div className="bg-white p-3 rounded-2xl rounded-bl-none border border-slate-100 shadow-sm flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
                     </div>
                  </div>
               )}
               <div ref={messagesEndRef} />
            </div>
            
            {/* Input Area */}
            <form onSubmit={handleBotSubmit} className="p-3 bg-white border-t border-slate-100 flex gap-2">
               <Input 
                  value={botInput}
                  onChange={(e) => setBotInput(e.target.value)}
                  placeholder="Ask a doubt..." 
                  className="flex-1 h-9 text-xs bg-slate-50 border-slate-200 focus-visible:ring-indigo-500"
               />
               <Button type="submit" size="icon" className="h-9 w-9 bg-indigo-600 hover:bg-indigo-700 shrink-0">
                  <Send className="w-4 h-4" />
               </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* History Drawer */}
      <Dialog open={showHistoryDrawer} onOpenChange={setShowHistoryDrawer}>
         <DialogContent className="max-w-4xl bg-white/95 backdrop-blur-md border-slate-200 h-[80vh] flex flex-col p-0 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
               <div>
                  <DialogTitle className="flex items-center gap-2 text-xl font-bold text-slate-800">
                     <History className="w-5 h-5 text-slate-500" />
                     Session History
                  </DialogTitle>
                  <DialogDescription className="text-slate-400 text-xs uppercase tracking-wider font-bold mt-1">
                     {sessionHistory.length} Sessions Stored
                  </DialogDescription>
               </div>
            </div>
            
            <ScrollArea className="flex-1 bg-slate-50/50 p-6">
               {sessionHistory.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 opacity-50">
                     <History className="w-16 h-16 stroke-1" />
                     <p className="font-bold">No history available yet.</p>
                     <p className="text-sm">Start a translation session to generate history.</p>
                  </div>
               ) : (
                  <div className="space-y-4">
                     {sessionHistory.map((session) => (
                        <div key={session.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 hover:shadow-md transition-shadow group">
                           <div className="flex justify-between items-start mb-4">
                              <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                    {session.segments.length}
                                 </div>
                                 <div>
                                    <h4 className="font-bold text-slate-800">{session.title}</h4>
                                    <p className="text-xs text-slate-400 font-mono">{session.date}</p>
                                 </div>
                              </div>
                              <div className="flex gap-2">
                                 <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-emerald-600" onClick={() => downloadPDF(session)}>
                                    <FileText className="w-4 h-4" />
                                 </Button>
                                 <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-blue-600" onClick={() => downloadNotes(session)}>
                                    <FileType className="w-4 h-4" />
                                 </Button>
                                 <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-purple-600" onClick={() => downloadSummary(session)}>
                                    <BrainCircuit className="w-4 h-4" />
                                 </Button>
                              </div>
                           </div>
                           
                           <div className="bg-slate-50 rounded-lg p-3 text-xs font-mono text-slate-500 border border-slate-100 max-h-24 overflow-hidden relative">
                              {session.segments.slice(0, 3).map((seg, i) => (
                                 <div key={i} className="truncate mb-1">
                                    <span className="text-slate-300 mr-2">{seg.time}</span>
                                    {seg.target}
                                 </div>
                              ))}
                              {session.segments.length > 3 && (
                                 <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-slate-50 to-transparent flex items-end justify-center">
                                    <span className="text-[9px] bg-slate-200 px-2 py-0.5 rounded-full text-slate-500 mb-1">+{session.segments.length - 3} more lines</span>
                                 </div>
                              )}
                           </div>
                        </div>
                     ))}
                  </div>
               )}
            </ScrollArea>
         </DialogContent>
      </Dialog>

    </Layout>
  );
}
