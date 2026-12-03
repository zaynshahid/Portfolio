import Reveal from './Reveal';

export function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl text-left">
      <Reveal as="p" delay={0} className="font-mono-label uppercase tracking-[0.14em] text-[var(--accent)]">
        {label}
      </Reveal>
      <Reveal as="h2" delay={90} className="mt-2 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
        {title}
      </Reveal>
      {subtitle && (
        <Reveal as="p" delay={180} className="mt-3 text-[16px] leading-[1.6] text-[var(--ink-secondary)] sm:text-[17px]">
          {subtitle}
        </Reveal>
      )}
    </div>
  );
}
