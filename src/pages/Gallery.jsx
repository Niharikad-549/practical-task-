import { X } from "lucide-react";
import { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import Reveal from "../components/Reveal";
import { gallery, imageSet } from "../data/restaurant";

export default function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <div>
      <PageBanner eyebrow="Gallery" title="Light, linen, and the pass">
        Photographs from the dining room and a few plates. Open one for a closer look.
      </PageBanner>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <Reveal key={item.caption} className={item.wide ? "sm:col-span-2" : ""} delay={(index % 3) * 70}>
              <figure className="group h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/10">
                <button type="button" className="block w-full overflow-hidden text-left" onClick={() => setActive(item)}>
                  <img
                    {...imageSet(item.src)}
                    alt={item.caption}
                    sizes={item.wide ? "(min-width: 640px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover transition duration-700 group-hover:scale-105 ${item.wide ? "h-72 sm:h-96" : "h-64 sm:h-72"}`}
                  />
                </button>
                <figcaption className="px-5 py-4 text-sm text-ink-soft">{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {active ? (
        <div
          className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setActive(null)}
        >
          <figure className="lightbox-frame relative max-h-[90vh] w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="absolute top-3 right-3 rounded-full bg-white p-2 text-ink"
              aria-label="Close photo"
              onClick={() => setActive(null)}
            >
              <X size={18} />
            </button>
            <img src={active.src} alt={active.caption} className="max-h-[80vh] w-full rounded-3xl object-contain bg-ink" />
            <figcaption className="mt-3 text-center text-sm text-cream">{active.caption}</figcaption>
          </figure>
        </div>
      ) : null}
    </div>
  );
}
