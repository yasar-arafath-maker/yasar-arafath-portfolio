import { motion } from 'framer-motion';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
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
  const totalSkills = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-line bg-canvas-elevated py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Technical Skills"
            title="Skills grouped by hands-on depth"
            description="Organized into three transparent tiers reflecting repeated project use, active implementation experience, and areas currently under study."
            rightSlot={<Badge variant="subtle">{totalSkills} skills across 3 tiers</Badge>}
          />
        </Reveal>

        <StaggerContainer className="grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <StaggerItem key={group.id}>
              <Card
                interactive
                className={`relative flex h-full flex-col overflow-hidden p-5 sm:p-6 ${tierAccent[group.id]}`}
              >
                {group.id === 'core' && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-accent"
                  />
                )}
                <div className="mb-4 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink-primary">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{group.subtitle}</p>
                  </div>
                  <Badge variant="subtle">{group.skills.length}</Badge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ y: -2, scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      <Badge variant={tierBadgeVariant[group.id]}>{skill}</Badge>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
