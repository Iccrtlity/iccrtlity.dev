export const siteConfig = {
  name: 'iccrtlity',
  domain: 'iccrtlity.dev',
  tagline: 'Independent Developer & Creator',
  avatarUrl:
    'https://avatars.githubusercontent.com/u/231876869?s=400&u=f11bbe267fc7bf7dc743857e5403f0ac07ecd0c3&v=4',

  hero: {
    badge: 'Open for select work',
    headline: ['Resilient', 'Systems,'],
    accentLine: 'by design.',
    description: {
      lead: 'I build',
      highlight: 'fast, secure systems',
      middle: 'and the interfaces that make them feel effortless.',
    },
    ctaLabel: 'Explore the work',
    ctaTarget: 'work',
    secondaryLabel: 'Say hello',
    secondaryTarget: 'contact',
    railLabel: 'Currently shipping',
  },

  marquee: [
    'Infrastructure',
    'Security',
    'Cloud Native',
    'TypeScript',
    'Linux',
    'DevOps',
    'Minecraft Plugins',
  ],

  sections: {
    work: {
      eyebrow: '01 — Selected work',
      title: 'Experiments.',
      blurb:
        'Products I built, shipped and still keep alive. Every one of them runs in production.',
    },
    knowledge: {
      eyebrow: '02 — Capabilities',
      title: 'Knowledge.',
      description:
        'A map of the stacks, patterns, and domains I work in — from low-level Linux to polished React frontends.',
    },
    contact: {
      eyebrow: '03 — Get in touch',
      headline: ['BRING', 'COLOR.'],
      description:
        "I'm always looking for ambitious projects that challenge the boundaries of infrastructure and security.",
    },
  },

  footer: {
    copyright: '© 2026 iccrtlity',
    version: 'Archive v2.6 // 2026.07.04',
  },

  theme: {
    glitchColors: ['#ef4444', '#e11d48', '#ff5a1f'],
    bentoGlowColor: '132, 0, 255',
  },
} as const;
