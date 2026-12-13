import { GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 lg:py-32"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title="Engineering student focused on practical, shipped builds"
          />

          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:items-start">
            <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <Card className="p-6">
              <h3 className="font-display text-lg font-bold text-ink-primary">
                Quick Profile Summary
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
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
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-pink"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-muted">Location</dt>
                    <dd className="mt-0.5 font-medium text-ink-primary">{profile.location}</dd>
                  </div>
                </div>
              </dl>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
