import { site } from '../data/site';
import { Decor } from './Decor';

export function Footer() {
    return (
        <footer className="relative overflow-x-clip bg-brand-ink py-16 text-white">
            <Decor shape="dots" className="-left-10 bottom-0 w-40 opacity-60" />
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 text-center">
                <p className="font-display text-3xl">{site.businessName}</p>
                <p className="text-white/80">{site.tagline}</p>

                <ul className="flex flex-wrap justify-center gap-6 font-bold">
                    {site.social.map((s) => (
                        <li key={s.label}>
                            <a
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-brand-yellow decoration-4 underline-offset-4 hover:text-brand-yellow"
                            >
                                {s.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href={`mailto:${site.email}`} className="hover:text-brand-yellow">
                            Email
                        </a>
                    </li>
                </ul>

                <p className="text-sm text-white/60">
                    © {new Date().getFullYear()} {site.businessName}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}