import React from 'react';
import { SocialIcon } from '../contact/SocialIcons';
import { contactConfig, siteConfig } from '../../config';
import { buildMailto, openEmailClient } from '../../lib/email';

const Contact: React.FC = () => {
  const { email, socialLinks } = contactConfig;
  const { contact: contactCopy } = siteConfig.sections;
  const { footer } = siteConfig;
  const mailto = buildMailto(email);

  return (
    <section className="relative w-full py-40 flex flex-col items-center" id="contact">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-600/5 to-indigo-600/20 -z-10" />

      <div className="w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <span className="text-indigo-400 font-mono text-[10px] uppercase tracking-widest block">
                {contactCopy.eyebrow}
              </span>
              <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-[1] text-white pb-4">
                {contactCopy.headline[0]}
                <br />
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent py-2">
                  {contactCopy.headline[1]}
                </span>
              </h2>
            </div>

            <p className="text-slate-400 text-lg md:text-xl max-w-md leading-relaxed font-medium">
              {contactCopy.description}
            </p>

            <div className="pt-8 flex flex-wrap gap-8">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 hover:text-white transition-colors border-b border-transparent hover:border-white pb-2"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-all group-hover:border-white/20 group-hover:bg-white/10 group-hover:text-white">
                    <SocialIcon name={s.name} className="h-3.5 w-3.5" />
                  </span>
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          <div className="relative z-20 lg:col-span-5 pt-12 lg:pt-32">
            <a
              href={mailto}
              onClick={(e) => {
                e.preventDefault();
                openEmailClient(email);
              }}
              className="group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-black uppercase tracking-[0.35em] text-slate-500">
                  Email
                </span>
                <span className="mt-1.5 block truncate text-lg font-bold text-white md:text-xl">
                  {email}
                </span>
              </div>
              <span className="shrink-0 text-slate-500 transition-colors group-hover:text-white" aria-hidden>
                →
              </span>
            </a>
          </div>
        </div>

        <div className="mt-60 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 hover:opacity-100 transition-opacity duration-1000 pb-20">
          <div className="flex flex-col gap-2 items-center md:items-start text-[9px] font-black uppercase tracking-[0.5em] text-slate-500">
            <span>{footer.copyright}</span>
          </div>

          <div className="text-[9px] font-mono tracking-widest text-slate-600 uppercase">
            {footer.version}
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Contact);
