import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import { About, WhatIDo } from './components/Sections';
import Closing from './components/Closing';
import { visibleProjects } from './data/projects';
import { useReveal } from './useReveal';

const App: React.FC = () => {
  useReveal();
  const hasWork = visibleProjects.length > 0;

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
        <About />
        <WhatIDo />
      </main>
      <Closing />
    </>
  );
};

export default App;
