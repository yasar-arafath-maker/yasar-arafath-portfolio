import { CheckCircle2, GraduationCap } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { educationList } from '../data/education';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-line bg-canvas-elevated py-24 lg:py-32"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="education-heading"
            eyebrow="Education"
            title="Academic foundation"
          />

          <div className="space-y-6">
            {educationList.map((entry) => (
              <Card key={entry.id} className="p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line-accent bg-canvas text-accent-violet">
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

                <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-ink-secondary">
                  <CheckCircle2 className="h-4 w-4 text-status-success" aria-hidden="true" />
                  <span>{entry.standing}</span>
                </div>

                {entry.notes.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-ink-muted">
                    {entry.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
