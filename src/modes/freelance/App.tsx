import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Playground from './components/Playground';
import { About, WhatIDo } from './components/Sections';
import Closing from './components/Closing';
import { visibleProjects } from './data/projects';
import { useReveal } from './useReveal';
import { site } from './data/site';

const App: React.FC = () => {
  useReveal();
  const hasWork = site.showWork && visibleProjects.length > 0;

  return (
    <>
      <a href="#main" className="fl-skip">
        Skip to content
      </a>
      <div id="top" />
      <Nav hasWork={hasWork} />
      <main id="main">
        <Hero hasWork={hasWork} />
        {hasWork ? <Work projects={visibleProjects} /> : <Playground />}
        <About />
        <WhatIDo />
      </main>
      <Closing />
    </>
  );
};

export default App;
