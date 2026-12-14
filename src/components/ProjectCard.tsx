import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Code2, ExternalLink } from 'lucide-react';
import type { Project } from '../data/types';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isPending = project.status === 'pending-details';
  const visibleTech = project.technologies.slice(0, 6);
  const extraTechCount = Math.max(0, project.technologies.length - visibleTech.length);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Card interactive className="relative flex h-full flex-col justify-between overflow-hidden p-5">
        {!isPending && (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-accent opacity-60 transition-opacity duration-200 group-hover:opacity-100"
          />
        )}

        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {project.categories.slice(0, 2).map((category) => (
                <Badge key={category} variant="subtle">
                  {category}
                </Badge>
              ))}
            </div>
            {isPending && (
              <Badge variant="accent">
                <Clock className="h-3 w-3" aria-hidden="true" />
                Details coming soon
              </Badge>
            )}
          </div>

          <h3 className="font-display text-lg font-bold tracking-tight text-ink-primary transition-colors group-hover:text-gradient-accent sm:text-xl">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.summary}</p>

          {project.features.length > 0 && (
            <ul className="mt-3.5 space-y-1.5 text-xs text-ink-secondary">
              {project.features.slice(0, 2).map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-purple"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {visibleTech.length > 0 ? (
              <>
                {visibleTech.map((tech) => (
                  <Badge key={tech} variant="neutral">
                    {tech}
                  </Badge>
                ))}
                {extraTechCount > 0 && <Badge variant="subtle">+{extraTechCount}</Badge>}
              </>
            ) : (
              <span className="text-xs italic text-ink-muted">
                Tech stack &amp; details pending confirmation
              </span>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-3.5">
          <Button to={`/projects/${project.slug}`} variant="secondary" size="sm">
            View case study
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Button>

          {project.repoUrl && (
            <Button
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="sm"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              View code
            </Button>
          )}

          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="sm"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live demo
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
