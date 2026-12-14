import type { Accent } from './types';

export type PartyPackage = {
    id: string;
    name: string;
    tagline: string;
    description: string;
    durationMinutes: number;
    /** Display string, e.g. "up to 12". Kept as text: guest policies vary. */
    guestRange: string;
    startingPriceCents: number;
    includes: string[];
    accent: Accent;
    featured?: boolean;
};

export const partyPackages: PartyPackage[] = [
    {
        id: 'splatter-party',
        name: 'Splatter Party',
        tagline: 'Paint-first, zero-stress fun',
        description: 'A guided painting session where every guest takes home their masterpiece.',
        durationMinutes: 90,
        guestRange: 'up to 12',
        startingPriceCents: 27500,
        includes: [
            'Two instructors',
            'All art supplies and smocks',
            'Take-home artwork for each guest',
            'Setup and cleanup',
        ],
        accent: 'red',
        featured: true,
    },
    {
        id: 'sculpture-studio-party',
        name: 'Sculpture Studio Party',
        tagline: 'Clay, wire, and wild ideas',
        description: 'Hands-on 3D building for guests who like to get their hands dirty.',
        durationMinutes: 120,
        guestRange: 'up to 10',
        startingPriceCents: 35000,
        includes: [
            'Two instructors',
            'Clay and sculpting tools',
            'Guest-of-honor keepsake piece',
            'Setup and cleanup',
        ],
        accent: 'blue',
    },
];