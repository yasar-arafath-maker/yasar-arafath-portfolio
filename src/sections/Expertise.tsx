import { Brain, Database, Layers, Server, Shield, Smartphone } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { expertiseAreas } from '../data/expertise';
import type { ExpertiseIconName } from '../data/types';

const iconMap: Record<ExpertiseIconName, typeof Layers> = {
  layers: Layers,
  smartphone: Smartphone,
  brain: Brain,
  server: Server,
  database: Database,
  shield: Shield,
};

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-t border-line py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="expertise-heading"
            eyebrow="Areas of Expertise"
            title="Where coursework meets practical building"
            description="Core domains I focus on across web, mobile, backend fundamentals, databases, and applied AI."
          />
        </Reveal>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {expertiseAreas.map((area) => {
            const Icon = iconMap[area.iconName];
            return (
              <StaggerItem key={area.id}>
                <Card interactive className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line-accent bg-canvas-elevated text-accent-purple transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink-primary">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3.5">
                    {area.relatedSkills.map((skill) => (
                      <Badge key={skill} variant="subtle">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
