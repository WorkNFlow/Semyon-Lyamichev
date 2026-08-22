import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import MagButton from './MagButton';

export const AwHero: React.FC = () => {
    const { t } = useLanguage();
    const aw = t.awwwards;

    return (
        <section
            id="hero"
            aria-labelledby="hero-title"
            className="min-h-[min(100vh,920px)] flex flex-col justify-center px-6 md:px-12 pt-28 pb-16 relative"
        >
            {/* Top metadata status and location */}
            <div className="max-w-[1440px] mx-auto w-full flex flex-wrap justify-between items-center gap-4 mb-10 reveal">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-foreground">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                    <span className="mt-1">{aw.status}</span>
                </div>
                <div className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {aw.location} · {aw.timezone}
                </div>
            </div>

            {/* Main large typography */}
            <div className="max-w-[1440px] mx-auto w-full">
                <h1 id="hero-title" className="aw-title text-[clamp(56px,13vw,190px)] font-black tracking-tighter leading-[0.88] text-foreground overflow-visible">
                    <span className="row">
                        <span>{aw.heroTitleLine1}</span>
                    </span>
                    <span className="row">
                        <span>
                            & <span className="text-accent italic font-black inline-block pr-6 md:pr-10">{aw.heroTitleLine2.replace(/^&\s*/, '')}</span>
                        </span>
                    </span>
                </h1>

                {/* Subtitle pitch & magnetic CTA buttons */}
                <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <p className="lg:col-span-7 text-lg md:text-2xl text-muted-foreground leading-relaxed max-w-2xl reveal" data-delay="2">
                        {aw.heroPitch}
                    </p>

                    <div className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end reveal" data-delay="3">
                        <MagButton primary href="/website-creation">
                            {aw.heroCta}
                        </MagButton>
                        <MagButton href="#projects">
                            {aw.heroCtaSecondary}
                        </MagButton>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="aw-scroll-hint hidden md:flex" aria-hidden="true">
                SCROLL
            </div>
        </section>
    );
};

export default AwHero;
