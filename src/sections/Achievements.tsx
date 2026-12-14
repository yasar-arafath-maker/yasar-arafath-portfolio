import { ExternalLink, Trophy } from 'lucide-react';
import { Card } from '../components/Card';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { achievements } from '../data/achievements';

export function Achievements() {
  if (achievements.length === 0) {
    return null;
  }

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-line bg-canvas-elevated py-24 lg:py-32"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="achievements-heading"
            eyebrow="Achievements"
            title="Milestones & recognitions"
          />
        </Reveal>

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {achievements.map((item) => (
            <StaggerItem key={item.id}>
              <Card interactive className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Trophy className="mt-1 h-5 w-5 shrink-0 text-accent-pink" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-ink-muted">
                        {item.context} • {item.date}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  {item.referenceUrl && (
                    <a
                      href={item.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Reference for ${item.title}`}
                      className="text-ink-secondary transition-colors hover:text-ink-primary"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
