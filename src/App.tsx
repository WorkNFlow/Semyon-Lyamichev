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
const CoursePayment = lazy(() => import('./pages/CoursePayment/CoursePayment'));
const CourseLandingOld = lazy(() => import('./pages/CoursePayment/CourseLanding'));
const SuccessPayment = lazy(() => import('./pages/CoursePayment/Success'));
const FailPayment = lazy(() => import('./pages/CoursePayment/Fail'));
const TelegramSuccess = lazy(() => import('./pages/TelegramPayment/Success'));
const TelegramFail = lazy(() => import('./pages/TelegramPayment/Fail'));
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
                <Route path="/course" element={<CoursePayment />} />
                <Route path="/course/old" element={<CourseLandingOld />} />
                <Route path="/course-old" element={<CourseLandingOld />} />
                <Route path="/course/success" element={<SuccessPayment />} />
                <Route path="/course/fail" element={<FailPayment />} />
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


