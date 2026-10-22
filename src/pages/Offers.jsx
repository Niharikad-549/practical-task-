import OfferCard from "../components/OfferCard";
import PageBanner from "../components/PageBanner";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import { combos, discounts } from "../data/restaurant";

export default function Offers() {
  return (
    <div>
      <PageBanner eyebrow="Offers" title="Discounts and platters for the table">
        Show the offer to your server. Nothing here is a code, and the kitchen can retire a platter when it sells out.
      </PageBanner>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle eyebrow="Discounts" title="A little off, if you ask">
          These apply in the dining room. They do not stack with a combo.
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {discounts.map((offer, index) => (
            <Reveal key={offer.id} delay={index * 80}>
              <OfferCard offer={offer} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionTitle eyebrow="Combos" title="Built for two, or for the whole table">
            Each platter has a set price. The crossed-out number is what the plates would cost on their own.
          </SectionTitle>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {combos.map((offer, index) => (
              <Reveal key={offer.id} delay={index * 80}>
                <OfferCard offer={offer} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
