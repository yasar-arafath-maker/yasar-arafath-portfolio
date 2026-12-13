import { Award, ExternalLink } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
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
      className="border-t border-line py-24 lg:py-32"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="certifications-heading"
            eyebrow="Certifications & Training"
            title="Verified coursework & technical credentials"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {certifications.map((cert) => (
              <Card key={cert.id} className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Award className="mt-1 h-5 w-5 shrink-0 text-accent-violet" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink-primary">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-secondary">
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
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <Badge key={skill} variant="neutral">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
