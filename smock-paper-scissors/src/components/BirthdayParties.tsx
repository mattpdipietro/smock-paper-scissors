import { partyPackages, type PartyPackage } from '../data/parties';
import { site } from '../data/site';
import { accentClasses, formatPrice, inquiryHref } from '../lib/ui';
import { ButtonLink } from './ButtonLink';
import { Decor } from './Decor';

function PartyCard({ pkg }: { pkg: PartyPackage }) {
    const accent = accentClasses[pkg.accent];
    return (
        <article
            className={`relative flex flex-col rounded-3xl border-4 bg-white p-6 ${accent.border} ${pkg.featured ? 'ring-4 ring-brand-yellow' : ''
                }`}
        >
            {pkg.featured && (
                <span className="absolute -top-4 right-6 rounded-full bg-brand-yellow px-3 py-1 text-sm font-bold text-brand-ink">
                    Most booked
                </span>
            )}
            <h3 className="font-display text-3xl">{pkg.name}</h3>
            <p className={`mt-1 font-bold ${accent.text}`}>{pkg.tagline}</p>
            <p className="mt-3 text-neutral-700">{pkg.description}</p>
            <p className="mt-3 text-sm text-neutral-600">
                {pkg.durationMinutes} min · {pkg.guestRange} guests
            </p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-neutral-700">
                {pkg.includes.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>

            <div className="mt-auto pt-6">
                <p className="text-sm text-neutral-600">Starting at</p>
                <p className="text-2xl font-extrabold">{formatPrice(pkg.startingPriceCents)}</p>
                <ButtonLink href={inquiryHref(pkg)} variant="ghost" external className="mt-4 w-full">
                    Ask about this package
                </ButtonLink>
            </div>
        </article>
    );
}

export function BirthdayParties() {
    return (
        <section id="parties" className="relative overflow-x-clip py-24">
            <Decor shape="blob2" className="-left-32 top-20 w-96 -z-10 text-brand-lt-blue" />
            <Decor shape="squiggle" className="right-10 top-10 w-16 -rotate-12 text-brand-red" />

            <div className="mx-auto max-w-6xl px-6">
                <header className="max-w-2xl">
                    <h2 className="font-display text-4xl text-brand-red md:text-5xl">Birthday Parties</h2>
                    <p className="mt-4 text-lg text-neutral-700">
                        [Placeholder] Your guests make the art, we handle the chaos, and everyone
                        goes home with something they made.
                    </p>
                </header>

                <div className="mt-12 grid gap-8 md:grid-cols-2">
                    {partyPackages.map((pkg) => (
                        <PartyCard key={pkg.id} pkg={pkg} />
                    ))}
                </div>

                <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-brand-blue p-10 text-center text-white md:p-14">
                    <h3 className="font-display text-3xl md:text-4xl">Not sure what fits?</h3>
                    <p className="mx-auto mt-3 max-w-xl text-lg text-white/90">
                        [Placeholder] Tell us the date, guest count, and birthday kid's age. We'll
                        suggest a package and get back to you within two business days.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <ButtonLink href={site.inquiryUrl} variant="primary" external>
                            Send an inquiry
                        </ButtonLink>
                        <ButtonLink href={`mailto:${site.email}`} variant="ghost">
                            Email us
                        </ButtonLink>
                    </div>
                </div>
            </div>
        </section>
    );
}