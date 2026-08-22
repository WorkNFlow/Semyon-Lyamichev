import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const AwContact: React.FC = () => {
    const { t } = useLanguage();
    const contact = t.awwwards.contact;

    return (
        <section
            id="contact"
            aria-labelledby="contact-heading"
            className="pt-28 pb-20 md:pt-36 md:pb-28 max-w-[1440px] mx-auto px-6 md:px-12 text-center relative"
        >
            <div className="flex justify-center mb-8 reveal">
                <div className="aw-section-num">06 / {contact.eyebrow}</div>
            </div>

            <h2
                id="contact-heading"
                className="text-[clamp(42px,8vw,120px)] font-bold tracking-tight leading-[0.95] text-foreground mb-8 text-balance reveal"
                data-delay="1"
            >
                {contact.title.split(' ').map((word, index, arr) => (
                    <React.Fragment key={word + index}>
                        {index === arr.length - 1 ? (
                            <span className="text-accent italic font-bold">{word}</span>
                        ) : (
                            word
                        )}
                        {index < arr.length - 1 ? ' ' : ''}
                    </React.Fragment>
                ))}
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed reveal" data-delay="2">
                {contact.subtitle}
            </p>

            <div className="reveal mb-20" data-delay="3">
                <a
                    href="/website-creation"
                    className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-accent text-black font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_40px_rgba(0,210,210,0.35)] active:scale-95"
                >
                    <span>{contact.cta}</span>
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path
                            d="M5 15L15 5M15 5H7M15 5V13"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </a>
            </div>

            {/* Channels Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {contact.channels.map((channel, i) => (
                    <a
                        key={channel.label}
                        href={channel.href}
                        target={channel.href.startsWith('http') ? '_blank' : undefined}
                        rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="p-6 rounded-2xl border border-border bg-card/40 backdrop-blur-xl text-left transition-all duration-300 hover:border-accent hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent reveal"
                        data-delay={String(i)}
                    >
                        <div className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase mb-2">
                            {channel.label}
                        </div>
                        <div className="text-sm font-semibold text-foreground truncate">
                            {channel.value}
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default AwContact;
