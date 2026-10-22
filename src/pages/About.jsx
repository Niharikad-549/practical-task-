import PageBanner from "../components/PageBanner";
import { aboutImages, restaurant } from "../data/restaurant";

export default function About() {
  return (
    <div>
      <PageBanner eyebrow="About" title="Twelve tables and a wood oven">
        Saffron Table is a neighborhood dining room on Mercer Street. The cooking is simple, the fire does a lot of the work, and the list changes when the market does.
      </PageBanner>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
        <div className="space-y-5 text-lg leading-8 text-ink-soft">
          {restaurant.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Monday the dining room stays dark. The rest of the week we seat from early evening until the last table. Walk-ins are welcome at the counter when a seat is open.
          </p>
        </div>
        <img
          src={aboutImages[0].src}
          alt={aboutImages[0].caption}
          loading="lazy"
          decoding="async"
          className="h-80 w-full rounded-3xl object-cover shadow-lg ring-1 ring-ink/10 lg:h-full"
        />
      </section>

      <section className="bg-white/70">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
          <article className="rounded-3xl bg-cream p-7 ring-1 ring-ink/5 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Mission</p>
            <h2 className="mt-3 font-serif text-4xl text-ink">Why we open the doors</h2>
            <p className="mt-4 text-lg leading-8 text-ink-soft">{restaurant.mission}</p>
          </article>
          <article className="rounded-3xl bg-ink p-7 text-cream sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Vision</p>
            <h2 className="mt-3 font-serif text-4xl text-white">Where we are headed</h2>
            <p className="mt-4 text-lg leading-8 text-cream/75">{restaurant.vision}</p>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-4 md:grid-cols-3">
          {aboutImages.map((image) => (
            <figure key={image.caption} className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <img src={image.src} alt={image.caption} className="h-64 w-full object-cover" />
              <figcaption className="px-5 py-4 text-sm text-ink-soft">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
