import { formatPrice } from "../data/restaurant";

export default function OfferCard({ offer }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-ink/5 bg-white p-6 shadow-sm ring-1 ring-transparent transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-accent/25 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{offer.badge}</p>
      <h3 className="mt-3 font-serif text-3xl text-ink">{offer.title}</h3>
      <p className="mt-3 flex-1 leading-7 text-ink-soft">{offer.detail}</p>
      {offer.price ? (
        <p className="mt-5 flex items-baseline gap-2">
          {offer.was ? <span className="text-sm text-ink-soft line-through">{formatPrice(offer.was)}</span> : null}
          <span className="font-serif text-3xl text-ink">{formatPrice(offer.price)}</span>
        </p>
      ) : null}
      <p className="mt-4 text-sm leading-6 text-ink-soft">{offer.note}</p>
    </article>
  );
}
