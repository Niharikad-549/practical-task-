import { Link } from "react-router-dom";
import Button from "../components/Button";
import FoodCard from "../components/FoodCard";
import OfferCard from "../components/OfferCard";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import { discounts, gallery, heroImage, imageSet, menu, restaurant, testimonials } from "../data/restaurant";

export default function Home() {
  const popular = menu.filter((dish) => dish.featured).slice(0, 3);
  const previewOffers = discounts.slice(0, 2);
  const previewPhotos = gallery.slice(0, 4);

  return (
    <div>
      <section className="relative min-h-[88vh]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            {...imageSet(heroImage)}
            alt=""
            sizes="100vw"
            fetchPriority="high"
            decoding="async"
            className="hero-photo absolute inset-0 h-full w-full object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
        </div>
        <div className="hero-copy relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-orange-100">Portland · Mercer Street</p>
          <h1 className="mt-4 max-w-3xl font-serif text-6xl leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            {restaurant.name}
          </h1>
          <span className="mt-6 block h-px w-16 bg-accent" />
          <p className="mt-5 max-w-md text-lg leading-8 text-white/90">{restaurant.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/menu">Explore Menu</Button>
            <Button to="/reservation" variant="inverse">
              Plan a visit
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <Reveal>
          <img
            {...imageSet(gallery[3].src)}
            alt="A finished plate on the pass"
            sizes="(min-width: 1024px) 50vw, 100vw"
            loading="lazy"
            decoding="async"
            className="h-80 w-full rounded-3xl object-cover shadow-lg ring-1 ring-ink/10 sm:h-[28rem]"
          />
        </Reveal>
        <Reveal delay={120}>
          <div>
          <SectionTitle eyebrow="The house" title="A small room, a hot oven, and plates meant to be shared">
            {restaurant.story[0]}
          </SectionTitle>
          <Button to="/about" variant="outline">
            Our story
          </Button>
          </div>
        </Reveal>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionTitle eyebrow="Popular" title="Plates guests ask for by name">
            The rest of the card moves with the market. These three stay.
          </SectionTitle>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popular.map((dish, index) => (
              <Reveal key={dish.id} delay={index * 90}>
                <FoodCard dish={dish} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle className="mb-0" eyebrow="This week" title="A reason to come in early">
            Discounts are mentioned at the table. The full list, including platters, is on the offers page.
          </SectionTitle>
          <Button to="/offers" variant="outline" className="shrink-0 self-start">
            All offers
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {previewOffers.map((offer, index) => (
            <Reveal key={offer.id} delay={index * 90}>
              <OfferCard offer={offer} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-deep/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionTitle eyebrow="Guests" title="What people remember" align="center">
            A few notes from the dining room, kept short.
          </SectionTitle>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.id} delay={index * 90}>
              <blockquote className="h-full rounded-3xl border border-ink/5 bg-white p-6 shadow-sm sm:p-7">
                <p className="font-serif text-2xl leading-snug text-ink">“{item.quote}”</p>
                <footer className="mt-6 text-sm">
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-ink-soft">{item.detail}</p>
                </footer>
              </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle className="mb-0" eyebrow="Gallery" title="The room and the pass">
            A look at the dining room before the noise picks up.
          </SectionTitle>
          <Button to="/gallery" variant="outline" className="shrink-0 self-start">
            Full gallery
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {previewPhotos.map((item, index) => (
            <Reveal key={item.src} delay={index * 70}>
              <Link to="/gallery" className="group block overflow-hidden rounded-3xl ring-1 ring-ink/10">
                <img
                  {...imageSet(item.src)}
                  alt={item.caption}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  loading="lazy"
                  decoding="async"
                  className="h-40 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-52 lg:h-64"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
