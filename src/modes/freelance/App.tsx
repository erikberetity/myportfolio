import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import { About, Services, Process } from './components/Sections';
import { Contact, Footer } from './components/Closing';
import { visibleProjects } from './data/projects';
import { useReveal } from './useReveal';

const App: React.FC = () => {
  useReveal();
  const hasWork = visibleProjects.length > 0;

  // Section numbers follow what is actually on the page.
  const order = [...(hasWork ? ['work'] : []), 'about', 'services', 'process', 'contact'];
  const idx = (id: string) => String(order.indexOf(id) + 1).padStart(2, '0');

  return (
    <>
      <a href="#main" className="fl-skip">
        Skip to content
      </a>
      <div id="top" />
      <Nav hasWork={hasWork} />
      <main id="main">
        <Hero hasWork={hasWork} />
        {hasWork && <Work projects={visibleProjects} />}
        <About index={idx('about')} />
        <Services index={idx('services')} />
        <Process index={idx('process')} />
        <Contact index={idx('contact')} />
      </main>
      <Footer />
    </>
  );
};

export default App;
