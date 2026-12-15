import { courseSessions } from '../data/courses';
import { accentClasses, formatSessionDates } from '../lib/ui';
import { ButtonLink } from './ButtonLink';
import { Decor, brandArt } from './Decor';

export function Hero() {
    const openSessions = courseSessions.filter((s) => s.status !== 'coming-soon');

    return (
        <section id="top" className="relative isolate overflow-hidden bg-brand-cream">
            <div className="flex min-h-[calc(100svh-4rem)] flex-col py-12 md:py-16">
                {/* Mess layer: behind content (-z-10 inside isolate), bleeds off the edges */}
                <Decor shape="blob2" className="-left-40 top-12 -z-10 w-[32rem] text-brand-yellow opacity-95" />
                <Decor shape="blob3" className="-right-20 bottom-0 -z-10 w-72 text-brand-red md:w-[26rem]" />
                <Decor shape="blob1" className="-bottom-24 left-1/3 -z-10 hidden w-96 text-brand-lt-blue md:block" />
                <Decor shape="squiggle" className="right-[12%] top-[16%] -z-10 hidden w-24 rotate-12 text-brand-red md:block" />
                <Decor shape="starburst" className="left-[10%] bottom-[14%] -z-10 w-16 text-brand-yellow" />
                <img
                    src={brandArt.smock}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="pointer-events-none absolute top-64 right-[5%] -z-10 hidden w-96 -rotate-6 select-none lg:block"
                />

                <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
                    <h1 className="sr-only">
                        Smock Paper Scissors: art education for professional mess makers
                    </h1>

                    {/* Logo is the hero. Alt is empty because the h1 above carries the meaning. */}
                    <img
                        src={brandArt.logoTagline}
                        alt=""
                        className="w-full max-w-2xl md:max-w-3xl"
                    />

                    <p className="mt-10 max-w-2xl text-xl leading-relaxed text-neutral-700">
                        [Placeholder] After-school art classes for kids, plus birthday parties where
                        the guests make the masterpieces.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <ButtonLink href="#sessions" variant="primary">
                            See class dates
                        </ButtonLink>
                        <ButtonLink href="#parties" variant="secondary">
                            Plan a party
                        </ButtonLink>
                    </div>

                    {openSessions.length > 0 && (
                        <ul aria-label="Open sessions" className="mt-12 flex flex-wrap justify-center gap-3">
                            {openSessions.map((s) => (
                                <li key={s.id}>
                                    <a
                                        href="#sessions"
                                        className={`inline-flex items-center gap-2 rounded-full border-2 bg-white px-4 py-2 text-sm ${accentClasses[s.accent].border}`}
                                    >
                                        <span className="font-bold">{s.title}</span>
                                        <span className="text-neutral-600">
                                            · Ages {s.ageMin}–{s.ageMax} · {formatSessionDates(s.startDate, s.weeks)}
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}