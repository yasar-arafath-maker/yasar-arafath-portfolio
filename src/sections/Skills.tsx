import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { skillGroups } from '../data/skills';
import type { SkillTierId } from '../data/types';

const tierAccent: Record<SkillTierId, string> = {
  core: 'border-line-accent',
  working: 'border-line',
  learning: 'border-line',
};

const tierBadgeVariant: Record<SkillTierId, 'accent' | 'neutral' | 'subtle'> = {
  core: 'accent',
  working: 'neutral',
  learning: 'subtle',
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-line bg-canvas-elevated py-24 lg:py-32"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Technical Skills"
            title="Skills grouped by hands-on depth"
            description="Organized into three transparent tiers reflecting repeated project use, active implementation experience, and areas currently under study."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <Card key={group.id} className={`flex flex-col p-6 ${tierAccent[group.id]}`}>
                <div className="mb-4">
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink-primary">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {group.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant={tierBadgeVariant[group.id]}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
