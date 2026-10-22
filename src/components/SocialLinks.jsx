import { socials } from "../data/restaurant";

const icons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

export default function SocialLinks({ variant = "icon" }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {socials.map((item) => {
        const Icon = icons[item.label];
        const classes =
          variant === "pill"
            ? "inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm text-ink transition hover:text-accent"
            : "inline-flex rounded-full border border-white/40 p-2 text-cream transition hover:border-accent hover:text-accent";

        return (
          <li key={item.label}>
            <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} className={classes}>
              <Icon />
              {variant === "pill" ? item.label : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1Z" />
    </svg>
  );
}
