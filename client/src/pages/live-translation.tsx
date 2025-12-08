import { Layout } from "@/components/layout";
import { useState, useEffect } from "react";
import { Mic, Pause, Volume2, Globe, Hand } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

// Import mock signs
import signHello from "@assets/generated_images/sign_language_gesture_hello.png";
import signStudent from "@assets/generated_images/sign_language_gesture_student.png";
import signBook from "@assets/generated_images/sign_language_gesture_book.png";

const MOCK_SIGNS = [signHello, signStudent, signBook];

export default function LiveTranslation() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("Waiting for speech...");
  const [translation, setTranslation] = useState("...");
  const [currentSign, setCurrentSign] = useState(signHello);

  // Mock simulation of translation & signs
  useEffect(() => {
    let interval: NodeJS.Timeout;
    let signInterval: NodeJS.Timeout;

    if (isRecording) {
      const phrases = [
        { orig: "Hello class, today we are learning about history.", trans: "Bonjour la classe, aujourd'hui nous apprenons l'histoire." },
        { orig: "The Roman Empire was very large.", trans: "L'Empire romain était très vaste." },
        { orig: "Please open your books to page 50.", trans: "Veuillez ouvrir vos livres à la page 50." }
      ];
      let i = 0;
      
      // Update text
      interval = setInterval(() => {
        setTranscript(phrases[i % phrases.length].orig);
        setTranslation(phrases[i % phrases.length].trans);
        i++;
      }, 3000);

      // Update signs faster to simulate word-by-word signing
      signInterval = setInterval(() => {
        const randomSign = MOCK_SIGNS[Math.floor(Math.random() * MOCK_SIGNS.length)];
        setCurrentSign(randomSign);
      }, 800);
    }
    return () => {
      clearInterval(interval);
      clearInterval(signInterval);
    };
  }, [isRecording]);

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
              <Select defaultValue="fr">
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
          
          <Button 
            size="lg"
            onClick={() => setIsRecording(!isRecording)}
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
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Transcript</span>
            <div className="flex-1 flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={transcript}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-2xl font-medium text-slate-800 leading-snug"
                >
                  {transcript}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Target */}
          <div className="bg-primary/5 rounded-3xl p-6 shadow-sm border border-primary/10 relative flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-primary mb-4 flex justify-between items-center">
              Translated
              <Volume2 className="w-4 h-4 cursor-pointer hover:scale-110 transition-transform" />
            </span>
            <div className="flex-1 flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={translation}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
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
                     <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                       LIVE
                     </div>
                   )}
                </div>
                <p className="text-blue-800/60 text-sm mt-4 font-medium">Generating signs from live audio...</p>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
