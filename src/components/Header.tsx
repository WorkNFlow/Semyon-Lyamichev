import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuVertical } from './ui/menu-vertical';
import clsx from 'clsx';
import { Link, useLocation, useNavigate } from 'react-router';
import { useRef } from 'react';

import { type TranslationStructure } from '../i18n/translations';

// Lightweight course nav labels to avoid bundling the entire course curriculum into Header
const COURSE_NAV_LABELS = {
    ru: {
        problem: 'Проблема',
        program: 'Программа',
        whom: 'Кому подойдёт',
        pricing: 'Цена',
        faq: 'Вопросы',
        contact: 'Контакты',
    },
    en: {
        problem: 'Problem',
        program: 'Program',
        whom: 'For Whom',
        pricing: 'Pricing',
        faq: 'FAQ',
        contact: 'Contact',
    },
} as const;

const prefetchCoursePage = () => {
    import('../pages/CoursePayment/CoursePayment');
};

const CourseLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        viewBox="0 0 872 665"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <g id="Arial">
            <text
                id="W"
                xmlSpace="preserve"
                x="-4.781914"
                y="666"
                fontFamily="Arial"
                fontSize="927.65376"
                fontWeight="700"
                fill="currentColor"
            >
                W
            </text>
            <path
                id="Rectangle"
                fill="currentColor"
                fillRule="evenodd"
                stroke="none"
                d="M 557.150574 358.452759 L 310.742523 358.452759 L 310.742523 494.339539 L 557.150574 494.339539 Z"
            />
        </g>
    </svg>
);


const ServicesDropdown = ({ t, closeMenu }: { t: TranslationStructure, closeMenu?: () => void }) => {
    const [isOpen, setIsOpen] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => setIsOpen(false), 200);
    };

    return (
        <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <button className="flex items-center gap-1 bg-accent text-white px-4 py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
                {t.nav.services || "Услуги"}
                <ChevronDown size={16} className={clsx("transition-transform duration-200", isOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 mt-2 w-56 bg-card border border-border rounded-2xl shadow-xl overflow-hidden"
                    >
                        <div className="p-2 flex flex-col gap-1">
                            <Link
                                to="/website-creation"
                                onClick={() => { setIsOpen(false); closeMenu?.(); }}
                                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-muted rounded-xl transition-colors"
                            >
                                {t.nav.websiteCreation}
                            </Link>
                            <Link
                                to="/ai-prompts"
                                onClick={() => { setIsOpen(false); closeMenu?.(); }}
                                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-muted rounded-xl transition-colors"
                            >
                                {t.nav.aiPrompts}
                            </Link>
                            <Link
                                to="/web-ai"
                                onMouseEnter={prefetchCoursePage}
                                onFocus={prefetchCoursePage}
                                onClick={() => { setIsOpen(false); closeMenu?.(); }}
                                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-muted rounded-xl transition-colors"
                            >
                                {t.nav.webAiCourse}
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const Header: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const { language, toggleLanguage, t } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isHomePage = location.pathname === '/';
    const isCoursePage = location.pathname === '/web-ai';


    // Scroll handler for header styling
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Scroll lock when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            const originalStyle = window.getComputedStyle(document.body).overflow;
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
            return () => {
                document.body.style.overflow = originalStyle;
                document.documentElement.style.overflow = 'unset';
            };
        }
    }, [isMenuOpen]);

    // Active Section Observer
    useEffect(() => {
        if (!isHomePage) return;

        let observer: IntersectionObserver;
        let sections: NodeListOf<Element>;

        const timeoutId = setTimeout(() => {
            observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            setActiveSection(entry.target.id);
                        }
                    });
                },
                { threshold: 0.3 }
            );

            sections = document.querySelectorAll('section[id]');
            sections.forEach((section) => observer.observe(section));
        }, 100);

        return () => {
            clearTimeout(timeoutId);
            if (observer && sections) {
                sections.forEach((section) => observer.unobserve(section));
                observer.disconnect();
            }
        };
    }, [isHomePage, location.pathname]);

    const scrollToSection = (sectionId: string) => {
        setIsMenuOpen(false);

        // On course page — scroll in-place (never redirect to home)
        if (isCoursePage) {
            if (sectionId === 'top') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const element = document.getElementById(sectionId);
                element?.scrollIntoView({ behavior: 'smooth' });
            }
            return;
        }

        // On home page — scroll directly
        if (isHomePage) {
            if (sectionId === 'top') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const element = document.getElementById(sectionId);
                element?.scrollIntoView({ behavior: 'smooth' });
            }
            return;
        }

        // Any other page — navigate to home first, then scroll
        navigate('/');
        setTimeout(() => {
            if (sectionId === 'top') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const element = document.getElementById(sectionId);
                element?.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const navLinks = [
        { id: 'about', label: t.nav.about },
        { id: 'skills', label: t.nav.skills },
        { id: 'projects', label: t.nav.projects },
        { id: 'experience', label: t.nav.experience },
        { id: 'contact', label: t.nav.contact },
    ];

    const courseLabels = COURSE_NAV_LABELS[language as 'ru' | 'en'] || COURSE_NAV_LABELS.ru;
    const courseNavLinks = [
        { id: 'problem', label: courseLabels.problem },
        { id: 'program', label: courseLabels.program },
        { id: 'whom', label: courseLabels.whom },
        { id: 'pricing', label: courseLabels.pricing },
        { id: 'faq', label: courseLabels.faq },
        { id: 'contact', label: courseLabels.contact },
    ];

    const activeLinks = isCoursePage ? courseNavLinks : navLinks;

    return (
        <>
            <header
                className={clsx(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                    isScrolled
                        ? 'bg-background/90 backdrop-blur-sm shadow-md h-16 md:h-20'
                        : 'bg-transparent h-20 md:h-24',
                    isMenuOpen && 'opacity-0 pointer-events-none'
                )}
            >
                <div className="container mx-auto px-4 h-full flex justify-between items-center -translate-y-0.5">
                    {/* Logo */}
                    <button
                        onClick={() => scrollToSection('top')}
                        className="text-2xl font-bold text-accent hover:opacity-80 transition flex items-center"
                    >
                        {location.pathname === '/web-ai' ? (
                            <CourseLogo className="h-7 w-auto" />
                        ) : (
                            "SL"
                        )}
                    </button>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {activeLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollToSection(link.id)}
                                className={clsx(
                                    'text-sm font-medium transition-colors hover:text-accent',
                                    activeSection === link.id && isHomePage
                                        ? 'text-accent font-semibold'
                                        : 'text-muted-foreground'
                                )}
                            >
                                {link.label}
                            </button>
                        ))}
                        {!isCoursePage && <ServicesDropdown t={t} />}
                    </nav>

                    {/* Desktop Controls */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={toggleLanguage}
                            className="px-3 py-1.5 rounded-lg font-medium text-sm text-muted-foreground hover:bg-muted transition focus:outline-none focus:ring-2 focus:ring-accent"
                            aria-label="Toggle language"
                        >
                            {language.toUpperCase()}
                        </button>
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition focus:outline-none focus:ring-2 focus:ring-accent"
                            aria-label="Toggle theme"
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-muted-foreground focus:outline-none"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden fixed inset-0 z-9999 flex flex-col h-screen w-screen bg-background overflow-hidden"
                    >
                        {/* Redundant Solid Background */}
                        <div className="absolute inset-0 bg-background -z-10" />
                        {/* Mobile Header Inside Menu */}
                        <div className={clsx(
                            "flex justify-between items-center px-4 shrink-0 transition-all duration-300",
                            isScrolled ? "h-16" : "h-20"
                        )}>
                            <button
                                onClick={() => {
                                    scrollToSection('top');
                                    setIsMenuOpen(false);
                                }}
                                className="text-2xl font-bold text-accent hover:opacity-80 transition flex items-center"
                            >
                                {location.pathname === '/web-ai' ? (
                                    <CourseLogo className="h-7 w-auto" />
                                ) : (
                                    "SL"
                                )}
                            </button>
                            <button
                                className="p-2 text-muted-foreground focus:outline-none"
                                onClick={() => setIsMenuOpen(false)}
                                aria-label="Close menu"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-10 py-8 flex flex-col">
                            <MenuVertical
                                menuItems={activeLinks}
                                onItemClick={(id) => {
                                    scrollToSection(id);
                                    setIsMenuOpen(false);
                                }}
                                activeId={isHomePage ? activeSection : undefined}
                                className="mb-8"
                            />

                            {!isCoursePage && (
                                <div className="flex flex-col gap-3 mb-12">
                                    <div className="text-center text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">
                                        {t.nav.services || "Услуги"}
                                    </div>
                                    <Link
                                        to="/website-creation"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-center bg-muted border border-border text-foreground px-6 py-4 rounded-xl text-lg font-semibold hover:border-accent transition-all"
                                    >
                                        {t.nav.websiteCreation}
                                    </Link>
                                    <Link
                                        to="/ai-prompts"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-center bg-muted border border-border text-foreground px-6 py-4 rounded-xl text-lg font-semibold hover:border-accent transition-all"
                                    >
                                        {t.nav.aiPrompts}
                                    </Link>
                                    <Link
                                        to="/web-ai"
                                        onMouseEnter={prefetchCoursePage}
                                        onFocus={prefetchCoursePage}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-center bg-accent text-white px-6 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-accent/20"
                                    >
                                        {t.nav.webAiCourse}
                                    </Link>
                                </div>
                            )}

                            <div className="mt-auto pb-10">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <button
                                        onClick={toggleLanguage}
                                        className="flex items-center justify-between px-4 py-3 rounded-2xl bg-muted border border-border group hover:border-accent transition-all duration-300 text-left"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Globe size={18} className="text-muted-foreground group-hover:text-accent" />
                                            <span className="text-muted-foreground font-medium">{t.nav.languageLabel || 'Language'}</span>
                                        </div>
                                        <span className="font-bold text-accent">{language.toUpperCase()}</span>
                                    </button>

                                    <button
                                        onClick={toggleTheme}
                                        className="flex items-center justify-between px-4 py-3 rounded-2xl bg-muted border border-border group hover:border-accent transition-all duration-300 text-left"
                                    >
                                        <div className="flex items-center gap-3">
                                            {theme === 'light' ? (
                                                <Moon size={18} className="text-muted-foreground group-hover:text-accent" />
                                            ) : (
                                                <Sun size={18} className="text-muted-foreground group-hover:text-accent" />
                                            )}
                                            <span className="text-muted-foreground font-medium">{t.nav.themeLabel || 'Theme'}</span>
                                        </div>
                                        <span className="font-bold text-accent">
                                            {theme === 'light' ? t.nav.themeDark : t.nav.themeLight}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;
