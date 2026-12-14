import { Award, ExternalLink } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { certifications } from '../data/certifications';

export function Certifications() {
  if (certifications.length === 0) {
    return null;
  }

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-line py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="certifications-heading"
            eyebrow="Certifications & Training"
            title="Verified coursework & technical credentials"
            rightSlot={<Badge variant="subtle">{certifications.length} programs &amp; tracks</Badge>}
          />
        </Reveal>

        <StaggerContainer className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {certifications.map((cert, index) => {
            // Balance 5 items cleanly into a 3-top + 2-bottom desktop bento with zero empty gaps
            const spanClass =
              certifications.length === 5 && index >= 3
                ? 'lg:col-span-3'
                : 'lg:col-span-2';
            return (
              <StaggerItem key={cert.id} className={spanClass}>
                <Card interactive className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line-accent bg-canvas-elevated text-accent-violet transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-ink-primary sm:text-lg">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs text-ink-secondary sm:text-sm">
                          {cert.issuer} • {cert.date}
                        </p>
                      </div>
                    </div>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View credential for ${cert.title}`}
                        className="text-ink-secondary transition-colors hover:text-ink-primary"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  {cert.skills && cert.skills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3.5">
                      {cert.skills.map((skill) => (
                        <Badge key={skill} variant="neutral">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
