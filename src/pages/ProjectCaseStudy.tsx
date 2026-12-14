import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  FlaskConical,
  Layers,
} from 'lucide-react';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import NotFound from './NotFound';

export default function ProjectCaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return <NotFound />;
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];
  const isPending = project.status === 'pending-details';

  return (
    <>
      <SeoHead
        title={`${project.name} — Case Study | ${profile.name}`}
        description={project.summary}
      />

      <article className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Button to="/#projects" variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all projects
            </Button>
          </div>

          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {project.categories.map((category) => (
                <Badge key={category} variant="subtle">
                  {category}
                </Badge>
              ))}
              {isPending && (
                <Badge variant="accent">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  Details coming soon
                </Badge>
              )}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{project.summary}</p>

            {(project.repoUrl || project.liveUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.repoUrl && (
                  <Button
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    View source code
                  </Button>
                )}
                {project.liveUrl && (
                  <Button
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Open live demo
                  </Button>
                )}
              </div>
            )}
          </motion.header>

          {project.caseStudy ? (
            <div className="mt-12 space-y-10">
              {project.caseStudy.researchNote && (
                <Reveal>
                  <div className="rounded-card border border-line-accent bg-surface p-5">
                    <div className="flex items-start gap-3">
                      <FlaskConical
                        className="mt-0.5 h-5 w-5 shrink-0 text-accent-purple"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-primary">
                          Academic Research Metric Note
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                          {project.caseStudy.researchNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )}

              <StaggerContainer className="grid gap-6 lg:grid-cols-3">
                <StaggerItem>
                  <Card interactive className="h-full p-6">
                    <h2 className="font-display text-lg font-bold text-ink-primary">Overview</h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {project.caseStudy.overview}
                    </p>
                  </Card>
                </StaggerItem>

                <StaggerItem>
                  <Card interactive className="h-full p-6">
                    <h2 className="font-display text-lg font-bold text-ink-primary">Problem</h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {project.caseStudy.problem}
                    </p>
                  </Card>
                </StaggerItem>

                <StaggerItem>
                  <Card interactive className="h-full p-6">
                    <h2 className="font-display text-lg font-bold text-ink-primary">Approach</h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {project.caseStudy.approach}
                    </p>
                  </Card>
                </StaggerItem>
              </StaggerContainer>

              <Reveal>
                <Card className="p-6 sm:p-8">
                  <div className="mb-6 flex items-center gap-2.5">
                    <Layers className="h-5 w-5 text-accent-violet" aria-hidden="true" />
                    <h2 className="font-display text-xl font-bold text-ink-primary">
                      Architecture Overview
                    </h2>
                  </div>

                  <StaggerContainer className="grid gap-4 md:grid-cols-3">
                    {project.caseStudy.architectureFlow.map((stage, idx) => (
                      <StaggerItem key={stage.label}>
                        <div className="relative h-full rounded-xl border border-line bg-canvas-elevated p-5 transition-colors hover:border-line-accent">
                          <span className="font-mono text-xs font-semibold text-accent-purple">
                            0{idx + 1}
                          </span>
                          <h3 className="mt-2 font-display text-base font-bold text-ink-primary">
                            {stage.label}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                            {stage.detail}
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </Card>
              </Reveal>

              <div className="grid gap-6 lg:grid-cols-2">
                <Reveal>
                  <Card className="h-full p-6">
                    <h2 className="font-display text-lg font-bold text-ink-primary">
                      Implemented Features
                    </h2>
                    <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-status-success"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>

                <Reveal delay={0.08}>
                  <Card className="h-full p-6">
                    <h2 className="font-display text-lg font-bold text-ink-primary">
                      Technologies Used
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="accent">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <p className="mt-6 text-xs text-ink-muted">
                      {project.repoUrl || project.liveUrl
                        ? 'Verified project links are displayed above.'
                        : 'Repository and live deployment URLs are omitted until confirmed for this project.'}
                    </p>
                  </Card>
                </Reveal>
              </div>

              {project.caseStudy.screenshots && project.caseStudy.screenshots.length > 0 ? (
                <section aria-labelledby="screenshots-heading">
                  <h2
                    id="screenshots-heading"
                    className="mb-4 font-display text-xl font-bold text-ink-primary"
                  >
                    Screenshots
                  </h2>
                  <div className="grid gap-6 md:grid-cols-2">
                    {project.caseStudy.screenshots.map((shot) => (
                      <Card key={shot.src} className="overflow-hidden p-3">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          width={1200}
                          height={675}
                          loading="lazy"
                          className="w-full rounded-lg object-cover"
                        />
                        {shot.caption && (
                          <p className="mt-2 px-1 text-xs text-ink-muted">{shot.caption}</p>
                        )}
                      </Card>
                    ))}
                  </div>
                </section>
              ) : (
                <Card className="p-6">
                  <h2 className="font-display text-base font-bold text-ink-primary">Screenshots</h2>
                  <p className="mt-2 text-sm text-ink-muted">
                    Project screenshots have not been added yet and will appear here once supplied.
                  </p>
                </Card>
              )}
            </div>
          ) : (
            <div className="mt-12 space-y-6">
              <Reveal>
                <Card className="p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold text-ink-primary">
                    Case Study Details Pending Confirmation
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                    {project.pendingNote ??
                      'Detailed problem framing, architecture notes, feature list, screenshots, and repository links are currently awaiting confirmation.'}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Confirmed Focus Area
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="accent">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              </Reveal>
            </div>
          )}

          {nextProject && nextProject.slug !== project.slug && (
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
              <Button to="/#projects" variant="secondary" size="md">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All Projects
              </Button>
              <Button to={`/projects/${nextProject.slug}`} variant="ghost" size="md">
                Next: {nextProject.name}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
