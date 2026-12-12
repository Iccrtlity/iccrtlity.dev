import React from 'react';

const Manifesto: React.FC = () => (
  <section
    id="manifesto"
    className="relative flex min-h-screen w-full items-center justify-center px-6 py-24"
  >
    <div className="w-full max-w-6xl space-y-10">
      <span className="section-eyebrow" data-fx="up">
        Approach
      </span>
      <p
        data-fx="manifesto"
        className="text-[clamp(1.9rem,4.9vw,4.4rem)] font-black leading-[1.06] tracking-[-0.04em] text-white"
      >
        I build <em className="not-italic text-red-300">fast, secure systems</em> and the
        interfaces that make them feel <em className="not-italic text-orange-300">effortless</em>.
        Infrastructure that holds. Security that stays invisible. Products that ship.
      </p>
    </div>
  </section>
);

export default React.memo(Manifesto);
