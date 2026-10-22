import { Link } from "react-router-dom";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-deep",
  outline: "border border-ink/20 bg-white text-ink hover:border-accent hover:text-accent",
  inverse: "border border-white/80 text-white hover:bg-white/10",
  light: "bg-white text-ink hover:bg-cream",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  to,
  ...props
}) {
  const classes = `inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition duration-200 hover:-translate-y-px active:translate-y-0 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
