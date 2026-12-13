import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { profile } from '../data/profile';
import { About } from '../sections/About';
import { Achievements } from '../sections/Achievements';
import { Certifications } from '../sections/Certifications';
import { Contact } from '../sections/Contact';
import { Education } from '../sections/Education';
import { Experience } from '../sections/Experience';
import { Expertise } from '../sections/Expertise';
import { Hero } from '../sections/Hero';
import { Projects } from '../sections/Projects';
import { Resume } from '../sections/Resume';
import { Skills } from '../sections/Skills';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <SeoHead
        title={`${profile.name} — B.Tech IT Student & Software Developer`}
        description={profile.headline}
      />
      <Hero />
      <About />
      <Skills />
      <Expertise />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Achievements />
      <Resume />
      <Contact />
    </>
  );
}
