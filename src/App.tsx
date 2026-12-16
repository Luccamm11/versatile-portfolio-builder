import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
import LandingPage from "./pages/LandingPage";
import WebsiteCreationPage from "./pages/WebsiteCreationPage";
import EcommercePage from "./pages/EcommercePage";
import AutomationPage from "./pages/AutomationPage";
import AutomationExamplesPage from "./pages/AutomationExamplesPage";
import LocalDivinopolisPage from "./pages/LocalDivinopolisPage";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./components/ThemeProvider";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/landing-page" element={<LandingPage />} />
            <Route path="/criacao-de-sites" element={<WebsiteCreationPage />} />
            <Route path="/loja-virtual" element={<EcommercePage />} />
            <Route path="/automacao" element={<AutomationPage />} />
            <Route path="/automacao/exemplos" element={<AutomationExamplesPage />} />
            <Route path="/criacao-de-sites-divinopolis" element={<LocalDivinopolisPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Analytics />
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
