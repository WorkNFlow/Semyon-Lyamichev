import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import {
    AlertCircle,
    HelpCircle
} from 'lucide-react';
import Contact from '../../components/Contact';
import { FAQAccordion } from '../../components/ui/FAQAccordion';
import { Card } from '../../components/ui/card';
import DotGrid from '../../components/ui/dot-grid';
import { Typewriter } from '../../components/ui/typewriter';
import { ButtonColorful } from '../../components/ui/button-colorful';
import { Features } from '../../components/ui/features-8';
import { WordHeroPage } from '../../components/ui/scroll-hero-section';
import { CourseModulesSection } from '../../components/ui/course-modules-section';
import { CinematicFooter } from '../../components/ui/motion-footer';

/**
 * Shared inline styles applied to every snap section / snap wrapper.
 *
 * scroll-snap-align: start  → snap the top edge of this section to the top
 *                             of the viewport.
 * scroll-snap-stop: always  → even a fast/momentum scroll must land here;
 *                             the user cannot skip a section.
 * scroll-margin-top: 5rem   → offsets the 80px fixed header so the section
 *                             heading is never hidden behind it after snapping.
 */
const snapSection: React.CSSProperties = {
    scrollSnapAlign: 'start',
    scrollSnapStop: 'always',
    scrollMarginTop: '5rem',
};

const CourseLanding: React.FC = () => {
    const { t, language } = useLanguage();
    const { theme } = useTheme();
    const courseT = t.landing;

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    /**
     * Enable full-page scroll snap on the <html> element only while the
     * course page is mounted.  Cleans up automatically on route change.
     *
     * We use `y mandatory` so the viewport must always rest at a snap point.
     * For sections taller than the viewport (WordHeroPage, CourseModulesSection)
     * modern browsers allow free scrolling *within* the overflowing element and
     * only enforce the mandatory stop at section boundaries.
     */
    useEffect(() => {
        const html = document.documentElement;
        const prev = html.style.scrollSnapType;
        html.style.scrollSnapType = 'y mandatory';
        return () => {
            html.style.scrollSnapType = prev;
        };
    }, []);

    const whopOauthUrl = `/api/auth/whop-login`;
    const ctaUrl = language === 'ru' ? 'https://t.me/semyon_webdev_bot?start=web-ai-course' : whopOauthUrl;

    const dotBaseColor = theme === 'dark' ? '#27272a' : '#e4e4e7';
    const dotActiveColor = theme === 'dark' ? '#00aaaa' : '#009090';

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300 overflow-x-clip">

            {/* ── HERO ── */}
            <section
                style={snapSection}
                className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-4 overflow-hidden"
            >
                {/* Background DotGrid */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
                    <DotGrid
                        dotSize={6}
                        gap={24}
                        baseColor={dotBaseColor}
                        activeColor={dotActiveColor}
                        proximity={100}
                        shockRadius={100}
                        shockStrength={50}
                        returnDuration={1}
                    />
                </div>

                <div className="relative z-10 max-w-5xl lg:max-w-6xl mx-auto text-center space-y-6 md:space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-base sm:text-lg md:text-xl font-semibold tracking-wide uppercase text-muted-foreground mb-4"
                    >
                        <span>{courseT.heroTypewriterPrefix}</span>
                        <Typewriter
                            text={courseT.heroTypewriterList}
                            speed={70}
                            className="text-accent font-bold"
                            waitTime={1500}
                            deleteSpeed={40}
                            cursorChar={"|"}
                        />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-[2rem] sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] break-words animate-fade-in"
                    >
                        {(() => {
                            const words = courseT.heroTitle.split(' ');
                            const elements: React.ReactNode[] = [];
                            for (let i = 0; i < words.length; i++) {
                                const word = words[i];
                                const nextWord = words[i + 1];

                                if (word === "Web" && nextWord === "AI") {
                                    elements.push(
                                        <span key={i} className="inline-block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">
                                            Web AI
                                        </span>
                                    );
                                    i++; // skip the next word "AI"
                                } else if (word === "ИИ" || word === "AI" || word === "Web") {
                                    elements.push(
                                        <span key={i} className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">
                                            {word}
                                        </span>
                                    );
                                } else {
                                    elements.push(<span key={i} className="inline-block">{word}</span>);
                                }

                                if (i < words.length - 1) {
                                    elements.push(<React.Fragment key={`space-${i}`}> </React.Fragment>);
                                }
                            }
                            return elements;
                        })()}
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                    >
                        <a href={ctaUrl} className="w-full sm:w-auto block">
                            <ButtonColorful
                                label={courseT.heroCTA}
                                className="w-full sm:w-auto cursor-pointer"
                            />
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* ── PROBLEM ── */}
            <section
                style={snapSection}
                className="min-h-screen flex flex-col justify-center py-24 px-4 bg-secondary/10 relative overflow-hidden"
            >
                <div className="max-w-6xl mx-auto relative z-10 w-full">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-5xl font-bold">{courseT.problemTitle}</h2>
                        <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
                            {courseT.problemSubtitle}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {courseT.problemList.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex"
                            >
                                <Card
                                    variant="plus"
                                    className="bg-card/50 hover:bg-card border-border hover:border-accent/40 transition-all duration-300 group flex flex-col justify-between h-full"
                                >
                                    <div className="flex flex-col h-full justify-between">
                                        <div>
                                            <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <AlertCircle className="w-6 h-6" />
                                            </div>
                                            <h3 className="text-xl font-bold mb-4 text-foreground">{item.title}</h3>
                                            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SOLUTION ──
                Wrapping <Features /> in a snap div so the snap-align is on the
                outermost element, leaving Features itself unmodified. */}
            <div style={snapSection}>
                <Features />
            </div>

            {/* ── AUDIENCE ──
                WordHeroPage has its own tall wrapper (many × 60vh) with an
                internal sticky panel.  The snap stops at its START; the user
                then scrolls freely through all word slides; at the end the next
                snap point (CourseModulesSection) takes over. */}
            <div style={snapSection}>
                <WordHeroPage />
            </div>

            {/* ── PROGRAM ──
                Same pattern as WordHeroPage — tall sticky-scroll section. */}
            <div style={snapSection}>
                <CourseModulesSection />
            </div>

            {/* ── CINEMATIC FOOTER / PRICING ──
                CinematicFooter renders a Fragment (style tag + h-screen wrapper
                + fixed inner footer).  The wrapper div here becomes the snap
                target; it inherits the h-screen height of its child. */}
            <div style={snapSection}>
                <CinematicFooter />
            </div>

            {/* ── FAQ ── */}
            <section
                style={snapSection}
                className="min-h-screen flex flex-col justify-center py-24 px-4"
            >
                <div className="max-w-4xl mx-auto w-full">
                    <div className="hidden items-center gap-4 mb-12">
                        <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                            <HelpCircle className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold">FAQ</h2>
                    </div>

                    <FAQAccordion
                        title={courseT.faqTitle}
                        subtitle={courseT.faqSubtitle}
                        items={courseT.faqList.map(item => ({
                            question: item.q,
                            answer: item.a
                        }))}
                    />
                </div>
            </section>

            {/* ── CONTACT ── */}
            <div style={snapSection}>
                <Contact />
            </div>
        </div>
    );
};

export default CourseLanding;
