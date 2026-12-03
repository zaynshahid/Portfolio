import { useState } from 'react';
import { Database, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import Reveal from './Reveal';
import { SectionHeading } from './SectionHeading';

const ICON_MAP = {
  Layout,
  Server,
  Database,
  Wrench,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-24">
      <SectionHeading
        label="Skills"
        title="Tools & Stack"
        subtitle="Technologies I use across front-end interfaces, Node.js APIs, SQL/NoSQL databases, and build optimization."
      />

      <Reveal
        delay={120}
        role="tablist"
        aria-label="Filter skill categories"
        className="mb-8 flex flex-wrap gap-2"
      >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`cursor-pointer rounded-[5px] border px-3 py-1.5 font-mono-label transition-colors duration-150 ${
              selectedCategory === 'all'
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[#FBF9F4]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            All
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`cursor-pointer rounded-[5px] border px-3 py-1.5 font-mono-label transition-colors duration-150 ${
                selectedCategory === cat.id
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[#FBF9F4]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              {cat.title}
            </button>
          ))}
      </Reveal>

      <div
        className={`grid gap-6 ${
          visibleCategories.length === 1 ? 'max-w-2xl grid-cols-1' : 'md:grid-cols-2'
        }`}
      >
        {visibleCategories.map((category, index) => {
          const IconComponent = ICON_MAP[category.iconName] || Layout;

          return (
            <Reveal
              key={category.id}
              delay={100 + index * 100}
              className="rounded-[6px] border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-center gap-3">
                <IconComponent
                  className="h-5 w-5 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <h3 className="text-xl font-semibold text-[var(--ink)]">
                  {category.title}
                </h3>
              </div>

              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                {category.description}
              </p>

              <ul className="mt-5 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-baseline justify-between gap-4 py-2.5"
                  >
                    <span className="text-[15px] font-medium text-[var(--ink)]">
                      {skill.name}
                    </span>
                    <span className="font-mono-label text-[var(--ink-secondary)]">
                      {skill.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
