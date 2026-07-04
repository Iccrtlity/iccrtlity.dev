import type { SocialLink } from './types';

export const contactConfig = {
  email: 'j@iccrtlity.dev',
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/Iccrtlity' },
    { name: 'Twitter', url: 'https://x.com/Iccrtlity' },
    { name: 'Discord', url: 'https://discord.com/users/1408224231485083708' },
  ] satisfies SocialLink[],
} as const;
