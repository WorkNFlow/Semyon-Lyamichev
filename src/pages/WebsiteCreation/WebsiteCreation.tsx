import React, { useEffect } from 'react';
import Contact from '../../components/Contact';
import { useLanguage } from '../../contexts/LanguageContext';
import MinimalHero from '../../components/ui/hero-minimalism';
import { PricingSection } from '../../components/ui/PricingSection';
import { FAQAccordion } from '../../components/ui/FAQAccordion';

const WebsiteCreation: React.FC = () => {
    const { t } = useLanguage();
    const servicesT = t.services;

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white dark:bg-[#141414]">
            {/* Hero Section */}
            <MinimalHero
                titleStart={servicesT.heroTitleStart}
                titleHighlight={servicesT.heroTitleHighlight}
                subtitle={servicesT.heroSubtitle}
            />

            {/* Pricing Section */}
            <PricingSection 
                key={t.pricing.title}
                title={t.pricing.title}
                subtitle={t.pricing.subtitle}
                tiers={t.pricing.tiers}
                allPricesEstimateNote={t.pricing.allPricesEstimateNote}
                contactForDetailedQuoteNote={t.pricing.contactForDetailedQuoteNote}
            />

            {/* FAQ Section */}
            <FAQAccordion 
                title={t.faq.title}
                subtitle={t.faq.subtitle}
                items={t.faq.items}
            />

            {/* Contact Section */}
            <div id="contact">
                <Contact />
            </div>
        </div>
    );
};

export default WebsiteCreation;
