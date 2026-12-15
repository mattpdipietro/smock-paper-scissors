import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

const variants: Record<Variant, string> = {
    primary: 'bg-brand-red text-white hover:bg-brand-red/90',
    secondary: 'bg-brand-blue text-white hover:bg-brand-blue/90',
    ghost: 'bg-white text-brand-ink ring-2 ring-brand-ink hover:bg-brand-yellow',
};

type Props = {
    href: string;
    variant?: Variant;
    disabled?: boolean;
    external?: boolean;
    className?: string;
    children: ReactNode;
};

export function ButtonLink({
    href,
    variant = 'primary',
    disabled = false,
    external = false,
    className = '',
    children,
}: Props) {
    const base =
        'inline-flex items-center justify-center rounded-full px-6 py-3 font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue';

    if (disabled) {
        return (
            <span aria-disabled="true" className={`${base} cursor-not-allowed bg-neutral-200 text-neutral-500 ${className}`}>
                {children}
            </span>
        );
    }

    return (
        <a
            href={href}
            className={`${base} ${variants[variant]} ${className}`}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
            {children}
        </a>
    );
}