import { BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { educationList } from '../data/education';

const courseworkAreas = [
  'Data Structures & Algorithms',
  'Java & Object-Oriented Systems',
  'Database Management Systems (SQL & NoSQL)',
  'Web & Mobile Engineering',
  'Software Engineering & Automated Testing',
  'Cybersecurity & Secure Coding',
];

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-line bg-canvas-elevated py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading id="education-heading" eyebrow="Education" title="Academic foundation" />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.3fr_0.9fr] lg:items-stretch">
          <StaggerContainer className="space-y-4">
            {educationList.map((entry) => (
              <StaggerItem key={entry.id} className="h-full">
                <Card interactive className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line-accent bg-canvas text-accent-violet transition-transform duration-300 group-hover:scale-110">
                          <GraduationCap className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary">
                            {entry.degree}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-ink-secondary">
                            {entry.institution} • {entry.location}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="neutral">{entry.period}</Badge>
                        <Badge variant="accent">CGPA: {entry.cgpa} (latest)</Badge>
                      </div>
                    </div>

                    {entry.notes.length > 0 && (
                      <ul className="mt-5 space-y-1.5 text-sm text-ink-secondary">
                        {entry.notes.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4 text-sm text-ink-secondary">
                    <CheckCircle2 className="h-4 w-4 text-status-success" aria-hidden="true" />
                    <span>{entry.standing}</span>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.08}>
            <Card interactive className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="mb-3 flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-accent-pink" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink-primary">
                    Core Coursework Scope
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  Undergraduate IT areas applied directly across projects and labs.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {courseworkAreas.map((topic) => (
                    <Badge key={topic} variant="neutral">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
