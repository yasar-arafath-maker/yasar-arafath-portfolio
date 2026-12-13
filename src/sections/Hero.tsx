import { ArrowDown, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { profile } from '../data/profile';
import { socialLinks } from '../data/social';

export function Hero() {
  const github = socialLinks.find((item) => item.id === 'github');
  const linkedin = socialLinks.find((item) => item.id === 'linkedin');

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28"
    >
      {/* Single restrained ambient glow — no looping background motion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(236,72,153,0.18) 45%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-10 lg:grid-cols-[1fr_auto]"
        >
          <div className="max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge variant="accent">
                <span className="h-2 w-2 rounded-full bg-status-success" aria-hidden="true" />
                {profile.roleLabel}
              </Badge>
              <span className="text-xs font-medium text-ink-muted">
                {profile.institutionShort} • CGPA: {profile.cgpa} (latest)
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
            >
              {profile.name}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
              {profile.headline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects" variant="primary" size="lg">
                View Projects
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>

              {profile.resumePdfUrl ? (
                <Button href={profile.resumePdfUrl} download variant="secondary" size="lg">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </Button>
              ) : (
                <Button href="#resume" variant="secondary" size="lg">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </Button>
              )}

              <Button href="#contact" variant="ghost" size="lg">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Yasar Arafath S on GitHub"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-accent hover:text-ink-primary"
                >
                  <Github className="h-4 w-4 text-accent-violet" aria-hidden="true" />
                  <span>{github.handle}</span>
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Yasar Arafath S on LinkedIn"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-accent hover:text-ink-primary"
                >
                  <Linkedin className="h-4 w-4 text-accent-pink" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <Avatar
              name={profile.name}
              initials={profile.initials}
              avatarUrl={profile.avatarUrl}
              size="lg"
            />
            <div className="rounded-xl border border-line bg-surface px-4 py-3 text-xs text-ink-secondary lg:text-right">
              <div className="font-medium text-ink-primary">Academic Standing</div>
              <div className="mt-0.5 text-ink-muted">{profile.academicStanding}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
