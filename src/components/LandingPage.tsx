import React, { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import AwHero from './awwwards/AwHero';
import AwMarquee from './awwwards/AwMarquee';
import AwAbout from './awwwards/AwAbout';
import AwSkills from './awwwards/AwSkills';
import AwProjects from './awwwards/AwProjects';
import AwExperience from './awwwards/AwExperience';
import AwServices from './awwwards/AwServices';
import AwContact from './awwwards/AwContact';

const LandingPage: React.FC = () => {
    const { language } = useLanguage();

    useEffect(() => {
        // Intersection observer for .reveal elements
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-in');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        const elements = document.querySelectorAll('.reveal:not(.is-in)');
        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [language]);

    return (
        <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
            {/* Ambient background glowing orbs */}
            <div className="aw-bg" aria-hidden="true" />

            <div className="relative z-10">
                <AwHero />
                <AwMarquee />
                <AwAbout />
                <AwSkills />
                <AwProjects />
                <AwExperience />
                <AwServices />
                {/* <AwTestimonials /> — will be enabled when reviews are available */}
                <AwContact />
            </div>
        </div>
    );
};

export default LandingPage;
