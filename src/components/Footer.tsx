import React from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
    const { t } = useLanguage();
    const footerT = t.footer;

    const documentLinks = [
        { label: footerT.userAgreement, to: '/legal/user-agreement' },
        { label: footerT.deliveryAndReturns, to: '/legal/delivery-and-returns' },
        { label: footerT.privacyPolicy, to: '/legal/privacy-policy' },
    ];

    return (
        <footer
            style={{ scrollSnapAlign: 'end' }}
            className="border-t border-border bg-background/80 backdrop-blur-md transition-colors duration-300 relative z-20"
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
                {/* Main content: legal info + documents */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 mb-10">
                    {/* Legal information */}
                    <div className="space-y-2">
                        <p className="text-sm font-semibold text-foreground">
                            {footerT.legalName}
                        </p>
                        <p className="text-sm text-muted-foreground font-mono">
                            {footerT.inn}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {footerT.city}
                        </p>
                    </div>

                    {/* Document links */}
                    <div className="flex flex-col items-start md:items-end gap-2.5">
                        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                            {footerT.documents}
                        </p>
                        {documentLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Bottom bar: copyright + built with */}
                <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                        {footerT.copyright}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {footerT.builtWith}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
