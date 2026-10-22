import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { navLinks, restaurant } from "../data/restaurant";
import SocialLinks from "./SocialLinks";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-accent/40 bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8 lg:py-16">
        <div className="md:col-span-2 lg:col-span-1">
          <p className="font-serif text-3xl text-white">{restaurant.name}</p>
          <p className="mt-4 max-w-xs leading-7 text-cream/75">{restaurant.tagline}</p>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Visit</p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-cream/80">
            <li className="flex gap-2">
              <MapPin size={16} className="mt-1 shrink-0 text-accent" />
              {restaurant.address}
            </li>
            <li>
              <a href={restaurant.phoneHref} className="flex gap-2 hover:text-white">
                <Phone size={16} className="mt-1 shrink-0 text-accent" />
                {restaurant.phone}
              </a>
            </li>
            <li>
              <a href={restaurant.emailHref} className="flex gap-2 break-all hover:text-white">
                <Mail size={16} className="mt-1 shrink-0 text-accent" />
                {restaurant.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <Clock size={14} />
            Hours
          </p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {restaurant.hours.map((row) => (
              <li key={row.days} className="leading-6">
                <p>{row.days}</p>
                <p className="text-cream/60">{row.time}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Explore</p>
          <nav className="mt-4 grid grid-cols-2 gap-2 text-sm lg:grid-cols-1" aria-label="Footer">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="text-cream/80 hover:text-white">
                {link.label}
              </Link>
            ))}
            <Link to="/cart" className="text-cream/80 hover:text-white">
              Cart
            </Link>
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-cream/55 sm:px-6 lg:px-8">
          © {year} {restaurant.name}. A front-end demo.
        </p>
      </div>
    </footer>
  );
}
