import { motion } from 'framer-motion';
import { ExternalLink, GitBranch, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { technicalExperiences } from '../data/experience';
import { githubUsername, socialLinks } from '../data/social';

interface PublicRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

export function Experience() {
  const [repos, setRepos] = useState<PublicRepo[]>([]);
  const [fetchDone, setFetchDone] = useState(false);

  const githubProfile = socialLinks.find((link) => link.id === 'github');

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);

    fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=8`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) return [];
        return res.json() as Promise<PublicRepo[]>;
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data.filter((repo) => !repo.fork).slice(0, 5));
        }
      })
      .catch(() => {
        // Silent fallback to static experience content if offline or rate-limited
      })
      .finally(() => {
        window.clearTimeout(timer);
        setFetchDone(true);
      });

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-line py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="Technical Experience"
            title="Project-based engineering & GitHub activity"
            description="Hands-on experience built through academic research, full-stack projects, and public repositories rather than inflated employment titles."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <StaggerContainer className="space-y-4">
            {technicalExperiences.map((item) => (
              <StaggerItem key={item.id}>
                <Card interactive className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink-primary">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs text-ink-muted">{item.period}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-accent-purple">{item.context}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-ink-secondary">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-pink"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.1}>
            <Card className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-accent-violet" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink-primary">
                    Public GitHub Activity
                  </h3>
                </div>
                {githubProfile && (
                  <a
                    href={githubProfile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
                  >
                    <span>Profile</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>

              {repos.length > 0 ? (
                <ul className="mt-4 space-y-2.5">
                  {repos.map((repo) => (
                    <motion.li
                      key={repo.id}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className="rounded-xl border border-line bg-canvas-elevated p-3 transition-colors hover:border-line-accent"
                    >
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-sm font-semibold text-ink-primary">
                            {repo.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                            <Star className="h-3.5 w-3.5" aria-hidden="true" />
                            {repo.stargazers_count}
                          </span>
                        </div>
                        {repo.description && (
                          <p className="mt-1 line-clamp-2 text-xs text-ink-secondary">
                            {repo.description}
                          </p>
                        )}
                        <div className="mt-2 flex items-center gap-3 text-[11px] text-ink-muted">
                          {repo.language && <span>{repo.language}</span>}
                          <span>
                            Updated{' '}
                            {new Date(repo.updated_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                            })}
                          </span>
                        </div>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 rounded-xl border border-line bg-canvas-elevated p-4 text-sm text-ink-secondary">
                  <p>
                    {fetchDone
                      ? 'Explore public source repositories and ongoing coursework builds directly on GitHub.'
                      : 'Loading public GitHub repositories…'}
                  </p>
                  {githubProfile && (
                    <a
                      href={githubProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-primary underline decoration-accent-violet underline-offset-4"
                    >
                      <span>github.com/{githubUsername}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
