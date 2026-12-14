import { MotionConfig } from 'framer-motion';
import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { HomePage } from './pages/HomePage';

const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <div className="mx-auto max-w-container px-4 py-24 sm:px-6 lg:px-8">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-surface" />
      <div className="mt-4 h-4 w-72 animate-pulse rounded bg-surface" />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
          <ScrollProgress />
          <Navbar />
          <main id="main-content" className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
