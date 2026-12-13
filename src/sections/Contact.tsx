import { ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { socialLinks } from '../data/social';

export function Contact() {
  const github = socialLinks.find((item) => item.id === 'github');
  const linkedin = socialLinks.find((item) => item.id === 'linkedin');

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-canvas-elevated py-24 lg:py-32"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Get in touch"
            description="Open to software engineering internships, entry-level developer roles (2027 graduate), and technical collaboration."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="flex flex-col justify-between p-6">
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line-accent bg-canvas text-accent-violet">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-primary">Direct Email</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {profile.email
                    ? profile.email
                    : 'Email coming soon — direct contact address will be published here once confirmed.'}
                </p>
                {profile.phone && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-secondary">
                    <Phone className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                    <span>{profile.phone}</span>
                  </p>
                )}
              </div>

              <div className="mt-6">
                {profile.email ? (
                  <Button href={`mailto:${profile.email}`} variant="primary" size="md">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email me
                  </Button>
                ) : (
                  <div className="flex flex-col items-start gap-2">
                    <Button variant="primary" size="md" disabled>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email me
                    </Button>
                    <span className="text-xs text-ink-muted">Email coming soon</span>
                  </div>
                )}
              </div>
            </Card>

            {linkedin && (
              <Card interactive className="flex flex-col justify-between p-6">
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line-accent bg-canvas text-accent-pink">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink-primary">LinkedIn</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    Connect for internship inquiries, academic collaborations, or professional
                    updates.
                  </p>
                </div>
                <div className="mt-6">
                  <Button
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                  >
                    <span>linkedin.com/in/{linkedin.handle}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            )}

            {github && (
              <Card interactive className="flex flex-col justify-between p-6">
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line-accent bg-canvas text-accent-purple">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink-primary">GitHub</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    Explore repositories, code experiments, and commit history across web, Android,
                    and ML work.
                  </p>
                </div>
                <div className="mt-6">
                  <Button
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                  >
                    <span>{github.handle}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
