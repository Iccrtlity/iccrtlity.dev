import React, { useLayoutEffect } from 'react';
import AuroraField from './components/effects/AuroraField';
import ProgressBar from './components/layout/ProgressBar';
import Navbar from './components/layout/Navbar';
import ShaderField from './components/effects/ShaderField';
import EmberField from './components/effects/EmberField';
import Cursor from './components/effects/Cursor';
import DriftText from './components/effects/DriftText';
import Preloader from './components/effects/Preloader';
import Manifesto from './components/sections/Manifesto';
import { siteConfig } from './config';
import Contact from './components/sections/Contact';
import Hero from './components/sections/Hero';
import Knowledge from './components/sections/Knowledge';
import Portfolio from './components/sections/Portfolio';
import { initScrollFx } from './lib/scrollFx';

const App: React.FC = () => {
  useLayoutEffect(() => initScrollFx(), []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#050303] font-sans text-stone-100 selection:bg-red-500/30">
      <Preloader />
      <Cursor />
      <AuroraField />
      <ShaderField />
      <EmberField />
      <ProgressBar />

      <Navbar />

      <div id="smooth-wrapper" className="z-10">
        <div id="smooth-content" className="relative flex flex-col items-center">
          <Hero />
          <Manifesto />
          <div className="hairline" data-fx="line" />
          <Portfolio />
          <Knowledge />
          <DriftText items={siteConfig.marquee} />
          <Contact />
        </div>
      </div>
    </div>
  );
};

export default App;
