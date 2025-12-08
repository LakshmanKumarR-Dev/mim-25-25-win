import { Layout } from "@/components/layout";
import { Mic, Video, Hand, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import mimixLogo from "@assets/generated_images/mimix_edu_box_logo.png";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

interface ModeCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  href: string;
}

function ModeCard({ title, description, icon, color, href }: ModeCardProps) {
  return (
    <Link href={href}>
      <motion.div 
        variants={item}
        className={`
          relative overflow-hidden rounded-3xl p-6 h-64 flex flex-col justify-between
          cursor-pointer group hover:shadow-xl transition-all duration-300 border-2 border-transparent
          hover:scale-[1.02] active:scale-[0.98] bg-white
        `}
      >
        <div className={`absolute top-0 right-0 p-32 rounded-full opacity-10 translate-x-1/3 -translate-y-1/3 ${color}`} />
        
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg mb-4 ${color}`}>
          {icon}
        </div>

        <div>
          <h3 className="text-2xl font-display font-bold mb-2 text-slate-800">{title}</h3>
          <p className="text-muted-foreground font-body leading-relaxed">{description}</p>
        </div>

        <div className="flex items-center text-sm font-bold mt-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 text-primary">
          OPEN MODE <ArrowRight className="w-4 h-4 ml-2" />
        </div>
      </motion.div>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout title="MIMIX HOME" showBack={false}>
      <div className="flex flex-col h-full justify-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <img src={mimixLogo} alt="MIMIX Logo" className="w-24 h-24 mx-auto mb-4 rounded-full shadow-lg" />
          <h2 className="text-4xl font-display font-bold text-slate-900">Welcome to Class</h2>
          <p className="text-lg text-muted-foreground mt-2">Select a learning mode to begin</p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <ModeCard 
            title="Live Translation" 
            description="Real-time speech-to-speech translation for lectures."
            icon={<Mic className="w-8 h-8" />}
            color="bg-purple-500"
            href="/live"
          />
          <ModeCard 
            title="Upload & Dub" 
            description="Translate and dub educational videos automatically."
            icon={<Video className="w-8 h-8" />}
            color="bg-teal-500"
            href="/dub"
          />
          <ModeCard 
            title="Sign Language" 
            description="Visual sign language interpretation helper."
            icon={<Hand className="w-8 h-8" />}
            color="bg-blue-500"
            href="/sign"
          />
          <ModeCard 
            title="Study Bot" 
            description="AI-generated notes and summaries from class."
            icon={<BookOpen className="w-8 h-8" />}
            color="bg-orange-500"
            href="/study"
          />
        </motion.div>
      </div>
    </Layout>
  );
}
