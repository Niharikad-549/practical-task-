export default function PageBanner({ eyebrow, title, children }) {
  return (
    <section className="border-b border-cream-deep bg-cream-deep/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-accent align-middle" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-tight text-ink sm:text-6xl">{title}</h1>
        {children ? <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{children}</p> : null}
      </div>
    </section>
  );
}
