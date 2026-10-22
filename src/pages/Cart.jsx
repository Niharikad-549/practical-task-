import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button";
import PageBanner from "../components/PageBanner";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/restaurant";
import { checkoutErrors, orderReference } from "../lib/cart";

const emptyForm = { name: "", phone: "", address: "", notes: "" };

export default function Cart() {
  const { items, updateQty, removeItem, clear, subtotal, total, count } = useCart();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = checkoutErrors(form);
    if (items.length === 0) nextErrors.cart = "Add a dish before checkout.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setOrder({
      reference: orderReference(),
      name: form.name.trim(),
      address: form.address.trim(),
      notes: form.notes.trim(),
      count,
      total,
    });
    setForm(emptyForm);
    clear();
  }

  if (order) {
    return (
      <div>
        <PageBanner eyebrow="Order received" title={`Thanks, ${order.name}`}>
          Reference {order.reference}. This demo does not take payment or send the order to a kitchen.
        </PageBanner>
        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <p className="text-lg text-ink">
            {order.count} {order.count === 1 ? "item" : "items"} · {formatPrice(order.total)}
          </p>
          <p className="mt-2 text-ink-soft">Deliver to {order.address}</p>
          {order.notes ? <p className="mt-2 text-ink-soft">Note: {order.notes}</p> : null}
          <Button to="/menu" className="mt-8">
            Back to the menu
          </Button>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageBanner eyebrow="Cart" title="Your order">
        Subtotal and total match the dishes in the cart. Checkout stays in this browser.
      </PageBanner>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="rounded-3xl bg-white p-8 ring-1 ring-ink/5">
            <p className="text-ink-soft">Your cart is empty.</p>
            <Button to="/menu" className="mt-6">
              Browse the menu
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="rounded-3xl bg-white p-4 ring-1 ring-ink/5 sm:p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-ink">{item.name}</p>
                      <p className="text-sm text-ink-soft">{formatPrice(item.price)} each</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        className="rounded-full border border-ink/15 p-2"
                        aria-label={`Decrease ${item.name}`}
                        onClick={() => updateQty(item.id, item.qty - 1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center text-sm">{item.qty}</span>
                      <button
                        type="button"
                        className="rounded-full border border-ink/15 p-2"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => updateQty(item.id, item.qty + 1)}
                      >
                        <Plus size={14} />
                      </button>
                      <p className="min-w-16 text-right text-sm font-medium whitespace-nowrap">{formatPrice(item.price * item.qty)}</p>
                      <button
                        type="button"
                        className="rounded-full p-2 text-ink-soft hover:text-red-700"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <form onSubmit={handleSubmit} className="h-fit rounded-3xl bg-white p-6 ring-1 ring-ink/5" noValidate>
              <p className="flex items-baseline justify-between text-ink-soft">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </p>
              <p className="mt-2 flex items-baseline justify-between">
                <span className="text-ink-soft">Total</span>
                <span className="font-serif text-3xl text-ink">{formatPrice(total)}</span>
              </p>
              <p className="mt-2 text-sm text-ink-soft">No tax or delivery fee in this demo, so the total equals the subtotal.</p>

              <Field label="Name" name="name" value={form.name} error={errors.name} onChange={updateField} autoComplete="name" />
              <Field label="Phone" name="phone" value={form.phone} error={errors.phone} onChange={updateField} autoComplete="tel" />
              <Field label="Address" name="address" value={form.address} error={errors.address} onChange={updateField} autoComplete="street-address" />
              <label className="mt-4 block text-sm font-medium" htmlFor="notes">
                Notes <span className="font-normal text-ink-soft">(optional)</span>
                <textarea
                  id="notes"
                  name="notes"
                  value={form.notes}
                  onChange={updateField}
                  rows={3}
                  className="mt-1 w-full rounded-2xl border border-ink/15 px-3 py-2"
                />
              </label>
              {errors.cart ? <p className="mt-3 text-sm text-red-700">{errors.cart}</p> : null}
              <Button type="submit" className="mt-6 w-full">
                Place demo order
              </Button>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}

function Field({ label, name, value, error, onChange, autoComplete }) {
  return (
    <label className="mt-4 block text-sm font-medium" htmlFor={name}>
      {label}
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        className="mt-1 w-full rounded-2xl border border-ink/15 px-3 py-2"
      />
      {error ? <span className="mt-1 block font-normal text-red-700">{error}</span> : null}
    </label>
  );
}
