import { useState } from "react";
import Button from "../components/Button";
import PageBanner from "../components/PageBanner";
import { restaurant } from "../data/restaurant";
import { isoDate, reservationErrors } from "../lib/forms";

const emptyForm = { name: "", date: "", time: "", guests: "" };
const today = isoDate(new Date());

export default function Reservation() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(null);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = reservationErrors(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSaved({ ...form, name: form.name.trim() });
    setForm(emptyForm);
  }

  return (
    <div>
      <PageBanner eyebrow="Reservations" title="Book a table">
        Parties of one to six can request a table here. Larger groups should call {restaurant.phone}. This form is not sent anywhere.
      </PageBanner>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {saved ? (
          <div className="rounded-3xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
            <h2 className="font-serif text-3xl text-ink">Request noted</h2>
            <p className="mt-3 leading-7 text-ink-soft">
              {saved.name}, a table for {saved.guests} on {saved.date} at {saved.time} stays on this page only.
            </p>
            <Button className="mt-6" onClick={() => setSaved(null)}>
              Make another request
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
            <Field label="Name" name="name" value={form.name} error={errors.name} onChange={updateField} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Date" name="date" type="date" min={today} value={form.date} error={errors.date} onChange={updateField} />
              <Field label="Time" name="time" type="time" value={form.time} error={errors.time} onChange={updateField} />
            </div>
            <label className="mt-4 block text-sm font-medium" htmlFor="guests">
              Guests
              <select
                id="guests"
                name="guests"
                value={form.guests}
                onChange={updateField}
                aria-invalid={Boolean(errors.guests)}
                className="mt-1 w-full rounded-2xl border border-ink/15 bg-white px-3 py-2"
              >
                <option value="">Select</option>
                {["1", "2", "3", "4", "5", "6"].map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
              {errors.guests ? <span className="mt-1 block font-normal text-red-700">{errors.guests}</span> : null}
            </label>
            <Button type="submit" className="mt-6">
              Request a table
            </Button>
          </form>
        )}
      </section>
    </div>
  );
}

function Field({ label, name, value, error, onChange, type = "text", min }) {
  return (
    <label className="mt-4 block text-sm font-medium" htmlFor={name}>
      {label}
      <input
        id={name}
        name={name}
        type={type}
        min={min}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className="mt-1 w-full rounded-2xl border border-ink/15 px-3 py-2"
      />
      {error ? <span className="mt-1 block font-normal text-red-700">{error}</span> : null}
    </label>
  );
}
