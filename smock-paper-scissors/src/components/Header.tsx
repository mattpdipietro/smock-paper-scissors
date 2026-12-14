import { ButtonLink } from './ButtonLink';
import { brandArt } from './Decor';

const links = [
    { href: '#sessions', label: 'Classes' },
    { href: '#parties', label: 'Parties' },
    { href: '#about', label: 'About' },
];

export function Header() {
    return (
        <header className="sticky top-0 z-40 h-16 bg-brand-cream/90 backdrop-blur">
            <nav className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
                <a href="#top" aria-label="Smock Paper Scissors home" className="shrink-0">
                    <img src={brandArt.scissors} alt="" className="h-10 w-auto" />
                </a>

                <ul className="flex items-center gap-6 text-sm font-bold">
                    {links.map((l) => (
                        <li key={l.href}>
                            <a href={l.href} className="hover:text-brand-red">
                                {l.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <ButtonLink href="#sessions" variant="primary" className="px-4 py-2">
                            Register
                        </ButtonLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}