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

  return (
    <Card interactive className="flex h-full flex-col justify-between p-6">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((category) => (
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

        <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary">
          {project.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{project.summary}</p>

        {project.features.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-xs text-ink-secondary">
            {project.features.slice(0, 3).map((feature) => (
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

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.length > 0 ? (
            project.technologies.map((tech) => (
              <Badge key={tech} variant="neutral">
                {tech}
              </Badge>
            ))
          ) : (
            <span className="text-xs italic text-ink-muted">
              Tech stack &amp; details pending confirmation
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-4">
        <Button to={`/projects/${project.slug}`} variant="secondary" size="sm">
          View case study
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
  );
}
