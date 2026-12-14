import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { achievements } from '../data/achievements';
import { certifications } from '../data/certifications';
import { profile } from '../data/profile';

interface NavItem {
  label: string;
  sectionId: string;
  visible?: boolean;
}

const navItems: NavItem[] = [
  { label: 'About', sectionId: 'about' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Expertise', sectionId: 'expertise' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Education', sectionId: 'education' },
  { label: 'Certifications', sectionId: 'certifications', visible: certifications.length > 0 },
  { label: 'Achievements', sectionId: 'achievements', visible: achievements.length > 0 },
  { label: 'Resume', sectionId: 'resume' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const visibleItems = navItems.filter((item) => item.visible !== false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `/#${sectionId}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-primary focus:ring-2 focus:ring-accent-purple"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-bold tracking-tight text-ink-primary transition-transform hover:scale-[1.02]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-accent bg-surface text-xs font-bold text-gradient-accent">
            {profile.initials}
          </span>
          <span>{profile.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {visibleItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleNavClick(item.sectionId)}
              className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium text-ink-secondary transition-all duration-150 hover:-translate-y-0.5 hover:bg-surface hover:text-ink-primary xl:px-3"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink-primary transition-colors hover:border-line-accent lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-canvas-elevated px-4 sm:px-6 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 py-4">
              {visibleItems.map((item) => (
                <li key={item.sectionId}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.sectionId)}
                    className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-left text-sm font-medium text-ink-secondary transition-colors hover:border-line-accent hover:text-ink-primary"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
