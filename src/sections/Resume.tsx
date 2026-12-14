import { FileText, Github, Linkedin } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { socialLinks } from '../data/social';

export function Resume() {
  const github = socialLinks.find((item) => item.id === 'github');
  const linkedin = socialLinks.find((item) => item.id === 'linkedin');

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-t border-line py-12 sm:py-16"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="resume-heading"
            eyebrow="Resume"
            title="Curriculum vitae & profiles"
          />

          <Card interactive className="p-6">
            {profile.resumePdfUrl ? (
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <h3 className="font-display text-xl font-bold text-ink-primary">
                    Download {profile.name}&rsquo;s Resume
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    Latest PDF overview covering education at {profile.institutionShort} (CGPA:{' '}
                    {profile.cgpa}), technical skills, and project experience.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button href={profile.resumePdfUrl} download variant="primary" size="md">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Download Resume (PDF)
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <h3 className="font-display text-xl font-bold text-ink-primary">
                    Resume PDF is currently being finalized
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    A downloadable PDF resume is being prepared. In the meantime, you can review
                    verified project work, repositories, and background directly on GitHub and
                    LinkedIn.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {linkedin && (
                    <Button
                      href={linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      View LinkedIn
                    </Button>
                  )}
                  {github && (
                    <Button
                      href={github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="md"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      Browse GitHub
                    </Button>
                  )}
                </div>
              </div>
            )}
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
