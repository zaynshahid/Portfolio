import { useState } from 'react';
import { Check, Copy, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';
import { SectionHeading } from './SectionHeading';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <SectionHeading
        label="Contact"
        title="Get in Touch"
        subtitle="Available for full-stack developer roles and web engineering projects in Lahore or remote."
      />

      <Reveal delay={100} className="rounded-[6px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <h3 className="text-2xl font-semibold text-[var(--ink)]">
          Direct Contact
        </h3>
        <p className="mt-2 text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
          Reach out directly via email or phone.
        </p>

        <div className="mt-6 grid gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
          {/* Email with Copy-to-Clipboard */}
          <Reveal delay={150} className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <Mail
                className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="font-mono-label text-[var(--ink-secondary)]">
                  Email
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all text-[15px] font-medium text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-label text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </Reveal>

          {/* Phone */}
          <Reveal delay={240} className="flex items-start gap-3">
            <Phone
              className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <div>
              <div className="font-mono-label text-[var(--ink-secondary)]">
                Phone
              </div>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="text-[15px] font-medium text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                {PROFILE.phone}
              </a>
            </div>
          </Reveal>

          {/* Location */}
          <Reveal delay={330} className="flex items-start gap-3">
            <MapPin
              className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <div>
              <div className="font-mono-label text-[var(--ink-secondary)]">
                Location
              </div>
              <div className="text-[15px] font-medium text-[var(--ink)]">
                {PROFILE.location}
              </div>
            </div>
          </Reveal>

          {/* Languages */}
          <Reveal delay={420} className="flex items-start gap-3">
            <Globe
              className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <div>
              <div className="font-mono-label text-[var(--ink-secondary)]">
                Languages
              </div>
              <div className="text-[15px] font-medium text-[var(--ink)]">
                {PROFILE.languages.join(', ')}
              </div>
            </div>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
