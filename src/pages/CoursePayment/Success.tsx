import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const SuccessPayment: React.FC = () => {
    const { t } = useLanguage();
    const courseT = t.coursePayment;

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-md w-full bg-card p-8 rounded-3xl border border-border shadow-lg text-center"
            >
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-success/10 text-success rounded-full">
                        <CheckCircle className="w-16 h-16" />
                    </div>
                </div>
                
                <h2 className="text-3xl font-bold mb-4">
                    {courseT.successTitle}
                </h2>
                
                <p className="text-muted-foreground text-lg mb-8">
                    {courseT.successMessage}
                </p>
                
                <div className="space-y-4">
                    <a
                        href="https://whop.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full py-4 bg-accent hover:bg-accent/90 text-white rounded-full font-bold text-lg transition-transform hover:scale-105"
                    >
                        Перейти в Whop
                    </a>
                    
                    <Link
                        to="/"
                        className="block w-full py-4 bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-full font-bold text-lg transition-colors"
                    >
                        Вернуться на главную
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default SuccessPayment;
