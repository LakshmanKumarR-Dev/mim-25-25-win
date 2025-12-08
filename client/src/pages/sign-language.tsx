import { Layout } from "@/components/layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Volume2 } from "lucide-react";
import { motion } from "framer-motion";

// Import generated placeholders
import signHello from "@assets/generated_images/sign_language_gesture_hello.png";
import signStudent from "@assets/generated_images/sign_language_gesture_student.png";
import signBook from "@assets/generated_images/sign_language_gesture_book.png";

const MOCK_SIGNS: Record<string, string> = {
  "hello": signHello,
  "student": signStudent,
  "book": signBook
};

export default function SignLanguage() {
  const [text, setText] = useState("");
  const [sequence, setSequence] = useState<{word: string, img: string}[]>([]);

  const handleTranslate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const words = text.toLowerCase().split(" ");
    const newSeq = words.map(w => ({
      word: w,
      img: MOCK_SIGNS[w] || signHello // Fallback to hello for unknown words in prototype
    }));
    setSequence(newSeq);
  };

  return (
    <Layout title="Sign Language Interpreter">
      <div className="h-full flex flex-col gap-6">
        
        <form onSubmit={handleTranslate} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type text to convert to Sign Language (e.g. 'Hello student book')" 
            className="pl-12 h-14 text-lg rounded-2xl border-slate-200 shadow-sm focus-visible:ring-blue-500"
          />
          <Button type="submit" className="absolute right-2 top-2 bottom-2 rounded-xl bg-blue-500 hover:bg-blue-600 font-bold">
            Translate
          </Button>
        </form>

        <div className="flex-1 bg-white rounded-3xl border shadow-sm p-8 overflow-y-auto">
          {sequence.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
              <div className="w-32 h-32 bg-slate-100 rounded-full mb-4 animate-pulse" />
              <p>Enter text to see signs</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sequence.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex flex-col items-center p-6 rounded-2xl bg-blue-50 border border-blue-100"
                >
                  <div className="aspect-square w-full bg-white rounded-xl mb-4 p-4 shadow-sm flex items-center justify-center">
                    <img src={item.img} alt={item.word} className="w-full h-full object-contain" />
                  </div>
                  <span className="font-display font-bold text-xl text-blue-900 capitalize">{item.word}</span>
                </motion.div>
              ))}
            </div>
          )}
        </div>

      </div>
    </Layout>
  );
}
