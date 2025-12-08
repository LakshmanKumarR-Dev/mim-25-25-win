import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import LiveTranslation from "@/pages/live-translation";
import VideoDub from "@/pages/video-dub";
import SignLanguage from "@/pages/sign-language";
import StudyBot from "@/pages/study-bot";
import Assistant from "@/pages/assistant";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/live" component={LiveTranslation} />
      <Route path="/dub" component={VideoDub} />
      <Route path="/sign" component={SignLanguage} />
      <Route path="/study" component={StudyBot} />
      <Route path="/assistant" component={Assistant} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
