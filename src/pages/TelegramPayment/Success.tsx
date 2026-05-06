import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { CheckCircle, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const TelegramSuccess: React.FC = () => {
    const { t } = useLanguage();
    const telegramT = t.telegramPayment;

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
                {/* Subtle background gradient effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent/0 via-accent to-accent/0" />
                
                <div className="flex justify-center mb-8">
                    <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                        className="p-5 bg-success/10 text-success rounded-full"
                    >
                        <CheckCircle className="w-20 h-20" />
                    </motion.div>
                </div>
                
                <h2 className="text-4xl font-extrabold mb-4 tracking-tight">
                    {telegramT.successTitle}
                </h2>
                
                <p className="text-muted-foreground text-xl mb-10 leading-relaxed">
                    {telegramT.successMessage}
                </p>
                
                <div className="space-y-4">
                    <a
                        href="https://t.me/semyon_lyamichev_bot" // Placeholder bot link, user can adjust
                        className="flex items-center justify-center gap-2 w-full py-5 bg-accent hover:bg-accent/90 text-white rounded-2xl font-bold text-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-accent/25"
                    >
                        <Send className="w-6 h-6" />
                        {telegramT.backToBot}
                    </a>
                    
                    <Link
                        to="/"
                        className="block w-full py-4 text-muted-foreground hover:text-foreground font-medium transition-colors"
                    >
                        Вернуться на главную
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default TelegramSuccess;
