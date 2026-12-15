import type { Accent } from '../data/types';
import { site } from '../data/site';
import type { PartyPackage } from '../data/parties';

export const accentClasses: Record<Accent, { bg: string; text: string; border: string }> = {
    blue: { bg: 'bg-brand-blue', text: 'text-brand-blue', border: 'border-brand-blue' },
    red: { bg: 'bg-brand-red', text: 'text-brand-red', border: 'border-brand-red' },
    yellow: { bg: 'bg-brand-yellow', text: 'text-brand-ink', border: 'border-brand-yellow' },
};

export function formatPrice(cents: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(cents / 100);
}

/** "Jan 12 – Feb 16". Parses at noon local to avoid DST/timezone off-by-one. */
export function formatSessionDates(startDate: string, weeks: number): string {
    const start = new Date(`${startDate}T12:00:00`);
    const end = new Date(start);
    end.setDate(start.getDate() + (weeks - 1) * 7);
    const fmt = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${fmt(start)} – ${fmt(end)}`;
}

/** Inquiry link carrying the selected package. Works for any form that reads query params. */
export function inquiryHref(pkg: PartyPackage): string {
    const url = new URL(site.inquiryUrl);
    url.searchParams.set('package', pkg.id);
    return url.toString();
}