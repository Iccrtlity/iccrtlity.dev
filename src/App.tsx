import React from 'react';
import LetterGlitch from './components/effects/LetterGlitch';
import ProgressBar from './components/layout/ProgressBar';
import Navbar from './components/layout/Navbar';
import Contact from './components/sections/Contact';
import Hero from './components/sections/Hero';
import Knowledge from './components/sections/Knowledge';
import Portfolio from './components/sections/Portfolio';
import { siteConfig } from './config';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0f] text-slate-100 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      <ProgressBar />

      <div className="fixed inset-0 z-0 opacity-[0.12] pointer-events-none">
        <LetterGlitch
          glitchSpeed={50}
          centerVignette={true}
          outerVignette={true}
          smooth={true}
          glitchColors={[...siteConfig.theme.glitchColors]}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <Navbar />
        <Hero />
        <Portfolio />
        <Knowledge />
        <Contact />
      </div>
    </div>
  );
};

export default App;
