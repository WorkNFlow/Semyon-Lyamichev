import React, { useRef } from 'react';
import clsx from 'clsx';

interface MagButtonProps {
    children: React.ReactNode;
    primary?: boolean;
    href?: string;
    target?: string;
    onClick?: () => void;
    className?: string;
    ariaLabel?: string;
}

export const MagButton: React.FC<MagButtonProps> = ({
    children,
    primary = false,
    href,
    target,
    onClick,
    className,
    ariaLabel,
}) => {
    const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

    const onMouseMove = (e: React.MouseEvent) => {
        // Disable magnetic effect on touch devices or if reduced motion is preferred
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
    };

    const onMouseLeave = () => {
        if (ref.current) {
            ref.current.style.transform = '';
        }
    };

    const commonClasses = clsx(
        'mag-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer',
        primary ? 'primary' : 'secondary',
        className
    );

    const icon = (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
                d="M4 12L12 4M12 4H6M12 4V10"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );

    if (href) {
        return (
            <a
                ref={ref}
                href={href}
                target={target}
                rel={target === '_blank' ? 'noopener noreferrer' : undefined}
                className={commonClasses}
                onMouseMove={onMouseMove}
                onMouseLeave={onMouseLeave}
                onClick={onClick}
                aria-label={ariaLabel}
            >
                <span>{children}</span>
                {icon}
            </a>
        );
    }

    return (
        <button
            ref={ref}
            type="button"
            className={commonClasses}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            onClick={onClick}
            aria-label={ariaLabel}
        >
            <span>{children}</span>
            {icon}
        </button>
    );
};

export default MagButton;
