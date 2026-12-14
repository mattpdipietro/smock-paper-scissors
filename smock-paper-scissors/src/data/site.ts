export type SocialLink = { label: string; href: string };
export type GalleryItem = { src: string; alt: string; caption?: string };

export const site = {
    businessName: 'Smock Paper Scissors LLC',
    tagline: 'After school art classes for professional mess makers.',
    email: 'smockpaperscissorsart@gmail.com',
    inquiryUrl: 'https://example.com/party-inquiry', // PLACEHOLDER: Google Form / Tally / Calendly
    social: [
        { label: 'Instagram', href: 'https://www.instagram.com/smockpaperscissorsart' },
        { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61582770107869' },
    ] satisfies SocialLink[],
    instructor: {
        name: 'Maggie DiPietro',
        role: 'Founder & Lead Instructor',
        bio: "Hi mess makers! I'm Ms. Maggie and I've been a professional mess maker for almost 40 years. I have a Masters in education and spent the better part of ten years teaching high school social studies. I loved every minute of it, but just wanted to switch things up. Art has always been my personal passion and hobby. After I began volunteering teaching art at my daughter's kindergarten, I discovered how much I loved teaching art and teaching young children. Thus Smock, Paper, Scissors was born!",
        photo: '/brand/instructor.jpg',
    },
    gallery: [
        { src: '/gallery/placeholder-01.jpg', alt: 'Kids painting at a table', caption: 'Messy Makers' },
        { src: '/gallery/placeholder-02.jpg', alt: 'Finished clay sculptures', caption: 'Sculpt Studio' },
        { src: '/gallery/placeholder-03.jpg', alt: 'Birthday party table covered in paint', caption: 'Splatter Party' },
        { src: '/gallery/placeholder-04.jpg', alt: 'Printmaking tiles drying', caption: 'Pattern Lab' },
        { src: '/gallery/placeholder-05.jpg', alt: 'Kids showing off collages', caption: 'Messy Makers' },
        { src: '/gallery/placeholder-06.jpg', alt: 'Smock hanging on hook', caption: 'Studio life' },
    ] satisfies GalleryItem[],
} as const;