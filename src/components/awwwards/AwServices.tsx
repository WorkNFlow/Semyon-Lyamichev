import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Link } from 'react-router';

export const AwServices: React.FC = () => {
    const { t } = useLanguage();
    const services = t.awwwards.services;

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="py-28 md:py-36 max-w-[1440px] mx-auto px-6 md:px-12 relative"
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-end mb-16 md:mb-20">
                <div className="aw-section-num reveal">05 / {services.eyebrow}</div>
                <h2
                    id="services-heading"
                    className="md:col-span-2 text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-foreground reveal"
                    data-delay="1"
                >
                    {services.title}
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.items.map((service, i) => (
                    <Link
                        key={service.name}
                        to="/website-creation"
                        className="aw-service p-8 md:p-10 flex flex-col justify-between reveal block group"
                        data-delay={String(i)}
                        onMouseMove={handleMouseMove}
                        aria-label={service.name}
                    >
                        <div>
                            <div className="font-mono text-xs tracking-widest text-muted-foreground uppercase mb-6">
                                0{i + 1}
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-4 group-hover:text-accent transition-colors duration-200">
                                {service.name}
                            </h3>
                            <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-lg">
                                {service.desc}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-4">
                            {service.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-border text-muted-foreground bg-background/50"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </Link>
                ))}
            </div>

            {/* Quick link to detailed services */}
            <div className="mt-12 text-center reveal">
                <Link
                    to="/website-creation"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline underline-offset-4"
                >
                    <span>{t.nav.websiteCreation} →</span>
                </Link>
            </div>
        </section>
    );
};

export default AwServices;
