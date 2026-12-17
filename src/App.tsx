import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteProvider } from '@/context/SiteContext';
import { PublicLayout } from '@/components/layout/PublicLayout';

// Eager homepage for instant first paint
import { HomePage } from '@/pages/public/HomePage';

// Code-split secondary portfolio pages
const AboutPage = lazy(() => import('@/pages/public/AboutPage').then((m) => ({ default: m.AboutPage })));
const EventsPage = lazy(() => import('@/pages/public/EventsPage').then((m) => ({ default: m.EventsPage })));
const EventDetailPage = lazy(() => import('@/pages/public/EventDetailPage').then((m) => ({ default: m.EventDetailPage })));
const SchedulePage = lazy(() => import('@/pages/public/SchedulePage').then((m) => ({ default: m.SchedulePage })));
const RulesPage = lazy(() => import('@/pages/public/RulesPage').then((m) => ({ default: m.RulesPage })));
const ResultsPage = lazy(() => import('@/pages/public/ResultsPage').then((m) => ({ default: m.ResultsPage })));
const ContactPage = lazy(() => import('@/pages/public/ContactPage').then((m) => ({ default: m.ContactPage })));
const PrivacyPage = lazy(() => import('@/pages/public/LegalPages').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('@/pages/public/LegalPages').then((m) => ({ default: m.TermsPage })));

function RouteFallback() {
  return (
    <div className="min-h-[60dvh] flex items-center justify-center bg-obsidian text-gold font-heading text-xs tracking-[0.24em] uppercase">
      Loading…
    </div>
  );
}

export function App() {
  return (
    <SiteProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:slug" element={<EventDetailPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/rules" element={<RulesPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </SiteProvider>
  );
}

export default App;
