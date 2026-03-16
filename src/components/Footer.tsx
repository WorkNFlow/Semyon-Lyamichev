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
        <footer className="border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#121212] transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 py-10">
                {/* Main content: legal info + documents */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 mb-8">
                    {/* Legal information */}
                    <div className="space-y-1.5">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-200">
                            {footerT.legalName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {footerT.inn}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {footerT.city}
                        </p>
                    </div>

                    {/* Document links */}
                    <div className="flex flex-col items-start md:items-end gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1">
                            {footerT.documents}
                        </p>
                        {documentLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="text-sm text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-accent transition-colors duration-200"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Bottom bar: copyright + built with */}
                <div className="border-t border-gray-100 dark:border-zinc-800/60 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                        {footerT.copyright}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                        {footerT.builtWith}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
