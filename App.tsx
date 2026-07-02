import { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Home from "@/pages/Home";
import Tools from "@/pages/Tools";
import ToolPage from "@/pages/ToolPage";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Terms from "@/pages/Terms";
import Disclaimer from "@/pages/Disclaimer";
import Cookies from "@/pages/Cookies";
import FAQ from "@/pages/FAQ";
import Sitemap from "@/pages/Sitemap";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 60_000 } },
});

function PageLayout({ children, darkMode, toggleDarkMode }: { children: React.ReactNode; darkMode: boolean; toggleDarkMode: () => void }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function Router({ darkMode, toggleDarkMode }: { darkMode: boolean; toggleDarkMode: () => void }) {
  return (
    <Switch>
      <Route path="/" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Home /></PageLayout>} />
      <Route path="/tools" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Tools /></PageLayout>} />
      <Route path="/tools/:slug" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><ToolPage /></PageLayout>} />
      <Route path="/about" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><About /></PageLayout>} />
      <Route path="/contact" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Contact /></PageLayout>} />
      <Route path="/privacy-policy" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><PrivacyPolicy /></PageLayout>} />
      <Route path="/terms" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Terms /></PageLayout>} />
      <Route path="/disclaimer" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Disclaimer /></PageLayout>} />
      <Route path="/cookies" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Cookies /></PageLayout>} />
      <Route path="/faq" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><FAQ /></PageLayout>} />
      <Route path="/sitemap" component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Sitemap /></PageLayout>} />
      <Route component={() => <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><NotFound /></PageLayout>} />
    </Switch>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("image-optimizer-theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("image-optimizer-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((d) => !d);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
