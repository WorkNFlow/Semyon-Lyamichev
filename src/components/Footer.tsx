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
            className="border-t border-border bg-background transition-colors duration-300"
        >
            <div className="max-w-6xl mx-auto px-6 py-10">
                {/* Main content: legal info + documents */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 mb-8">
                    {/* Legal information */}
                    <div className="space-y-1.5">
                        <p className="text-sm font-medium text-foreground">
                            {footerT.legalName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {footerT.inn}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {footerT.city}
                        </p>
                    </div>

                    {/* Document links */}
                    <div className="flex flex-col items-start md:items-end gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                            {footerT.documents}
                        </p>
                        {documentLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Bottom bar: copyright + built with */}
                <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-muted-foreground">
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
