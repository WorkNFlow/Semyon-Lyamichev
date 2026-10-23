import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Eagerly prefetch course page if the user landed directly on /web-ai
if (typeof window !== 'undefined' && window.location.pathname.startsWith('/web-ai')) {
  import('./pages/CoursePayment/CoursePayment');
}

// Lazy load components with direct paths to eliminate re-export bundle bloat
const LandingPage = lazy(() => import('./components/LandingPage'));
const WebsiteCreation = lazy(() => import('./pages/WebsiteCreation'));
const AIPrompts = lazy(() => import('./pages/AIPrompts'));
const CoursePayment = lazy(() => import('./pages/CoursePayment/CoursePayment'));
const SuccessPayment = lazy(() => import('./pages/CoursePayment/Success'));
const FailPayment = lazy(() => import('./pages/CoursePayment/Fail'));
const TelegramSuccess = lazy(() => import('./pages/TelegramPayment').then(m => ({ default: m.TelegramSuccess })));
const TelegramFail = lazy(() => import('./pages/TelegramPayment').then(m => ({ default: m.TelegramFail })));
const LegalPage = lazy(() => import('./routes/legal'));

// General loading fallback
const PageLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
  </div>
);

// High-fidelity instant skeleton for /web-ai to eliminate perceived freeze
const CourseHeroSkeleton = () => (
  <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
    {/* Subtle ambient glow placeholder */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1100px] h-[60vh] rounded-full bg-accent/10 blur-[130px] pointer-events-none" />

    <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-20">
      {/* Meta tags pill */}
      <div className="flex items-center gap-3 mb-8">
        <div className="h-7 w-48 rounded-full bg-muted/60 animate-pulse" />
        <div className="h-7 w-32 rounded-full bg-muted/40 animate-pulse hidden sm:block" />
      </div>

      {/* Hero headline skeleton lines */}
      <div className="space-y-4 max-w-4xl">
        <div className="h-14 sm:h-20 w-11/12 rounded-2xl bg-muted/70 animate-pulse" />
        <div className="h-14 sm:h-20 w-3/4 rounded-2xl bg-muted/50 animate-pulse" />
        <div className="h-14 sm:h-20 w-2/3 rounded-2xl bg-accent/20 animate-pulse" />
      </div>

      {/* Hero lede & CTA bar */}
      <div className="mt-12 pt-8 border-t border-border/40 flex flex-col sm:flex-row justify-between gap-6 max-w-4xl">
        <div className="space-y-2.5 max-w-lg w-full">
          <div className="h-4 w-full rounded bg-muted/50 animate-pulse" />
          <div className="h-4 w-4/5 rounded bg-muted/40 animate-pulse" />
        </div>
        <div className="flex gap-3 shrink-0">
          <div className="h-12 w-44 rounded-full bg-accent/40 animate-pulse" />
          <div className="h-12 w-32 rounded-full bg-muted/40 animate-pulse hidden sm:block" />
        </div>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Header />
          <main>
            <Routes>
              <Route
                path="/"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <LandingPage />
                  </Suspense>
                }
              />
              <Route
                path="/website-creation"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <WebsiteCreation />
                  </Suspense>
                }
              />
              <Route
                path="/ai-prompts"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <AIPrompts />
                  </Suspense>
                }
              />
              <Route
                path="/web-ai"
                element={
                  <Suspense fallback={<CourseHeroSkeleton />}>
                    <CoursePayment />
                  </Suspense>
                }
              />
              <Route
                path="/web-ai/success"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <SuccessPayment />
                  </Suspense>
                }
              />
              <Route
                path="/web-ai/fail"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <FailPayment />
                  </Suspense>
                }
              />
              <Route
                path="/telegram/success"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <TelegramSuccess />
                  </Suspense>
                }
              />
              <Route
                path="/telegram/fail"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <TelegramFail />
                  </Suspense>
                }
              />
              <Route
                path="/legal/:slug"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <LegalPage />
                  </Suspense>
                }
              />
            </Routes>
          </main>
          <Footer />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
