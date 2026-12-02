import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10">
      <div className="mx-auto flex max-w-[1100px] flex-col items-start justify-between gap-6 px-6 sm:px-8 md:flex-row md:items-center">
        <div>
          <p className="font-serif-display text-lg font-semibold text-[var(--ink)]">
            {PROFILE.name}
          </p>
          <p className="mt-1 font-mono-label text-[var(--ink-secondary)]">
            &copy; {CURRENT_YEAR} {PROFILE.name} · {PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
