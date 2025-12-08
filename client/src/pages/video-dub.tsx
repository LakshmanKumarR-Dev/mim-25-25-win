import { Layout } from "@/components/layout";
import { useState } from "react";
import { Upload, FileVideo, Check, Play, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function VideoDub() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleUpload = () => {
    if (!file) return;
    setProcessing(true);
    // Simulate processing
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setProcessing(false);
        setCompleted(true);
      }
    }, 200);
  };

  return (
    <Layout title="Upload & Dub">
      <div className="max-w-3xl mx-auto h-full flex flex-col gap-8">
        
        {!completed ? (
          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center hover:border-teal-500/50 hover:bg-teal-50/50 transition-colors cursor-pointer group">
              <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform text-teal-600">
                <Upload className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Upload Video Lecture</h3>
              <p className="text-muted-foreground mb-8">Drag and drop MP4 files here to auto-translate and dub.</p>
              
              <Button size="lg" className="rounded-full bg-teal-600 hover:bg-teal-700 font-bold px-8 h-12">
                Select File
              </Button>
            </div>

            {processing && (
              <div className="mt-8 bg-white p-6 rounded-2xl border shadow-sm">
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Processing Video...</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2 bg-slate-100" indicatorClassName="bg-teal-500" />
                <p className="text-xs text-muted-foreground mt-2">Extracting audio • Translating • Generating Dub</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="bg-black rounded-3xl overflow-hidden aspect-video relative group shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
                  <Button size="icon" className="w-20 h-20 rounded-full bg-white/20 backdrop-blur hover:bg-white/30 hover:scale-105 transition-all text-white border-2 border-white/50">
                    <Play className="w-10 h-10 fill-current ml-1" />
                  </Button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-white font-bold text-xl">Lecture_Biology_Ch1_Dubbed.mp4</h3>
                  <div className="flex gap-4 mt-2">
                    <span className="text-xs font-bold bg-teal-500 text-white px-2 py-1 rounded">HINDI DUB</span>
                    <span className="text-xs text-white/80">12:45 duration</span>
                  </div>
                </div>
             </div>

             <div className="mt-8 flex gap-4 justify-center">
                <Button variant="outline" size="lg" className="rounded-full" onClick={() => { setCompleted(false); setProgress(0); }}>
                   Upload Another
                </Button>
                <Button size="lg" className="rounded-full bg-teal-600 hover:bg-teal-700 gap-2">
                   Download MP4
                </Button>
             </div>
          </div>
        )}

      </div>
    </Layout>
  );
}
