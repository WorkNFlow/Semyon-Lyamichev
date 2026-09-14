import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Lazy load components
const LandingPage = lazy(() => import('./components/LandingPage'));
const WebsiteCreation = lazy(() => import('./pages/WebsiteCreation'));
const AIPrompts = lazy(() => import('./pages/AIPrompts'));
const CoursePayment = lazy(() => import('./pages/CoursePayment'));
const SuccessPayment = lazy(() => import('./pages/CoursePayment').then(m => ({ default: m.SuccessPayment })));
const FailPayment = lazy(() => import('./pages/CoursePayment').then(m => ({ default: m.FailPayment })));
const TelegramSuccess = lazy(() => import('./pages/TelegramPayment').then(m => ({ default: m.TelegramSuccess })));
const TelegramFail = lazy(() => import('./pages/TelegramPayment').then(m => ({ default: m.TelegramFail })));
const LegalPage = lazy(() => import('./routes/legal'));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Header />
          <main>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/website-creation" element={<WebsiteCreation />} />
                <Route path="/ai-prompts" element={<AIPrompts />} />
                <Route path="/web-ai" element={<CoursePayment />} />
                <Route path="/web-ai/success" element={<SuccessPayment />} />
                <Route path="/web-ai/fail" element={<FailPayment />} />
                <Route path="/telegram/success" element={<TelegramSuccess />} />
                <Route path="/telegram/fail" element={<TelegramFail />} />
                <Route path="/legal/:slug" element={<LegalPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;


