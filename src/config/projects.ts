import focusGardenImg from '../assets/projects/focusgarden.png';
import omadaCraftImg from '../assets/projects/omadacraft-opt.jpg';
import spaceKeepImg from '../assets/projects/spacekeep-opt.jpg';
import spacekeepRpcImg from '../assets/projects/spacekeep-rpc.png';
import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'SpaceKeep',
    color: 'from-red-600',
    border: 'hover:border-red-500/40',
    tag: 'Service',
    desc: 'API & Infrastructure monitoring.',
    image: spaceKeepImg,
    url: 'https://spacekeep.dev',
  },
  {
    id: 2,
    title: 'Focus Garden',
    color: 'from-rose-600',
    border: 'hover:border-rose-500/40',
    tag: 'Chrome Extension',
    desc: 'Chrome extension for focus & productivity.',
    image: focusGardenImg,
    imageFit: 'contain',
    imagePosition: 'top',
    url: 'https://focus-garden.spacekeep.dev',
  },
  {
    id: 3,
    title: 'SpaceKeep RPC',
    color: 'from-orange-600',
    border: 'hover:border-orange-500/40',
    tag: 'Discord Rich Presence',
    desc: 'Discord Rich Presence via CLI',
    image: spacekeepRpcImg,
    imageFit: 'contain',
    imagePosition: 'center',
    url: '',
  },
  {
    id: 4,
    title: 'OmadaCraft Network',
    color: 'from-amber-600',
    border: 'hover:border-amber-500/40',
    tag: 'Minecraft',
    desc: 'OmadaCraft Network is a Minecraft server network where I coded the website and maintain it. It features a variety of game modes and custom plugins.',
    image: omadaCraftImg,
    url: 'https://omadacraft.pages.dev',
  },
];
