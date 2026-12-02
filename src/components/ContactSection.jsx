import { useState } from 'react';
import { Check, Copy, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSending(true);
    setError('');
    setSubmitted(false);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Portfolio message from ${name}`,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess =
        response.ok && (data.success === true || data.success === 'true');

      if (!isSuccess) {
        throw new Error(
          data.message || 'Unable to send message right now. Please try again or email directly.'
        );
      }

      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
    } catch (err) {
      setError(
        err.message || 'Could not deliver the message. Please try emailing directly.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formState.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24">
      <SectionHeading
        label="Contact"
        title="Get in Touch"
        subtitle="Available for full-stack developer roles and web engineering projects in Lahore or remote."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Details Card */}
        <div className="min-w-0 lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-[6px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--ink)]">
                Direct Contact
              </h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
                Email or call directly, or send a note using the message form.
              </p>

              <div className="mt-6 space-y-4 border-t border-[var(--border)] pt-6">
                {/* Email with Copy-to-Clipboard */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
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
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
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
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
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
                </div>

                {/* Languages */}
                <div className="flex items-start gap-3">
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
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Message Form Card */}
        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[6px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
          >
            <h3 className="text-2xl font-semibold text-[var(--ink)]">
              Send a Message
            </h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono-label mb-2 block text-[var(--ink-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formState.name}
                  onChange={handleChange}
                  disabled={isSending}
                  placeholder="Your full name"
                  className="w-full rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[15px] text-[var(--ink)] placeholder-[var(--ink-secondary)]/65 outline-none transition-colors duration-150 focus:border-[var(--accent)] disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono-label mb-2 block text-[var(--ink-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={handleChange}
                  disabled={isSending}
                  placeholder="you@example.com"
                  className="w-full rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[15px] text-[var(--ink)] placeholder-[var(--ink-secondary)]/65 outline-none transition-colors duration-150 focus:border-[var(--accent)] disabled:opacity-60"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="font-mono-label mb-2 block text-[var(--ink-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formState.message}
                onChange={handleChange}
                disabled={isSending}
                placeholder="Share project details, role information, or questions..."
                className="w-full resize-y rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[15px] text-[var(--ink)] placeholder-[var(--ink-secondary)]/65 outline-none transition-colors duration-150 focus:border-[var(--accent)] disabled:opacity-60"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[var(--accent)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--accent)]"
              >
                <span>{error}</span>
                <a
                  href={mailtoHref}
                  className="font-mono-label font-medium text-[var(--accent)] underline underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-hover)]"
                >
                  Open Mail App
                </a>
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="mt-4 rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)]"
              >
                Message sent to <strong>{PROFILE.email}</strong>. Thank you for reaching out.
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-label text-[var(--ink-secondary)]">
                To: {PROFILE.email}
              </span>

              <button
                type="submit"
                disabled={isSending}
                className="cursor-pointer rounded-[5px] bg-[var(--accent)] px-6 py-3 text-[15px] font-medium text-[#FBF9F4] transition-colors duration-150 hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
