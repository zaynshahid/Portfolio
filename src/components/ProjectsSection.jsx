import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          label="Projects"
          title="Selected Work"
          subtitle="Full-stack web applications and MERN architecture patterns built with React, Node.js, Express, MongoDB, and MySQL."
        />

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 inline-flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`cursor-pointer rounded-[5px] border px-3.5 py-1.5 font-mono-label transition-colors duration-150 ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[#FBF9F4]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface)]"
          >
            <div>
              {/* Real Screenshot / Architecture Preview */}
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <div className="font-mono-label text-[var(--accent)]">
                  {project.category}
                </div>

                <h3 className="mt-2 text-2xl font-semibold leading-snug text-[var(--ink)]">
                  {project.title}
                </h3>

                <p className="mt-3 text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm leading-[1.6] text-[var(--ink-secondary)]">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack in Monospace */}
                <p className="font-mono-label mt-5 text-[var(--ink-secondary)]">
                  {project.techStack.join(' · ')}
                </p>
              </div>
            </div>

            {/* Live / Code Text Links */}
            <div className="flex items-center gap-6 border-t border-[var(--border)] px-6 py-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)]"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} source code`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Code</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
