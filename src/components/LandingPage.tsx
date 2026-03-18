import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Contact from './Contact';

const LandingPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300 pt-20">
            <Hero />
            <About />
            <Skills />
            <Contact />
        </div>
    );
};

export default LandingPage;
