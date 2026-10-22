import { useCart } from "../context/CartContext";
import { formatPrice, imageSet } from "../data/restaurant";
import Button from "./Button";

export default function FoodCard({ dish }) {
  const { addItem } = useCart();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-accent/30">
      <div className="overflow-hidden">
        <img
          {...imageSet(dish.image)}
          alt={dish.name}
          sizes="(min-width: 1280px) 360px, (min-width: 640px) 50vw, 100vw"
          loading="lazy"
          decoding="async"
          className="h-52 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-56"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-2xl leading-tight text-ink">{dish.name}</h3>
          <p className="shrink-0 text-sm font-semibold text-accent">{formatPrice(dish.price)}</p>
        </div>
        <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">{dish.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <DietMark veg={dish.veg} />
          <Button onClick={() => addItem(dish)}>Add to cart</Button>
        </div>
      </div>
    </article>
  );
}

function DietMark({ veg }) {
  const color = veg ? "border-green-700" : "border-red-700";
  const dot = veg ? "bg-green-700" : "bg-red-700";

  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">
      <span className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${color}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      </span>
      {veg ? "Veg" : "Non-veg"}
    </span>
  );
}
