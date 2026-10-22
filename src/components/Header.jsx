import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { navLinks, restaurant } from "../data/restaurant";
import Button from "./Button";

export default function Header() {
  const { count } = useCart();
  const location = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === location.pathname;

  return (
    <header className="sticky top-0 z-30 border-b border-cream-deep bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
          {restaurant.name}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `nav-link text-sm transition ${isActive ? "is-active font-semibold text-accent" : "text-ink-soft hover:text-ink"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            aria-label={`Cart, ${count} items`}
            className="relative rounded-full p-2 text-ink transition hover:bg-cream-deep"
          >
            <ShoppingBag size={20} />
            <span className="absolute -top-0.5 -right-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs text-white">
              {count}
            </span>
          </Link>
          <div className="hidden sm:block">
            <Button to="/menu">View menu</Button>
          </div>
          <button
            type="button"
            className="rounded-full p-2 text-ink hover:bg-cream-deep lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenPath(open ? null : location.pathname)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-panel lg:hidden ${open ? "is-open" : ""}`}>
        <nav aria-label="Mobile" aria-hidden={!open} inert={!open}>
          <ul className="space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `block rounded-2xl px-3 py-3 text-base ${isActive ? "bg-white font-semibold text-accent" : "text-ink"}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
