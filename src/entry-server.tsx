/**
 * Build-time prerender entry (SSG).
 *
 * Mirrors the route table in App.tsx but with EAGER imports — React.lazy is
 * not supported by renderToString, and at build time we want the full page
 * markup anyway. If you add a route in App.tsx, add it here too.
 *
 * Why this exists: the site is a client-rendered SPA, and AI-search crawlers
 * (GPTBot, ClaudeBot, PerplexityBot) plus Bing do not execute JavaScript.
 * Prerendering writes real HTML — with Helmet meta and JSON-LD — for every
 * route so crawlers see the same page users do.
 */
import { blogPosts } from './data/blog-posts';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import type { HelmetServerState } from 'react-helmet-async';

import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import AuthorMirsadCerimovic from './pages/AuthorMirsadCerimovic';
import Services from './pages/Services';
import CondominiumManagement from './pages/services/CondominiumManagement';
import HOAManagement from './pages/services/HOAManagement';
import TownhomeManagement from './pages/services/TownhomeManagement';
import FinancialManagement from './pages/services/FinancialManagement';
import MaintenanceCoordination from './pages/services/MaintenanceCoordination';
import BoardSupport from './pages/services/BoardSupport';
import ViolationManagement from './pages/services/ViolationManagement';
import HighRiseManagement from './pages/services/HighRiseManagement';
import SmallCondoManagement from './pages/services/SmallCondoManagement';
import ResaleDisclosures from './pages/services/ResaleDisclosures';
import ServiceAreas from './pages/ServiceAreas';
import ChicagoPage from './pages/ChicagoPage';
import NorthShorePage from './pages/NorthShorePage';
import Pricing from './pages/Pricing';
import Reviews from './pages/Reviews';
import CaseStudyKenmore from './pages/CaseStudyKenmore';
import NeighborhoodPage from './pages/NeighborhoodPage';
import Blog from './pages/Blog';
import BlogTopic from './pages/BlogTopic';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import ContactThanks from './pages/ContactThanks';
import Resources from './pages/Resources';
import CondoLiving from './pages/CondoLiving';
import AiInfo from './pages/AiInfo';
import CompareProposals from './pages/CompareProposals';
import BoardToolkit from './pages/BoardToolkit';
import ChooseManagementCompany from './pages/ChooseManagementCompany';
import SwitchManagementCompanyIllinois from './pages/SwitchManagementCompanyIllinois';
import FactSheet from './pages/FactSheet';
import SiteMap from './pages/SiteMap';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import NotFound from './pages/NotFound';
import KnowledgeAdmin from './pages/KnowledgeAdmin';

function CatchAllRoute() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/property-management-')) {
    return <NeighborhoodPage />;
  }
  return <NotFound />;
}

export function render(url: string): { appHtml: string; helmet: HelmetServerState } {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const appHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <Routes>
          <Route path="/knowledge" element={<KnowledgeAdmin />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/about/mirsad-cerimovic" element={<AuthorMirsadCerimovic />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/condominium-management" element={<CondominiumManagement />} />
            <Route path="/services/hoa-management" element={<HOAManagement />} />
            <Route path="/services/townhome-management" element={<TownhomeManagement />} />
            <Route path="/services/financial-management" element={<FinancialManagement />} />
            <Route path="/services/maintenance-coordination" element={<MaintenanceCoordination />} />
            <Route path="/services/board-support" element={<BoardSupport />} />
            <Route path="/services/violation-management" element={<ViolationManagement />} />
            <Route path="/services/high-rise-condominium-management" element={<HighRiseManagement />} />
            <Route path="/services/small-condo-association-management" element={<SmallCondoManagement />} />
            <Route path="/services/resale-disclosures" element={<ResaleDisclosures />} />
            <Route path="/service-areas" element={<ServiceAreas />} />
            <Route path="/property-management-chicago" element={<ChicagoPage />} />
            <Route path="/property-management-north-shore" element={<NorthShorePage />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/case-studies/6150-n-kenmore-roof" element={<CaseStudyKenmore />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/topic/:topic" element={<BlogTopic />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact/thanks" element={<ContactThanks />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/condo-living" element={<CondoLiving />} />
            <Route path="/ai-info" element={<AiInfo />} />
            <Route path="/tools/compare-management-proposals" element={<CompareProposals />} />
            <Route path="/board-toolkit" element={<BoardToolkit />} />
            <Route path="/how-to-choose-condo-management-company-chicago" element={<ChooseManagementCompany />} />
            <Route path="/how-to-switch-condo-management-companies-illinois" element={<SwitchManagementCompanyIllinois />} />
            <Route path="/fact-sheet" element={<FactSheet />} />
            <Route path="/site-map" element={<SiteMap />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="*" element={<CatchAllRoute />} />
          </Route>
        </Routes>
      </StaticRouter>
    </HelmetProvider>
  );

  return { appHtml, helmet: helmetContext.helmet as HelmetServerState };
}

// Used by scripts/prerender.mjs to rewrite the Business facts section of /llms.txt.
export { llmsBusinessFacts, llmsFullText } from './data/business';

/** Published guides, newest first. prerender.mjs lists them in /llms.txt and /llms-full.txt, so a guide is added the day it goes live. */
export function llmsPublishedGuides(limit = 30): Array<{ slug: string; title: string; date: string; summary: string }> {
  return [...blogPosts]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, limit)
    .map((post) => ({ slug: post.slug, title: post.title, date: post.date, summary: post.metaDescription }));
}
