import { motion, type Variants } from 'framer-motion';
import { ArrowDown, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { socialLinks } from '../data/social';

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const github = socialLinks.find((item) => item.id === 'github');
  const linkedin = socialLinks.find((item) => item.id === 'linkedin');
  const documentedCount = projects.filter((project) => project.status === 'documented').length;

  const nameParts = profile.name.split(' ');
  const firstName = nameParts[0] ?? profile.name;
  const restName = nameParts.slice(1).join(' ');

  const highlights = [
    { value: '30+', label: 'Public GitHub Repos' },
    { value: `${documentedCount}`, label: 'Documented Case Studies' },
    { value: profile.cgpa, label: 'Latest CGPA (No Arrears)' },
    { value: `${profile.graduationYear}`, label: 'B.Tech IT Graduating Class' },
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line pb-12 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-16"
    >
      {/* Subtle architectural grid masked cleanly at edges */}
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
      />

      {/* Ambient background glows using design tokens */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [-16, 20, -16], y: [-8, 12, -8], scale: [1, 1.07, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 left-1/4 h-[360px] w-[460px] rounded-full bg-accent-violet/20 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [16, -20, 16], y: [8, -12, 8], scale: [1.04, 0.96, 1.04] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-12 right-1/4 h-[300px] w-[400px] rounded-full bg-accent-pink/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_auto] lg:gap-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={itemVariants} className="mb-5 flex flex-wrap items-center gap-3">
              <Badge variant="accent">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-success opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-status-success" />
                </span>
                {profile.roleLabel}
              </Badge>
              <span className="text-xs font-medium text-ink-muted">
                {profile.institutionShort} • {profile.academicStanding}
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={itemVariants}
              className="font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
            >
              <span>{firstName} </span>
              {restName && <span className="text-gradient-accent">{restName}</span>}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-xl"
            >
              {profile.headline}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="#projects" variant="primary" size="lg">
                View Projects
                <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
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
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              {github && (
                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Yasar Arafath S on GitHub"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-accent hover:text-ink-primary"
                >
                  <Github className="h-4 w-4 text-accent-violet" aria-hidden="true" />
                  <span>{github.handle}</span>
                </motion.a>
              )}
              {linkedin && (
                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Yasar Arafath S on LinkedIn"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-accent hover:text-ink-primary"
                >
                  <Linkedin className="h-4 w-4 text-accent-pink" aria-hidden="true" />
                  <span>LinkedIn</span>
                </motion.a>
              )}
            </motion.div>
          </motion.div>

          <Avatar
            name={profile.name}
            initials={profile.initials}
            avatarUrl={profile.avatarUrl}
            subtitle={profile.institutionShort}
            size="hero"
          />
        </div>

        {/* Factual profile highlight strip eliminating dead bottom hero space */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-2 gap-3 border-t border-line pt-6 sm:grid-cols-4 lg:mt-12"
        >
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-line bg-surface/80 px-4 py-3 transition-colors hover:border-line-accent"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-gradient-accent">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs text-ink-secondary">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
