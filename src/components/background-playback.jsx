'use client';

import { Pause, Play } from 'lucide-react';
import { createContext, useContext, useState } from 'react';

const playback = createContext(null);

export function BackgroundPlayback({ children }) {
  const [paused, setPaused] = useState(false);

  return <playback.Provider value={{ paused, setPaused }}>{children}</playback.Provider>;
}

export function useBackgroundPlayback() {
  return useContext(playback);
}

export function BackgroundToggle({ className }) {
  const { paused, setPaused } = useBackgroundPlayback();
  const label = paused ? 'Play background animations' : 'Pause background animations';

  return (
    <button
      aria-label={label}
      className={`icon-button background-playback ${className}`}
      onClick={() => setPaused((value) => !value)}
      title={label}
      type="button"
    >
      {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
    </button>
  );
}
