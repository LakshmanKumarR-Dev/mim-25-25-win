import { useState } from "react";
import { Mic, Send, Bot, X, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import mimixLogo from "@assets/generated_images/mimix_edu_box_logo.png";

export default function Assistant() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Hi! I'm MIMIX Assistant. I'm listening to the class. Ask me anything!" }
  ]);
  const [input, setInput] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput("");

    // Mock AI response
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
          ${isExpanded ? 'fixed inset-4 md:inset-10 rounded-3xl z-50' : 'w-full max-w-[380px] h-[600px] rounded-3xl'}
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
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Live & Listening</span>
              </div>
            </div>
          </div>
          <div className="flex gap-1">
            <Button size="icon" variant="ghost" className="hover:bg-white/10 text-white" onClick={() => setIsExpanded(!isExpanded)}>
               {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </Button>
          </div>
        </div>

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

        {/* Live Transcript Ticker */}
        <div className="h-8 bg-slate-900 text-slate-400 text-xs flex items-center px-4 overflow-hidden whitespace-nowrap border-t border-slate-800">
           <span className="font-mono mr-2 text-green-500">LIVE:</span> 
           <motion.div 
             animate={{ x: [0, -100] }} 
             transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
           >
             ...economic factors including inflation and trade deficits contributed to...
           </motion.div>
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t">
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
