import { useEffect, useState } from 'react';
import {
  DEFAULT_MODE,
  MUTE_STORAGE_KEY,
  SPACE_MODES,
  SpaceThemeContext,
  STORAGE_KEY,
} from './spaceThemeContextValue';
import { setAudioMuted } from '../utils/spaceAudio';

const VALID_MODES = new Set(SPACE_MODES.map((m) => m.id));

function readInitialMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && VALID_MODES.has(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_MODE;
}

function readInitialMute() {
  try {
    const muted = localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
    setAudioMuted(muted);
    return muted;
  } catch {
    return false;
  }
}

export function SpaceThemeProvider({ children }) {
  const [mode, setModeState] = useState(readInitialMode);
  const [isMuted, setIsMutedState] = useState(readInitialMute);

  useEffect(() => {
    setAudioMuted(isMuted);
  }, [isMuted]);

  const setMode = (nextMode) => {
    const resolved = VALID_MODES.has(nextMode) ? nextMode : DEFAULT_MODE;
    setModeState(resolved);
    try {
      localStorage.setItem(STORAGE_KEY, resolved);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleMode = () => {
    setMode(mode === 'lunar' ? 'planets' : 'lunar');
  };

  const setIsMuted = (nextMuted) => {
    const resolved = Boolean(nextMuted);
    setIsMutedState(resolved);
    setAudioMuted(resolved);
    try {
      localStorage.setItem(MUTE_STORAGE_KEY, String(resolved));
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <SpaceThemeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        isMuted,
        setIsMuted,
        toggleMute,
        soundOn: !isMuted,
        toggleSound: toggleMute,
        isLunar: mode === 'lunar',
        isPlanets: mode === 'planets',
      }}
    >
      {children}
    </SpaceThemeContext.Provider>
  );
}
