import { Brain, Database, Layers, Server, Shield, Smartphone } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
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
      className="border-t border-line py-24 lg:py-32"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="expertise-heading"
            eyebrow="Areas of Expertise"
            title="Where coursework meets practical building"
            description="Core domains I focus on across web, mobile, backend fundamentals, databases, and applied AI."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertiseAreas.map((area) => {
              const Icon = iconMap[area.iconName];
              return (
                <Card key={area.id} interactive className="flex flex-col justify-between p-6">
                  <div>
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line-accent bg-canvas-elevated text-accent-purple">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink-primary">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {area.relatedSkills.map((skill) => (
                      <Badge key={skill} variant="subtle">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
