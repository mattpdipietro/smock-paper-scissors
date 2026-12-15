import type { Accent, SessionStatus, Weekday } from './types';

export type CourseSession = {
  id: string;
  title: string;
  blurb: string;
  ageMin: number;
  ageMax: number;
  weeks: 6 | 7 | 8;
  /** First session date, YYYY-MM-DD. Local date; no timezone math. */
  startDate: string;
  weekday: Weekday;
  startTime: string; // "3:30 PM"
  endTime: string;   // "4:30 PM"
  location: string;
  /** Integer cents to avoid float drift. */
  priceCents: number;
  capacity: number;
  /** Stripe Payment Link. null = not yet live; button renders disabled. */
  registrationUrl: string | null;
  status: SessionStatus;
  accent: Accent;
};

export const courseSessions: CourseSession[] = [
  {
    id: 'primary-picassos-2026-fall',
    title: 'Primary Picassos',
    blurb: 'We focus on experimentation and play in this class! When students are encouraged to focus on the process of art making over the final product, their self-confidence and imaginations soar! This age-group benefits from classes that build hand-eye coordination, hand strength and curiosity. While we value the process above all else, these kiddos never cease to surprise us with all the beautiful pieces they create.',
    ageMin: 3,
    ageMax: 5,
    weeks: 8,
    startDate: '2027-01-12',
    weekday: 'Tuesday',
    startTime: '2:45 PM',
    endTime: '3:30 PM',
    location: '[Studio address]',
    priceCents: 24000,
    capacity: 12,
    registrationUrl: 'https://buy.stripe.com/REPLACE_MESSY_MAKERS',
    status: 'open',
    accent: 'red',
  },
  {
    id: 'elementary-eschers-2026-fall',
    title: 'Elementary Eschers',
    blurb: 'We focus on self-expression and skill building in this class! Creating an atmosphere where students feel confident practicing new skills while being given freedom over creative choices is the name of the game. This age-group benefits from the challenge of multi-step projects and big ideas without getting too bogged down in rigid rules. These kiddos crave structure and independence and this class meets them right in the middle!',
    ageMin: 6,
    ageMax: 11,
    weeks: 8,
    startDate: '2027-01-14',
    weekday: 'Thursday',
    startTime: '3:00 PM',
    endTime: '4:30 PM',
    location: '[Studio address]',
    priceCents: 32000,
    capacity: 10,
    registrationUrl: 'https://buy.stripe.com/REPLACE_PATTERN_LAB',
    status: 'waitlist',
    accent: 'blue',
  }
];