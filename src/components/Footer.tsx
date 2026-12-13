import { Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { socialLinks } from '../data/social';

export function Footer() {
  const github = socialLinks.find((item) => item.id === 'github');
  const linkedin = socialLinks.find((item) => item.id === 'linkedin');

  return (
    <footer className="border-t border-line bg-canvas-elevated">
      <div className="mx-auto flex max-w-container flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <Link
            to="/"
            className="font-display text-base font-bold tracking-tight text-ink-primary"
          >
            {profile.name}
          </Link>
          <p className="mt-1 text-xs text-ink-muted">
            {profile.roleLabel} • {profile.institutionShort}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-accent hover:text-ink-primary"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-accent hover:text-ink-primary"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
