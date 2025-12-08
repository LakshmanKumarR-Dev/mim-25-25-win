import { Layout } from "@/components/layout";
import { useState, useEffect } from "react";
import { Mic, Pause, Volume2, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function LiveTranslation() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("Waiting for speech...");
  const [translation, setTranslation] = useState("...");

  // Mock simulation of translation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      const phrases = [
        { orig: "Hello class, today we are learning about history.", trans: "Bonjour la classe, aujourd'hui nous apprenons l'histoire." },
        { orig: "The Roman Empire was very large.", trans: "L'Empire romain était très vaste." },
        { orig: "Please open your books to page 50.", trans: "Veuillez ouvrir vos livres à la page 50." }
      ];
      let i = 0;
      interval = setInterval(() => {
        setTranscript(phrases[i % phrases.length].orig);
        setTranslation(phrases[i % phrases.length].trans);
        i++;
      }, 3000);
    }
    return () => clearInterval(interval);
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
        <div className="flex-1 grid grid-rows-2 md:grid-rows-1 md:grid-cols-2 gap-6">
          {/* Source */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border relative flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Transcript</span>
            <div className="flex-1 flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={transcript}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-3xl font-medium text-slate-800 leading-snug"
                >
                  {transcript}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Target */}
          <div className="bg-primary/5 rounded-3xl p-8 shadow-sm border border-primary/10 relative flex flex-col">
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
                  className="text-3xl font-medium text-primary leading-snug"
                >
                  {translation}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
