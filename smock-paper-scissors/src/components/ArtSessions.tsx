import { courseSessions, type CourseSession } from '../data/courses';
import { accentClasses, formatPrice, formatSessionDates } from '../lib/ui';
import { ButtonLink } from './ButtonLink';
import { Decor } from './Decor';

const statusLabel: Record<CourseSession['status'], string> = {
    open: 'Open',
    waitlist: 'Waitlist',
    full: 'Sold out',
    'coming-soon': 'Coming soon',
};

function ClassCard({ session }: { session: CourseSession }) {
    const accent = accentClasses[session.accent];
    const canRegister = session.status === 'open' && session.registrationUrl !== null;
    const ctaLabel = canRegister
        ? 'Register'
        : session.status === 'waitlist'
            ? 'Join waitlist'
            : statusLabel[session.status];

    return (
        <article className={`flex flex-col rounded-3xl border-4 bg-white p-6 shadow-sm ${accent.border}`}>
            <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-sm font-bold text-white ${accent.bg}`}>
                    Ages {session.ageMin}–{session.ageMax}
                </span>
                <span className="text-sm font-semibold text-neutral-600">{statusLabel[session.status]}</span>
            </div>

            <h3 className="mt-4 font-display text-3xl">{session.title}</h3>
            <p className="mt-2 text-neutral-700">{session.blurb}</p>

            <dl className="mt-4 space-y-1 text-sm text-neutral-700">
                <div>
                    <dt className="inline font-semibold">When: </dt>
                    <dd className="inline">
                        {session.weekday}s, {session.startTime}–{session.endTime}
                    </dd>
                </div>
                <div>
                    <dt className="inline font-semibold">Dates: </dt>
                    <dd className="inline">
                        {session.weeks} weeks · {formatSessionDates(session.startDate, session.weeks)}
                    </dd>
                </div>
                <div>
                    <dt className="inline font-semibold">Where: </dt>
                    <dd className="inline">{session.location}</dd>
                </div>
                <div>
                    <dt className="inline font-semibold">Class size: </dt>
                    <dd className="inline">{session.capacity} kids max</dd>
                </div>
            </dl>

            <div className="mt-auto flex items-center justify-between pt-6">
                <p className="text-2xl font-extrabold">{formatPrice(session.priceCents)}</p>
                <ButtonLink
                    href={session.registrationUrl ?? '#'}
                    disabled={!canRegister && session.status !== 'waitlist'}
                    external
                    variant="primary"
                >
                    {ctaLabel}
                </ButtonLink>
            </div>
        </article>
    );
}

export function ArtSessions() {
    return (
        <section id="sessions" className="relative overflow-x-clip bg-white py-24">
            <Decor shape="dots" className="right-0 top-0 w-48 opacity-80 text-brand-blue" />

            <div className="mx-auto max-w-6xl px-6">
                <header className="max-w-2xl">
                    <h2 className="font-display text-4xl text-brand-blue md:text-5xl">After-School Art Sessions</h2>
                    <p className="mt-4 text-lg text-neutral-700">
                        [Placeholder] Six- to eight-week series with a consistent group, a finished
                        project each week, and a showcase on the last day.
                    </p>
                </header>

                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {courseSessions.map((s) => (
                        <ClassCard key={s.id} session={s} />
                    ))}
                </div>
            </div>
        </section>
    );
}