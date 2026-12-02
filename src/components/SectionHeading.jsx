export function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl text-left">
      <p className="font-mono-label uppercase tracking-[0.14em] text-[var(--accent)]">
        {label}
      </p>
      <h2 className="mt-2 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[16px] leading-[1.6] text-[var(--ink-secondary)] sm:text-[17px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
