import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import ReactMarkdown from 'react-markdown';
import { useLanguage } from '../contexts/LanguageContext';

const VALID_SLUGS = ['user-agreement', 'delivery-and-returns', 'privacy-policy'] as const;
type LegalSlug = typeof VALID_SLUGS[number];

const LegalPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const { language } = useLanguage();
    const [fetchState, setFetchState] = useState<{
        loadedKey: string;
        content: string;
        loading: boolean;
        error: boolean;
    }>({
        loadedKey: '',
        content: '',
        loading: false,
        error: false,
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const isValidSlug = Boolean(slug && VALID_SLUGS.includes(slug as LegalSlug));
    const currentKey = `${language}:${slug}`;

    useEffect(() => {
        if (!isValidSlug || !slug) {
            return;
        }

        let isMounted = true;

        fetch(`/legal/${language}/${slug}.md`)
            .then((res) => {
                if (!res.ok) throw new Error('Not found');
                return res.text();
            })
            .then((text) => {
                if (isMounted) {
                    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://semyon.runs-on.dev';
                    setFetchState({
                        loadedKey: currentKey,
                        content: text.replace(/\{\{SITE_ORIGIN\}\}/g, origin),
                        loading: false,
                        error: false,
                    });
                }
            })
            .catch(() => {
                if (isMounted) {
                    setFetchState({
                        loadedKey: currentKey,
                        content: '',
                        loading: false,
                        error: true,
                    });
                }
            });

        return () => {
            isMounted = false;
        };
    }, [slug, language, isValidSlug, currentKey]);

    const isPageError = !isValidSlug || (fetchState.loadedKey === currentKey && fetchState.error);
    const isPageLoading = isValidSlug && fetchState.loadedKey !== currentKey;
    const content = fetchState.content;

    const handleBack = () => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-background transition-colors duration-300 pt-20">
            {/* Top bar with back button */}
            <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
                <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors duration-200 group"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="group-hover:-translate-x-0.5 transition-transform duration-200"
                    >
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                    </svg>
                    {language === 'ru' ? 'Назад' : 'Back'}
                </button>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-6 pb-20">
                {isPageLoading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                    </div>
                )}

                {isPageError && (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">
                            {language === 'ru' ? 'Документ не найден' : 'Document not found'}
                        </p>
                        <button
                            onClick={() => navigate('/')}
                            className="mt-4 text-accent hover:underline text-sm"
                        >
                            {language === 'ru' ? 'На главную' : 'Go to homepage'}
                        </button>
                    </div>
                )}

                {!isPageLoading && !isPageError && (
                    <article className="prose prose-neutral dark:prose-invert max-w-none
                        prose-headings:font-aktifo prose-headings:text-foreground
                        prose-h1:text-3xl prose-h1:md:text-4xl prose-h1:font-bold prose-h1:mb-8 prose-h1:text-accent
                        prose-h2:text-xl prose-h2:md:text-2xl prose-h2:font-semibold prose-h2:mt-10 prose-h2:mb-4
                        prose-h3:text-lg prose-h3:font-medium prose-h3:mt-6 prose-h3:mb-3
                        prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:text-[15px]
                        prose-li:text-muted-foreground prose-li:text-[15px]
                        prose-strong:text-foreground
                        prose-a:text-accent prose-a:underline prose-a:underline-offset-4 hover:prose-a:no-underline
                        prose-hr:border-border prose-hr:my-8
                        prose-table:text-sm
                        prose-th:text-foreground prose-th:font-medium prose-th:py-2 prose-th:px-3
                        prose-td:text-muted-foreground prose-td:py-2 prose-td:px-3
                        prose-tr:border-b prose-tr:border-border
                    ">
                        <ReactMarkdown>{content}</ReactMarkdown>
                    </article>
                )}
            </div>
        </div>
    );
};

export default LegalPage;
