import { ArrowLeft, Compass } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { SeoHead } from '../components/SeoHead';
import { profile } from '../data/profile';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title={`Page Not Found | ${profile.name}`}
        description="The requested page could not be found."
      />
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <Card className="mx-auto max-w-xl p-8 text-center sm:p-12">
            <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line-accent bg-canvas text-accent-purple">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
              404 Error
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Page not found
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              The route you visited does not exist or may have moved. Head back to the portfolio home
              or browse documented projects.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button to="/" variant="primary" size="md">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to home
              </Button>
              <Button to="/#projects" variant="secondary" size="md">
                View projects
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
