import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { achievements } from '../src/data/achievements';
import { certifications } from '../src/data/certifications';
import { educationList } from '../src/data/education';
import { expertiseAreas } from '../src/data/expertise';
import { profile } from '../src/data/profile';
import { projects } from '../src/data/projects';
import { skillGroups } from '../src/data/skills';
import { socialLinks } from '../src/data/social';

describe('Portfolio data integrity', () => {
  it('keeps required profile facts accurate without fabricated placeholders', () => {
    expect(profile.name).toBe('Yasar Arafath S');
    expect(profile.graduationYear).toBe(2027);
    expect(profile.cgpa).toBe('7.59');
    expect(profile.headline.toLowerCase()).toContain('final-year b.tech information technology');
    expect(profile.headline.toLowerCase()).not.toContain('senior');

    if (profile.email !== undefined) {
      expect(profile.email).not.toMatch(/example\.com|placeholder|test@/i);
    }
    if (profile.avatarUrl !== undefined && profile.avatarUrl.startsWith('/')) {
      const avatarPath = resolve(process.cwd(), 'public', profile.avatarUrl.slice(1));
      expect(existsSync(avatarPath)).toBe(true);
    }
  });

  it('includes valid GitHub and LinkedIn links', () => {
    const urls = socialLinks.map((link) => link.url);
    expect(urls).toContain('https://github.com/yasar-arafath-maker');
    expect(urls).toContain('https://www.linkedin.com/in/yasar-arafath-s/');
  });

  it('has non-empty skill tiers with unique entries within each tier', () => {
    expect(skillGroups.length).toBe(3);
    for (const group of skillGroups) {
      expect(group.title.trim().length).toBeGreaterThan(0);
      expect(group.skills.length).toBeGreaterThan(0);
      const unique = new Set(group.skills);
      expect(unique.size).toBe(group.skills.length);
    }
  });

  it('has all six expertise areas populated', () => {
    expect(expertiseAreas.length).toBe(6);
    for (const area of expertiseAreas) {
      expect(area.title.trim().length).toBeGreaterThan(0);
      expect(area.description.trim().length).toBeGreaterThan(0);
    }
  });

  it('validates all project records, unique slugs, and documented vs pending states', () => {
    expect(projects.length).toBeGreaterThanOrEqual(8);

    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(projects.length);

    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      expect(project.name.trim().length).toBeGreaterThan(0);
      expect(project.summary.trim().length).toBeGreaterThan(0);
      expect(project.categories.length).toBeGreaterThan(0);

      if (project.repoUrl !== undefined) {
        expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/yasar-arafath-maker\//);
      }
      if (project.liveUrl !== undefined) {
        expect(project.liveUrl).toMatch(/^https:\/\//);
      }
    }

    const documented = projects.filter((p) => p.status === 'documented');
    expect(documented.length).toBe(11);
    for (const project of documented) {
      expect(project.technologies.length).toBeGreaterThan(0);
      expect(project.features.length).toBeGreaterThan(0);
      expect(project.caseStudy).toBeDefined();
    }

    const pending = projects.filter((p) => p.status === 'pending-details');
    expect(pending.map((p) => p.slug)).toEqual(['farmigo-ai']);
    for (const project of pending) {
      expect(project.features.length).toBe(0);
      expect(project.caseStudy).toBeUndefined();
    }
  });

  it('maintains accurate KRCT education entry, confirmed certifications, and empty achievements', () => {
    expect(educationList.length).toBe(1);
    expect(educationList[0]?.institution).toContain('K. Ramakrishnan College of Technology');
    expect(educationList[0]?.cgpa).toBe('7.59');
    expect(certifications.length).toBe(5);
    expect(achievements).toEqual([]);
  });

  it('includes Cloudflare Pages SPA redirect rule and sitemap entries for every project', () => {
    const redirects = readFileSync(resolve(process.cwd(), 'public/_redirects'), 'utf-8');
    expect(redirects).toContain('/*');
    expect(redirects).toContain('/index.html');
    expect(redirects).toContain('200');

    const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf-8');
    for (const project of projects) {
      expect(sitemap).toContain(`/projects/${project.slug}`);
    }
  });
});
