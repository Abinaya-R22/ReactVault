import { createContext } from 'react';

export const SpaceThemeContext = createContext(null);

export const STORAGE_KEY = 'reactvault_space_mode';
export const MUTE_STORAGE_KEY = 'reactvault_space_muted';
export const DEFAULT_MODE = 'lunar';

export const SPACE_MODES = [
  { id: 'lunar', num: '1', label: 'Lunar Moon', icon: '🌙' },
  { id: 'planets', num: '2', label: '3D Planets', icon: '🪐' },
];

export const STAGE_FILTERS = [
  'All Days',
  'Components & Props',
  'Routing & Hooks',
  'Arrays & Objects',
  'Forms & CRUD',
];
