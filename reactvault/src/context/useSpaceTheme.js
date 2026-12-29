import { useContext } from 'react';
import { SpaceThemeContext } from './spaceThemeContextValue';

export function useSpaceTheme() {
  const ctx = useContext(SpaceThemeContext);
  if (!ctx) {
    throw new Error('useSpaceTheme must be used inside a SpaceThemeProvider');
  }
  return ctx;
}
