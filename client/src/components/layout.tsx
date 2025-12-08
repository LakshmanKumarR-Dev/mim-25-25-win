import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { ArrowLeft, Wifi } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
}

export function Layout({ children, title, showBack = true }: LayoutProps) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-hidden flex flex-col">
      {/* Top Bar for Pi Status */}
      <div className="h-8 bg-muted border-b flex items-center justify-between px-4 text-xs font-medium text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>MIMIX SYSTEM ONLINE</span>
        </div>
        <div className="flex items-center gap-4">
          <span>IP: 192.168.1.105</span>
          <div className="flex items-center gap-1">
            <Wifi className="w-3 h-3" />
            <span>Connected</span>
          </div>
          <span>12:45 PM</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="h-16 border-b bg-card flex items-center px-6 justify-between shadow-sm z-10">
        <div className="flex items-center gap-4">
          {showBack && location !== "/" && (
            <Link href="/">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors cursor-pointer">
                <ArrowLeft className="w-5 h-5" />
              </div>
            </Link>
          )}
          <h1 className="text-xl font-display font-bold text-primary">
            {title || "MIMIX EDU"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
             M
           </div>
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 overflow-auto p-6 relative">
        <div className="max-w-5xl mx-auto h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
