import React from 'react';
import Reveal from '../effects/Reveal';
import { SocialIcon } from '../contact/SocialIcons';
import { contactConfig, siteConfig } from '../../config';
import { buildMailto, openEmailClient } from '../../lib/email';

const Contact: React.FC = () => {
  const { email, socialLinks } = contactConfig;
  const { contact: contactCopy } = siteConfig.sections;
  const { footer } = siteConfig;
  const mailto = buildMailto(email);

  return (
    <section className="relative flex w-full flex-col items-center overflow-hidden py-28 md:py-36" id="contact">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-gradient-to-t from-red-600/25 via-red-600/5 to-transparent"
        aria-hidden
      />
      <div
        data-speed="0.8"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[420px] w-[820px] max-w-[120vw] -translate-x-1/2 rounded-full bg-rose-600/15 blur-[110px]"
        aria-hidden
      />

      <span className="ghost-num left-0 top-10" data-speed="0.8" aria-hidden>
        03
      </span>

      <div className="w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-7">
            <Reveal>
              <div className="space-y-5">
                <span className="section-eyebrow">{contactCopy.eyebrow}</span>
                <h2 className="text-[clamp(3.4rem,11vw,8.5rem)] font-black uppercase leading-[0.86] tracking-[-0.05em] text-white">
                  <span className="block" data-fx="contact-line" data-dir="-1">
                    {contactCopy.headline[0]}
                  </span>
                  <span className="text-gradient block" data-fx="contact-line" data-dir="1">
                    {contactCopy.headline[1]}
                  </span>
                </h2>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <p className="max-w-md text-base leading-relaxed text-stone-400 md:text-lg">
                {contactCopy.description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-24">
            <Reveal delay={140}>
              <div className="space-y-5">
                <a
                  href={mailto}
                  onClick={(e) => {
                    e.preventDefault();
                    openEmailClient(email);
                  }}
                  className="group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-400/30 hover:bg-white/[0.06]"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[9px] font-medium uppercase tracking-[0.35em] text-stone-500">
                      Email
                    </span>
                    <span className="mt-1.5 block truncate text-lg font-bold text-white md:text-xl">
                      {email}
                    </span>
                  </div>
                  <span
                    className="shrink-0 text-stone-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
                    aria-hidden
                  >
                    →
                  </span>
                </a>

                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.24em] text-stone-400 transition-colors hover:border-white/20 hover:text-white"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-stone-400 transition-colors group-hover:text-white">
                        <SocialIcon name={social.name} className="h-3 w-3" />
                      </span>
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 md:mt-36" data-fx="wordmark">
          <div className="wordmark" aria-hidden>
            {siteConfig.name}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pb-16 pt-10 md:mt-40 md:flex-row md:gap-8">
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.45em] text-stone-600">
            {footer.copyright}
          </span>

          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400/80 shadow-[0_0_10px_rgba(248, 113, 113,0.8)]" />
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-stone-600">
              {footer.version}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Contact);
