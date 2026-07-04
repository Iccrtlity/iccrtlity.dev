export const siteConfig = {
  name: 'iccrtlity',
  domain: 'iccrtlity.dev',
  tagline: 'Independent Developer & Creator',
  avatarUrl:
    'https://avatars.githubusercontent.com/u/231876869?s=400&u=f11bbe267fc7bf7dc743857e5403f0ac07ecd0c3&v=4',

  hero: {
    badge: 'Independent Creator',
    headline: 'iccrtlity.',
    description: {
      lead: 'Architecting',
      highlight: 'resilient systems',
      middle: 'with a focus on',
      accent: 'aesthetic security',
    },
    ctaLabel: 'Explore Work',
    ctaTarget: 'work',
  },

  sections: {
    work: {
      title: 'Experiments',
      eyebrow: null,
    },
    knowledge: {
      title: 'Knowledge',
      description:
        'A map of the stacks, patterns, and domains I work in — from low-level Linux to polished React frontends.',
    },
    contact: {
      eyebrow: '/ Get in touch',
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
    glitchColors: ['#6366f1', '#a855f7', '#ec4899'],
    bentoGlowColor: '132, 0, 255',
  },
} as const;
