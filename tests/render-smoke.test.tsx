import { MotionConfig } from 'framer-motion';
import { renderToString } from 'react-dom/server';
import { Route, Routes } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server';
import { describe, expect, it } from 'vitest';
import { BackToTop } from '../src/components/BackToTop';
import { Footer } from '../src/components/Footer';
import { Navbar } from '../src/components/Navbar';
import { ScrollProgress } from '../src/components/ScrollProgress';
import { HomePage } from '../src/pages/HomePage';
import NotFound from '../src/pages/NotFound';
import ProjectCaseStudy from '../src/pages/ProjectCaseStudy';

function renderRoute(path: string): string {
  return renderToString(
    <MotionConfig reducedMotion="user">
      <StaticRouter location={path}>
        <div className="flex min-h-screen flex-col">
          <ScrollProgress />
          <Navbar />
          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </StaticRouter>
    </MotionConfig>,
  );
}

describe('Route render smoke checks', () => {
  it('renders the home page with verified content and conditional sections', () => {
    const html = renderRoute('/');
    expect(html).toContain('Yasar Arafath S');
    expect(html).toContain(
      'Final-year B.Tech Information Technology student building practical software across web, Android, and AI.',
    );
    expect(html).toContain('7.59');
    expect(html).toContain('yasararafath.tech@gmail.com');
    expect(html).toContain('FindBack AI Enterprise');
    expect(html).toContain('NPTEL — Programming in Java');
    expect(html).toContain('Resume PDF is currently being finalized');
    // Achievements stays hidden when empty
    expect(html).not.toContain('id="achievements"');
  });

  it('renders documented and pending project case studies and custom 404 route', () => {
    const findback = renderRoute('/projects/findback-ai-enterprise');
    expect(findback).toContain('FindBack AI Enterprise');
    expect(findback).toContain('Architecture Overview');

    const asrt = renderRoute('/projects/asrt-academic-project');
    expect(asrt).toContain('0.842');
    expect(asrt).toContain('Academic Research Metric Note');

    const farmigo = renderRoute('/projects/farmigo-ai');
    expect(farmigo).toContain('Case Study Details Pending Confirmation');

    const notFound = renderRoute('/nonexistent-route');
    expect(notFound).toContain('Page not found');
    expect(notFound).toContain('Back to home');
  });
});
