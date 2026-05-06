import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { XCircle, RefreshCcw, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const TelegramFail: React.FC = () => {
    const { t } = useLanguage();
    const telegramT = t.telegramPayment;
    
    const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL || 'semyonlyam.business@gmail.com';

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 transition-colors duration-300">
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-md w-full bg-card p-10 rounded-[32px] border border-border shadow-2xl text-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-destructive/0 via-destructive to-destructive/0" />

                <div className="flex justify-center mb-8">
                    <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                        className="p-5 bg-destructive/10 text-destructive rounded-full"
                    >
                        <XCircle className="w-20 h-20" />
                    </motion.div>
                </div>
                
                <h2 className="text-4xl font-extrabold mb-4 tracking-tight">
                    {telegramT.failTitle}
                </h2>
                
                <p className="text-muted-foreground text-xl mb-10 leading-relaxed">
                    {telegramT.failMessage}
                </p>
                
                <div className="space-y-4">
                    <a
                        href="https://t.me/semyon_lyamichev_bot"
                        className="flex items-center justify-center gap-2 w-full py-5 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-2xl font-bold text-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <RefreshCcw className="w-6 h-6" />
                        {telegramT.tryAgain}
                    </a>

                    <a
                        href={`mailto:${supportEmail}`}
                        className="flex items-center justify-center gap-2 w-full py-5 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-2xl font-bold text-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <Mail className="w-6 h-6" />
                        {telegramT.contactSupport}
                    </a>
                    
                    <Link
                        to="/"
                        className="block w-full py-4 text-muted-foreground hover:text-foreground font-medium transition-colors"
                    >
                        {telegramT.goToHome}
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default TelegramFail;
