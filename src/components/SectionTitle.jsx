export default function SectionTitle({ eyebrow, title, children, align = "left", className = "" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`mb-10 max-w-2xl ${alignment} ${className}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-accent align-middle" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">{title}</h2>
      {children ? <p className="mt-4 text-base leading-7 text-ink-soft sm:text-lg">{children}</p> : null}
    </div>
  );
}
