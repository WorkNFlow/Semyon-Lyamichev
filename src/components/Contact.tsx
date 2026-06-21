"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FlipLink } from './ui/flip-links';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionReveal } from './ui/section-reveal';

const Contact: React.FC = () => {
    const { t, language } = useLanguage();
    const contactT = t.contact;

    const contactLinks = [
        { label: contactT.telegram, href: "https://t.me/WorkNFlow" },
        {
            label: contactT.instagram,
            href: language === 'ru'
                ? "https://www.instagram.com/semyon.webdev?igsh=MTFkbm0yeWNiZzJlNw%3D%3D&utm_source=qr"
                : "https://www.instagram.com/semyon_webdev?igsh=dDYxb3NoZGN4bnYw&utm_source=qr"
        },
        { label: contactT.linkedin, href: "https://www.linkedin.com/in/semyon-lyamichev" },
        { label: contactT.email, href: `mailto:${import.meta.env.VITE_SUPPORT_EMAIL || 'semyonlyam.business@gmail.com'}` },
    ];

    return (
        <section id="contact" className="min-h-screen flex flex-col justify-center py-24 bg-muted/20 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 text-center w-full">
                <SectionReveal>
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-accent mb-6">
                            {contactT.title}
                        </h2>
                        <p className="text-xl text-muted-foreground mb-20 max-w-2xl mx-auto">
                            {contactT.subtitle}
                        </p>
                    </motion.div>

                    <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 overflow-hidden py-10">
                        {contactLinks.map((link, index) => (
                            <motion.div
                                key={link.label}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative group"
                            >
                                <FlipLink
                                    href={link.href}
                                    className="text-foreground hover:text-primary transition-colors duration-300"
                                >
                                    {link.label}
                                </FlipLink>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="mt-20 flex flex-col items-center gap-6"
                    >
                        <div className="relative group">
                            {/* Subtle pulse background for the status indicator */}
                            <div className="absolute -inset-4 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-all duration-500 animate-pulse" />

                            <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-sm text-muted-foreground font-medium relative z-10">
                                <div className="flex items-center justify-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    {contactT.responseTime}
                                </div>
                                <div className="hidden md:block w-px h-4 bg-border self-center" />
                                <div>
                                    {contactT.timezone}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </SectionReveal>
            </div>
        </section>
    );
};

export default Contact;
