import { Layout } from "@/components/layout";
import { useState, useEffect, useRef } from "react";
import { Mic, Pause, Volume2, Globe, Hand, Activity, Zap, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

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

// Mock Translations for prototype since we can't use real backend API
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
  }
};

export default function LiveTranslation() {
  const [isRecording, setIsRecording] = useState(false);
  const [useSimulation, setUseSimulation] = useState(false);
  const [transcript, setTranscript] = useState("Waiting for speech...");
  const [translation, setTranslation] = useState("...");
  const [currentSign, setCurrentSign] = useState(signHello);
  const recognitionRef = useRef<any>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const { toast } = useToast();
  const [targetLang, setTargetLang] = useState("fr");

  // Chunking State
  const [currentChunk, setCurrentChunk] = useState("");
  const [timer, setTimer] = useState(10);
  const [isProcessing, setIsProcessing] = useState(false);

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
          // Accumulate into current chunk
          setCurrentChunk(prev => {
             // Avoid duplicating if interim repeats
             if (prev.endsWith(interimTranscript)) return prev;
             return interimTranscript; // In interim mode, we just take the latest snippet usually
          });
          
          // Also show immediate feedback in transcript
          setTranscript(interimTranscript);

          // Update signs immediately for responsiveness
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

  // 10-Second Batch Processing Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRecording) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            // Time to process chunk
            processChunk();
            return 10; // Reset timer
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setTimer(10);
      setAudioLevel(0);
    }

    return () => clearInterval(interval);
  }, [isRecording, currentChunk, useSimulation]);

  const processChunk = () => {
    if (!currentChunk && !useSimulation) return;
    
    setIsProcessing(true);
    
    // Simulate processing delay
    setTimeout(() => {
       let textToTranslate = currentChunk;
       
       if (useSimulation) {
         // Pick a random phrase for simulation chunk
         textToTranslate = SIMULATION_PHRASES[Math.floor(Math.random() * SIMULATION_PHRASES.length)];
         setTranscript(textToTranslate); // Update transcript to show what was "simulated"
       }

       // Perform mock translation
       // Try to find exact match in mock dictionary, else fallback to simple algorithmic mock
       const langDict = MOCK_TRANSLATIONS[targetLang] || {};
       const exactMatch = langDict[textToTranslate];
       
       let finalTranslation = "";
       if (exactMatch) {
         finalTranslation = exactMatch;
       } else {
         // Fallback mock translation
         finalTranslation = `(${targetLang.toUpperCase()}) ${textToTranslate}`;
       }

       setTranslation(finalTranslation);
       setCurrentChunk(""); // Clear chunk for next batch
       setIsProcessing(false);
    }, 800);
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
      setTimer(10);
      setCurrentChunk("");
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
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-4 mr-4">
             {isRecording && (
               <div className="flex items-center gap-2 text-xs font-bold bg-slate-100 px-3 py-1.5 rounded-full text-slate-600">
                 <Clock className="w-3 h-3 animate-pulse text-orange-500" />
                 <span>Processing in: {timer}s</span>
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
                     <span className="text-xs font-bold text-primary">Translating Batch...</span>
                  </div>
               </div>
            )}
          </div>

          {/* Target */}
          <div className="bg-primary/5 rounded-3xl p-6 shadow-sm border border-primary/10 relative flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-primary mb-4 flex justify-between items-center">
              Translated (Every 10s)
              <Volume2 className="w-4 h-4 cursor-pointer hover:scale-110 transition-transform" />
            </span>
            <div className="flex-1 flex items-center justify-center text-center">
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
                       animate={{ width: isRecording ? `${Math.random() * 30 + 70}%` : '0%' }}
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
