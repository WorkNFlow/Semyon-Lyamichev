import { BrowserRouter, Routes, Route } from 'react-router';
import LandingPage from './components/LandingPage';
import Header from './components/Header';
import Footer from './components/Footer';
import WebsiteCreation from './pages/WebsiteCreation';
import AIPrompts from './pages/AIPrompts';
import CoursePayment, { SuccessPayment, FailPayment } from './pages/CoursePayment';
import { TelegramSuccess, TelegramFail } from './pages/TelegramPayment';
import LegalPage from './routes/legal';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/website-creation" element={<WebsiteCreation />} />
            <Route path="/ai-prompts" element={<AIPrompts />} />
            <Route path="/course" element={<CoursePayment />} />
            <Route path="/course/success" element={<SuccessPayment />} />
            <Route path="/course/fail" element={<FailPayment />} />
            <Route path="/telegram/success" element={<TelegramSuccess />} />
            <Route path="/telegram/fail" element={<TelegramFail />} />
            <Route path="/legal/:slug" element={<LegalPage />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

