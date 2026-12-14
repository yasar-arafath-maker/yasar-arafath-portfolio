import { Code2, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

const focusPillars = [
  'Full-Stack Web',
  'Native & Hybrid Android',
  'Applied AI / ML',
  'REST APIs & Databases',
  'Security Fundamentals',
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title="Engineering student focused on practical, shipped builds"
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-stretch">
          <div className="flex flex-col justify-between gap-6">
            <StaggerContainer className="space-y-3.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {profile.aboutParagraphs.map((paragraph) => (
                <StaggerItem key={paragraph}>
                  <p>{paragraph}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <Reveal delay={0.1}>
              <div className="rounded-card border border-line bg-surface/70 p-4">
                <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Core Engineering Focus
                </div>
                <div className="flex flex-wrap gap-2">
                  {focusPillars.map((pillar) => (
                    <Badge key={pillar} variant="neutral">
                      {pillar}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <Card interactive className="flex h-full flex-col justify-between p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-ink-primary">
                  Quick Profile Summary
                </h3>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-violet"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ink-muted">Degree</dt>
                      <dd className="mt-0.5 font-medium text-ink-primary">
                        B.Tech Information Technology ({profile.graduationYear})
                      </dd>
                      <dd className="text-xs text-ink-secondary">{profile.institutionShort}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-purple"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ink-muted">
                        Academic Record
                      </dt>
                      <dd className="mt-0.5 font-medium text-ink-primary">
                        CGPA: {profile.cgpa} (latest)
                      </dd>
                      <dd className="text-xs text-ink-secondary">{profile.academicStanding}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Code2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-pink"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ink-muted">
                        Open-Source &amp; Builds
                      </dt>
                      <dd className="mt-0.5 font-medium text-ink-primary">
                        30+ public repositories on GitHub
                      </dd>
                      <dd className="text-xs text-ink-secondary">
                        Web, Kotlin/Java Android, IoT &amp; ML prototypes
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-violet"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ink-muted">Location</dt>
                      <dd className="mt-0.5 font-medium text-ink-primary">{profile.location}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
