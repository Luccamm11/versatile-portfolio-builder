import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "./components/ThemeProvider";

const Index = lazy(() => import("./pages/Index"));
const LandingPage = lazy(() => import("./pages/LandingPage"));
const LawyersLandingPage = lazy(() => import("./pages/LawyersLandingPage"));
const WebsiteCreationPage = lazy(() => import("./pages/WebsiteCreationPage"));
const EcommercePage = lazy(() => import("./pages/EcommercePage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const CrmCreationPage = lazy(() => import("./pages/CrmCreationPage"));
const CrmExamplePage = lazy(() => import("./pages/CrmExamplePage"));
const NichesHubPage = lazy(() => import("./pages/NichesHubPage"));
const NicheDetailPage = lazy(() => import("./pages/NicheDetailPage"));
const AutomationPage = lazy(() => import("./pages/AutomationPage"));
const AutomationExamplesPage = lazy(() => import("./pages/AutomationExamplesPage"));
const IntegratedSystemPage = lazy(() => import("./pages/IntegratedSystemPage"));
const LocalDivinopolisPage = lazy(() => import("./pages/LocalDivinopolisPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950" />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/landing-page" element={<LandingPage />} />
              <Route path="/landing-page-para-advogados" element={<LawyersLandingPage />} />
              <Route path="/criacao-de-sites" element={<WebsiteCreationPage />} />
              <Route path="/loja-virtual" element={<EcommercePage />} />
              <Route path="/quanto-custa-criar-um-site" element={<PricingPage />} />
              <Route path="/criacao-de-crm" element={<CrmCreationPage />} />
              <Route path="/criacao-de-crm/exemplo" element={<CrmExamplePage />} />
              <Route path="/seu-nicho-seu-site" element={<NichesHubPage />} />
              <Route path="/seu-nicho-seu-site/restaurantes" element={<NicheDetailPage slug="restaurantes" />} />
              <Route path="/seu-nicho-seu-site/barbearias" element={<NicheDetailPage slug="barbearias" />} />
              <Route path="/seu-nicho-seu-site/clinicas" element={<NicheDetailPage slug="clinicas" />} />
              <Route path="/seu-nicho-seu-site/advogados" element={<NicheDetailPage slug="advogados" />} />
              <Route path="/seu-nicho-seu-site/lojas" element={<NicheDetailPage slug="lojas" />} />
              <Route path="/automacao" element={<AutomationPage />} />
              <Route path="/automacao/exemplos" element={<AutomationExamplesPage />} />
              <Route path="/site-crm-automacao-integrado" element={<IntegratedSystemPage />} />
              <Route path="/criacao-de-sites-divinopolis" element={<LocalDivinopolisPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        <Analytics />
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
