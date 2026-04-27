import { Track } from './types';

export const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'CyberSynth AI',
    albumArt: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000&auto=format&fit=crop',
    duration: 184,
  },
  {
    id: '2',
    title: 'Digital Horizon',
    artist: 'Neural Beats',
    albumArt: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop',
    duration: 212,
  },
  {
    id: '3',
    title: 'Emerald Grid',
    artist: 'DataFlow',
    albumArt: 'https://images.unsplash.com/photo-1510511459019-5dee6d5c3311?q=80&w=1000&auto=format&fit=crop',
    duration: 156,
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const MIN_SPEED = 50;
export const SPEED_INCREMENT = 2;
