import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const AwMarquee: React.FC = () => {
    const { t } = useLanguage();
    const items = t.awwwards.marqueeItems || [
        'React',
        'TypeScript',
        'Next.js',
        'Node.js',
        'Python',
        'PostgreSQL',
        'REST API',
        'Tailwind',
        'AI Tools',
    ];

    const renderRow = (keyPrefix: string) => (
        <React.Fragment key={keyPrefix}>
            {items.map((item, index) => (
                <React.Fragment key={`${keyPrefix}-${item}-${index}`}>
                    <span className={`whitespace-nowrap ${index % 2 === 0 ? 'stroke font-light' : 'font-light'}`}>
                        {item}
                    </span>
                    <span className="dot" aria-hidden="true" />
                </React.Fragment>
            ))}
        </React.Fragment>
    );

    return (
        <div className="aw-marquee select-none" aria-label="Technology Stack Banner">
            <div className="marquee">
                <div className="marquee-track">
                    {renderRow('row1')}
                    {renderRow('row2')}
                    {renderRow('row3')}
                    {renderRow('row4')}
                </div>
            </div>
        </div>
    );
};

export default AwMarquee;
