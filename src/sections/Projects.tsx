import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { projects } from '../data/projects';
import type { ProjectCategory } from '../data/types';

type FilterOption = 'All' | 'Documented' | ProjectCategory;

const filterOptions: FilterOption[] = [
  'All',
  'Documented',
  'Web & Full-Stack',
  'AI & ML',
  'Mobile / PWA',
  'Research',
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    if (activeFilter === 'Documented') {
      return projects.filter((project) => project.status === 'documented');
    }
    return projects.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-line bg-canvas-elevated py-24 lg:py-32"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Featured Projects"
            title="Academic & hands-on software builds"
            description="Three documented case studies with verified technology stacks alongside upcoming project entries awaiting confirmed details and repository links."
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-transparent bg-gradient-accent text-ink-primary shadow-glow'
                      : 'border-line bg-surface text-ink-secondary hover:border-line-accent hover:text-ink-primary'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
