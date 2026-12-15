import { site } from '../data/site';
import { Decor } from './Decor';

export function About() {
    const { instructor, gallery } = site;
    return (
        <section id="about" className="relative overflow-x-clip bg-white py-24">
            <Decor shape="starburst" className="right-12 top-10 w-20 text-brand-yellow" />

            <div className="mx-auto max-w-6xl px-6">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div className="relative">
                        <div className="aspect-square w-full max-w-sm overflow-hidden rounded-full bg-brand-lt-blue">
                            <img
                                src={instructor.photo}
                                alt={instructor.name}
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <Decor shape="blob4" className="-bottom-6 -right-4 w-40 text-brand-yellow" />
                    </div>
                    <div>
                        <h2 className="font-display text-4xl text-brand-blue md:text-5xl">Meet the Head Mess Maker!</h2>
                        <p className="mt-2 font-bold text-brand-red">{instructor.name}, {instructor.role}</p>
                        <p className="mt-4 text-lg text-neutral-700">{instructor.bio}</p>
                    </div>
                </div>

                <div className="mt-24">
                    <h2 className="font-display text-4xl md:text-5xl">From the studio</h2>
                    <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
                        {gallery.map((item) => (
                            <figure key={item.src} className="group relative overflow-hidden rounded-2xl bg-brand-lt-blue">
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    loading="lazy"
                                    className="aspect-square w-full object-cover transition group-hover:scale-105"
                                />
                                {item.caption && (
                                    <figcaption className="absolute bottom-2 left-2 rounded-full bg-white px-3 py-1 text-sm font-bold">
                                        {item.caption}
                                    </figcaption>
                                )}
                            </figure>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}