import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button";
import PageBanner from "../components/PageBanner";
import SocialLinks from "../components/SocialLinks";
import { restaurant } from "../data/restaurant";
import { contactErrors } from "../lib/forms";

const emptyForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = contactErrors(form);
    setErrors(nextErrors);
    setSent(Object.keys(nextErrors).length === 0);
    if (Object.keys(nextErrors).length === 0) setForm(emptyForm);
  }
  return (
    <div>
      <PageBanner eyebrow="Contact" title="Call, write, or walk over">
        Questions about a large party are easiest by phone in the afternoon, before service starts.
      </PageBanner>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-8">
          <ul className="space-y-5">
            <Detail icon={MapPin} label="Address" value={restaurant.address} />
            <Detail icon={Phone} label="Phone" value={restaurant.phone} href={restaurant.phoneHref} />
            <Detail icon={Mail} label="Email" value={restaurant.email} href={restaurant.emailHref} />
          </ul>

          <div className="mt-8">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <Clock size={14} />
              Hours
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {restaurant.hours.map((row) => (
                <li key={row.days} className="flex justify-between gap-4 border-b border-cream-deep py-2">
                  <span>{row.days}</span>
                  <span className="text-ink-soft">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={restaurant.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent-deep"
            >
              <Phone size={16} />
              Call the restaurant
            </a>
            <a
              href={restaurant.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>

          <div className="mt-8">
            <SocialLinks variant="pill" />
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-3xl bg-cream-deep shadow-sm ring-1 ring-ink/5">
          <iframe
            title="Map showing Saffron Table on Mercer Street"
            src={restaurant.mapEmbed}
            className="h-80 w-full flex-1 border-0 sm:h-96 lg:min-h-[28rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={restaurant.directionsHref}
            target="_blank"
            rel="noreferrer"
            className="block px-5 py-4 text-sm font-medium text-accent hover:text-accent-deep"
          >
            Get directions
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
          <h2 className="font-serif text-3xl text-ink">Send a note</h2>
          <p className="mt-2 text-sm text-ink-soft">The message stays on this page. It is not emailed.</p>
          <Field label="Name" name="name" value={form.name} error={errors.name} onChange={updateField} />
          <Field label="Email" name="email" type="email" value={form.email} error={errors.email} onChange={updateField} />
          <label className="mt-4 block text-sm font-medium" htmlFor="message">
            Message
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={updateField}
              rows={4}
              aria-invalid={Boolean(errors.message)}
              className="mt-1 w-full rounded-2xl border border-ink/15 px-3 py-2"
            />
            {errors.message ? <span className="mt-1 block font-normal text-red-700">{errors.message}</span> : null}
          </label>
          {sent ? <p className="mt-4 text-sm text-emerald-800">Message noted. Nothing was sent.</p> : null}
          <Button type="submit" className="mt-6">
            Send message
          </Button>
        </form>
      </section>
    </div>
  );
}

function Field({ label, name, value, error, onChange, type = "text" }) {
  return (
    <label className="mt-4 block text-sm font-medium" htmlFor={name}>
      {label}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className="mt-1 w-full rounded-2xl border border-ink/15 px-3 py-2"
      />
      {error ? <span className="mt-1 block font-normal text-red-700">{error}</span> : null}
    </label>
  );
}

function Detail({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">{label}</p>
      <p className="mt-1 text-lg break-words text-ink">{value}</p>
    </>
  );

  return (
    <li className="flex gap-3">
      <Icon size={18} className="mt-1 shrink-0 text-accent" />
      {href ? (
        <a href={href} className="hover:text-accent">
          {content}
        </a>
      ) : (
        <div>{content}</div>
      )}
    </li>
  );
}
