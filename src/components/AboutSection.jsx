import { useState } from 'react';
import { Briefcase, GraduationCap, Languages, MapPin } from 'lucide-react';
import { PROFILE, TIMELINE_ITEMS } from '../data/portfolioData';
import Reveal from './Reveal';
import { SectionHeading } from './SectionHeading';

const TIMELINE_TABS = ['All', 'Experience', 'Education'];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredTimeline =
    activeTab === 'All'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.type === activeTab);

  return (
    <section id="about" className="py-16 sm:py-24">
      <SectionHeading
        label="About"
        title="About Me & Experience"
        subtitle="Computer Science graduate with six months of production internship experience across React front ends and Express APIs."
      />

      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left: Portrait & Plain Narrative */}
        <Reveal delay={100} className="min-w-0 lg:col-span-5">
          <div className="rounded-[6px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.portraitUrl}
                alt="Zain Shahid"
                className="h-24 w-24 shrink-0 rounded-[6px] border border-[var(--border)] object-cover object-top"
                loading="lazy"
              />
              <div>
                <h3 className="text-xl font-semibold text-[var(--ink)]">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Full Stack Web Developer
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-6">
              <div>
                <div className="font-mono-label flex items-center gap-1.5 text-[var(--ink-secondary)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Location</span>
                </div>
                <div className="mt-1 text-sm font-medium text-[var(--ink)]">
                  {PROFILE.location}
                </div>
              </div>
              <div>
                <div className="font-mono-label flex items-center gap-1.5 text-[var(--ink-secondary)]">
                  <Languages className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Languages</span>
                </div>
                <div className="mt-1 text-sm font-medium text-[var(--ink)]">
                  {PROFILE.languages.join(', ')}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Tabbed Vertical Timeline */}
        <div className="min-w-0 lg:col-span-7">
          <Reveal delay={180} className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-xl font-semibold text-[var(--ink)]">
              Experience &amp; Education
            </h3>

            <div
              role="tablist"
              aria-label="Filter experience and education timeline"
              className="inline-flex rounded-[5px] border border-[var(--border)] bg-[var(--surface)] p-1"
            >
              {TIMELINE_TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab)}
                    className={`cursor-pointer rounded-[4px] px-3 py-1.5 font-mono-label transition-colors duration-150 ${
                      active
                        ? 'bg-[var(--accent)] text-[#FBF9F4]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="relative space-y-6 border-l border-[var(--border)] pl-6 sm:pl-8">
            {filteredTimeline.map((item, index) => {
              const isExperience = item.type === 'Experience';
              return (
                <Reveal
                  as="article"
                  key={item.id}
                  delay={100 + index * 100}
                  className="relative rounded-[6px] border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[31px] flex h-5 w-5 items-center justify-center rounded-full border bg-[var(--bg)] sm:-left-[39px] ${
                      isExperience
                        ? 'border-[var(--accent)] text-[var(--accent)]'
                        : 'border-[var(--border)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {isExperience ? (
                      <Briefcase className="h-3 w-3" />
                    ) : (
                      <GraduationCap className="h-3 w-3" />
                    )}
                  </span>

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-mono-label uppercase tracking-wider text-[var(--accent)]">
                        {item.type}
                      </span>
                      <h4 className="font-serif-display mt-1 text-xl font-semibold text-[var(--ink)]">
                        {item.title}
                      </h4>
                      <p className="text-sm font-medium text-[var(--ink-secondary)]">
                        {item.organization}
                      </p>
                    </div>

                    <span className="font-mono-label text-[var(--ink-secondary)]">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
