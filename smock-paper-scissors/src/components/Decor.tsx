import blob1 from '../assets/decor/blob1.svg?raw';
import blob2 from '../assets/decor/blob2.svg?raw';
import blob3 from '../assets/decor/blob3.svg?raw';
import blob4 from '../assets/decor/blob4.svg?raw';
import squiggle from '../assets/decor/squiggle.svg?raw';
import starburst from '../assets/decor/starburst.svg?raw';
import dots from '../assets/decor/dots.svg?raw';

const shapes = { blob1, blob2, blob3, blob4, squiggle, starburst, dots } as const;
export type DecorShape = keyof typeof shapes;

/** Multi-color artwork, served as-is from /public/brand. */
export const brandArt = {
    logo: '/brand/logo.svg',
    logoTagline: '/brand/logo-tagline.svg',
    scissors: '/brand/scissors.svg',
    smock: '/brand/smock.svg',
} as const;

type Props = { shape: DecorShape; className?: string };

/**
 * Inline monochrome decoration. Color comes from a `text-*` class (the SVG uses currentColor).
 * Parent must be `relative overflow-hidden` or `isolate`.
 */
export function Decor({ shape, className = '' }: Props) {
    return (
        <span
            aria-hidden="true"
            className={`pointer-events-none absolute select-none [&>svg]:h-auto [&>svg]:w-full [&>svg]:overflow-visible ${className}`}
            dangerouslySetInnerHTML={{ __html: shapes[shape] }}
        />
    );
}