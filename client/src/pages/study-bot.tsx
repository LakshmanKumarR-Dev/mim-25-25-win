import { Layout } from "@/components/layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Copy, Share2, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function StudyBot() {
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState<any>(null);

  const generateNotes = () => {
    setLoading(true);
    setTimeout(() => {
      setNotes({
        summary: "The lecture covered the fall of the Roman Empire, focusing on economic instability, military overspending, and political corruption.",
        points: [
          "Economic crisis led to inflation",
          "Reliance on mercenary armies",
          "Government corruption weakened public trust",
          "Invasions by Barbarian tribes"
        ],
        quiz: [
          "What was a primary economic cause?",
          "Who invaded the empire?"
        ]
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <Layout title="Study Bot & Notes">
      <div className="h-full grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Input Side */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border flex flex-col gap-4">
          <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100 text-sm text-slate-500 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 bg-slate-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Live Transcript Source
            </div>
            <div className="mt-8 space-y-2">
              <p>...the economic instability was a major factor.</p>
              <p>Inflation was rampant throughout the empire.</p>
              <p>The military was overstretched...</p>
              <div className="h-8 w-full bg-gradient-to-t from-slate-50 to-transparent absolute bottom-0" />
            </div>
          </div>
          
          <Button 
            size="lg" 
            onClick={generateNotes}
            disabled={loading}
            className="w-full h-14 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold text-lg gap-2"
          >
            {loading ? <Sparkles className="animate-spin" /> : <Sparkles />}
            Generate Study Notes
          </Button>
        </div>

        {/* Output Side */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border overflow-y-auto">
          {!notes && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
               <BookOpen className="w-16 h-16 mb-4" />
               <p>Notes will appear here</p>
            </div>
          )}

          {loading && (
             <div className="space-y-4 animate-pulse">
               <div className="h-8 bg-slate-100 rounded w-1/3" />
               <div className="h-24 bg-slate-100 rounded w-full" />
               <div className="h-4 bg-slate-100 rounded w-2/3" />
               <div className="h-4 bg-slate-100 rounded w-3/4" />
             </div>
          )}

          {notes && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <section>
                <h3 className="font-display font-bold text-2xl text-slate-800 mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-sm">AI</span>
                  Summary
                </h3>
                <p className="text-lg leading-relaxed text-slate-600 bg-orange-50/50 p-6 rounded-2xl border border-orange-100">
                  {notes.summary}
                </p>
              </section>

              <section>
                <h3 className="font-display font-bold text-xl text-slate-800 mb-4">Key Takeaways</h3>
                <ul className="grid gap-3">
                  {notes.points.map((p: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <span className="text-slate-700 font-medium">{p}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="flex gap-2 pt-4 border-t">
                 <Button variant="outline" className="gap-2"><Copy className="w-4 h-4" /> Copy Text</Button>
                 <Button variant="outline" className="gap-2"><Share2 className="w-4 h-4" /> Share to Class</Button>
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </Layout>
  );
}
