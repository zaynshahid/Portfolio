import { ArrowRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="hero" className="py-16 sm:py-24">
      <div className="max-w-3xl text-left">
        <h1 className="text-4xl font-semibold leading-[1.08] text-[var(--ink)] sm:text-5xl lg:text-[56px]">
          {PROFILE.headline}
        </h1>

        <p className="mt-4 text-lg font-medium text-[var(--accent)] sm:text-xl">
          {PROFILE.subheadline}
        </p>

        <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[var(--ink-secondary)] sm:text-[17px]">
          {PROFILE.intro}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] bg-[var(--accent)] px-6 py-3 text-[15px] font-medium text-[#FBF9F4] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="inline-flex cursor-pointer items-center rounded-[5px] border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-[15px] font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Get in Touch
          </button>

          <div className="flex items-center gap-4 pl-2">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
