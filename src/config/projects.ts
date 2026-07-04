import focusGardenImg from '../assets/projects/focusgarden.png';
import omadaCraftImg from '../assets/projects/omadacraft.png';
import spaceKeepImg from '../assets/projects/spacekeep.png';
import spacekeepRpcImg from '../assets/projects/spacekeep-rpc.png';
import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'SpaceKeep',
    color: 'from-indigo-600',
    border: 'hover:border-indigo-500/40',
    tag: 'Service',
    desc: 'API & Infrastructure monitoring.',
    image: spaceKeepImg,
    url: 'https://spacekeep.dev',
  },
  {
    id: 2,
    title: 'Focus Garden',
    color: 'from-purple-600',
    border: 'hover:border-purple-500/40',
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
    color: 'from-pink-600',
    border: 'hover:border-pink-500/40',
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
    color: 'from-cyan-600',
    border: 'hover:border-cyan-500/40',
    tag: 'Minecraft',
    desc: 'OmadaCraft Network is a Minecraft server network where I coded the website and maintain it. It features a variety of game modes and custom plugins.',
    image: omadaCraftImg,
    url: 'https://omadacraft.pages.dev',
  },
];
