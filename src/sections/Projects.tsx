import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Badge } from '../components/Badge';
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

function countForOption(option: FilterOption): number {
  if (option === 'All') return projects.length;
  if (option === 'Documented') return projects.filter((p) => p.status === 'documented').length;
  return projects.filter((p) => p.categories.includes(option)).length;
}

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
      className="border-t border-line bg-canvas-elevated py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Featured Projects"
            title="Academic & hands-on software builds"
            description="Documented builds backed by public GitHub repositories and academic research, plus upcoming repositories."
            rightSlot={<Badge variant="accent">{projects.length} featured projects</Badge>}
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-7 flex flex-wrap gap-2"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option;
              const count = countForOption(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  aria-pressed={isActive}
                  className={`relative rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-transparent text-ink-primary'
                      : 'border-line bg-surface text-ink-secondary hover:border-line-accent hover:text-ink-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-accent shadow-glow"
                    />
                  )}
                  <span className="relative z-10">
                    {option} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
