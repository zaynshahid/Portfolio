import { ArrowRight } from 'lucide-react';
import { LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';
import { scrollToSection } from '../hooks/usePortfolioHooks';
import BlobButton from './BlobButton';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section id="hero" className="py-16 sm:py-24">
      <div className="max-w-3xl text-left">
        <Reveal
          as="h1"
          delay={0}
          className="text-4xl font-semibold leading-[1.08] text-[var(--ink)] sm:text-5xl lg:text-[56px]"
        >
          {PROFILE.headline}
        </Reveal>

        <Reveal
          as="p"
          delay={100}
          className="mt-4 text-lg font-medium text-[var(--accent)] sm:text-xl"
        >
          {PROFILE.subheadline}
        </Reveal>

        <Reveal
          as="p"
          delay={200}
          className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[var(--ink-secondary)] sm:text-[17px]"
        >
          {PROFILE.intro}
        </Reveal>

        <Reveal delay={300} className="mt-8 flex flex-wrap items-center gap-4">
          <BlobButton
            onClick={() => scrollToSection('projects')}
            variant="primary"
            size="md"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </BlobButton>

          <BlobButton
            onClick={() => scrollToSection('contact')}
            variant="secondary"
            size="md"
          >
            Get in Touch
          </BlobButton>

          <div className="flex items-center gap-4 pl-2">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
            >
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
        </Reveal>
      </div>
    </section>
  );
}
