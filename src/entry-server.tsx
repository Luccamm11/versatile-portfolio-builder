import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './components/ThemeProvider';
import Index from './pages/Index';
import LandingPage from './pages/LandingPage';
import LawyersLandingPage from './pages/LawyersLandingPage';
import WebsiteCreationPage from './pages/WebsiteCreationPage';
import EcommercePage from './pages/EcommercePage';
import PricingPage from './pages/PricingPage';
import CrmCreationPage from './pages/CrmCreationPage';
import CrmExamplePage from './pages/CrmExamplePage';
import NichesHubPage from './pages/NichesHubPage';
import NicheDetailPage from './pages/NicheDetailPage';
import AutomationPage from './pages/AutomationPage';
import AutomationExamplesPage from './pages/AutomationExamplesPage';
import IntegratedSystemPage from './pages/IntegratedSystemPage';
import LocalDivinopolisPage from './pages/LocalDivinopolisPage';
import NotFound from './pages/NotFound';
export { SEO_ROUTES } from './seo-routes';

export function render(url: string): string {
  const queryClient = new QueryClient();

  return renderToString(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
        <TooltipProvider>
          <StaticRouter location={url}>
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
          </StaticRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
