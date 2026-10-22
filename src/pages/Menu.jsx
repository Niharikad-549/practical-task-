import { useMemo, useState } from "react";
import FoodCard from "../components/FoodCard";
import PageBanner from "../components/PageBanner";
import Reveal from "../components/Reveal";
import { menu } from "../data/restaurant";
import { filterMenu } from "../lib/cart";

export default function Menu() {
  const categories = useMemo(() => ["All", ...new Set(menu.map((dish) => dish.category))], []);
  const [category, setCategory] = useState("All");
  const [diet, setDiet] = useState("All");
  const [search, setSearch] = useState("");
  const visible = filterMenu(menu, { category, search, diet });
  const diets = ["All", "Veg", "Non-veg"];

  return (
    <div>
      <PageBanner eyebrow="Menu" title="What we are cooking">
        Green marks a vegetarian plate. Red marks meat or fish. Prices are for the dining room.
      </PageBanner>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <label className="mb-6 block max-w-md">
          <span className="sr-only">Search dishes</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search dishes"
            className="w-full rounded-full border border-ink/10 bg-white px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-accent"
          />
        </label>
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
          {categories.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  active ? "bg-accent text-white" : "bg-white text-ink ring-1 ring-ink/10 hover:text-accent"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Veg or non-veg">
          {diets.map((item) => {
            const active = item === diet;
            const activeClass = item === "Veg" ? "bg-green-700 text-white" : item === "Non-veg" ? "bg-red-700 text-white" : "bg-accent text-white";
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDiet(item)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  active ? activeClass : "bg-white text-ink ring-1 ring-ink/10 hover:text-accent"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <p className="text-ink-soft">No dishes match those filters.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((dish, index) => (
              <Reveal key={dish.id} delay={(index % 3) * 80}>
                <FoodCard dish={dish} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
