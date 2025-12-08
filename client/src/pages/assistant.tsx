import { useState, useEffect, useRef } from "react";
import { Mic, Send, Bot, X, Maximize2, Minimize2, Hand, Globe, Volume2, Activity, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import mimixLogo from "@assets/generated_images/mimix_edu_box_logo.png";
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
  "you": signThankYou,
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

export default function Assistant() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Hi! I'm MIMIX Assistant. I'm listening to the class. Ask me anything!" }
  ]);
  const [input, setInput] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  
  // New State for Audio/Sign Features
  const [showSignLanguage, setShowSignLanguage] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [currentSign, setCurrentSign] = useState(signHello);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [useSimulation, setUseSimulation] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("Waiting for audio...");
  const { toast } = useToast();
  
  const recognitionRef = useRef<any>(null);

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
            processText(interimTranscript);
         }
       };

       recognitionRef.current.onerror = (event: any) => {
         console.warn("Speech recognition error", event.error);
         if (event.error === 'not-allowed') {
           setIsPlayingAudio(false);
           toast({
             title: "Microphone blocked",
             description: "Using Simulation Mode instead.",
             variant: "destructive"
           });
           setUseSimulation(true);
           setIsPlayingAudio(true); // Retry with sim
         }
       };
    } else {
       setUseSimulation(true);
    }
  }, []);

  const processText = (text: string) => {
    setLiveTranscript(text);
    
    // Sign matching logic
    const words = text.toLowerCase().split(' ');
    const lastWord = words[words.length - 1];
    if (lastWord) {
       const foundKey = Object.keys(SIGN_DICTIONARY).find(k => lastWord.includes(k));
       if (foundKey) {
         setCurrentSign(SIGN_DICTIONARY[foundKey]);
       }
    }
  };

  useEffect(() => {
    let simInterval: NodeJS.Timeout;

    if (isPlayingAudio) {
      if (useSimulation) {
        let i = 0;
        simInterval = setInterval(() => {
           const phrase = SIMULATION_PHRASES[i % SIMULATION_PHRASES.length];
           processText(phrase);
           i++;
        }, 3000);
      } else {
        try { recognitionRef.current?.start(); } catch(e) {}
      }
    } else {
      try { recognitionRef.current?.stop(); } catch(e) {}
    }
    
    return () => {
      clearInterval(simInterval);
      try { recognitionRef.current?.stop(); } catch(e) {}
    }
  }, [isPlayingAudio, useSimulation]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput("");

    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: "That's a great question! Based on the lecture, the professor mentioned that..." }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-end justify-end p-4 md:p-8 relative overflow-hidden">
      
      {/* Background Simulation of User Desktop */}
      <div className="absolute inset-0 pointer-events-none opacity-10 flex items-center justify-center">
         <h1 className="text-9xl font-bold rotate-[-15deg]">STUDENT LAPTOP</h1>
      </div>

      <motion.div 
        layout
        className={`
          bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col
          ${isExpanded ? 'fixed inset-4 md:inset-10 rounded-3xl z-50' : 'w-full max-w-[400px] h-[700px] rounded-3xl'}
        `}
      >
        {/* Header */}
        <div className="bg-primary p-4 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full p-1 shadow-sm">
               <img src={mimixLogo} className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <h3 className="font-bold font-display">MIMIX Assistant</h3>
              <div className="flex items-center gap-1.5 opacity-80 text-xs">
                <div className={`w-2 h-2 rounded-full ${isPlayingAudio ? 'bg-green-400 animate-pulse' : 'bg-slate-400'}`} />
                <span>{isPlayingAudio ? (useSimulation ? 'Simulating Audio' : 'Live & Listening') : 'Paused'}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-1">
            <Button size="icon" variant="ghost" className="hover:bg-white/10 text-white" onClick={() => setIsExpanded(!isExpanded)}>
               {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Live Audio/Sign Control Bar */}
        <div className="bg-slate-50 border-b p-3 flex items-center justify-between gap-2 overflow-x-auto">
           <div className="flex items-center gap-2">
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger className="h-8 w-[110px] bg-white border-slate-200 text-xs font-bold">
                  <Globe className="w-3 h-3 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                </SelectContent>
              </Select>
           </div>
           
           <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                 <Button 
                   variant={useSimulation ? "secondary" : "ghost"} 
                   size="icon"
                   onClick={() => setUseSimulation(!useSimulation)}
                   className={`h-8 w-8 ${useSimulation ? 'text-orange-500 bg-orange-100' : 'text-slate-400'}`}
                   title="Toggle Simulation Mode"
                 >
                   <Zap className="w-4 h-4" />
                 </Button>
              </div>
              <Button 
                size="sm" 
                variant={isPlayingAudio ? "default" : "outline"} 
                className={`h-8 rounded-full text-xs font-bold gap-1.5 ${isPlayingAudio ? 'bg-green-500 hover:bg-green-600 text-white border-transparent' : ''}`}
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              >
                 <Volume2 className="w-3 h-3" />
                 {isPlayingAudio ? "Audio ON" : "Audio OFF"}
              </Button>
           </div>
        </div>

        {/* Content Container */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* Sign Language Overlay */}
          <AnimatePresence>
            {showSignLanguage && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "180px", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-blue-50 border-b border-blue-100 flex items-center justify-center relative shrink-0"
              >
                 <div className="absolute top-2 left-2 flex gap-2">
                    <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Hand className="w-3 h-3" /> LIVE SIGNS
                    </span>
                    {isPlayingAudio && (
                      <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Activity className="w-3 h-3 animate-pulse" /> LISTENING
                      </span>
                    )}
                 </div>
                 
                 <div className="absolute top-2 right-2">
                    <Switch checked={showSignLanguage} onCheckedChange={setShowSignLanguage} className="scale-75" />
                 </div>

                 <motion.img 
                   key={currentSign}
                   src={currentSign}
                   initial={{ scale: 0.9, opacity: 0.8 }}
                   animate={{ scale: 1, opacity: 1 }}
                   className="h-full w-auto object-contain p-4"
                 />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chat Area */}
          <ScrollArea className="flex-1 p-4 bg-slate-50/50">
            <div className="flex flex-col gap-4">
              {messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`
                      max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm
                      ${msg.role === 'user' 
                        ? 'bg-primary text-white rounded-br-none' 
                        : 'bg-white border text-slate-700 rounded-bl-none'}
                    `}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Live Transcript Ticker */}
        <div className="h-8 bg-slate-900 text-slate-400 text-xs flex items-center px-4 overflow-hidden whitespace-nowrap border-t border-slate-800 shrink-0">
           <span className="font-mono mr-2 text-green-500">LIVE:</span> 
           <motion.div 
             animate={{ x: [0, -100] }} 
             transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
           >
             {isPlayingAudio ? liveTranscript : "...waiting for audio stream..."}
           </motion.div>
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t shrink-0">
          <form onSubmit={handleSend} className="flex gap-2 relative">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..." 
              className="pr-12 rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-primary"
            />
            <Button 
              type="button"
              size="icon" 
              className="absolute right-12 top-1 bottom-1 text-slate-400 hover:text-primary hover:bg-transparent"
            >
              <Mic className="w-5 h-5" />
            </Button>
            <Button type="submit" size="icon" className="rounded-xl bg-primary hover:bg-primary/90">
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </div>

      </motion.div>
    </div>
  );
}
