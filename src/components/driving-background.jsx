'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { mountDrivingScene } from '../lib/driving-scene';

export default function DrivingBackground() {
  const canvas = useRef(null);
  const scene = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    scene.current = mountDrivingScene(canvas.current);
    return () => {
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  function togglePlayback() {
    const nextPaused = !paused;
    scene.current?.setPaused(nextPaused);
    setPaused(nextPaused);
  }

  const label = paused ? 'Play background animation' : 'Pause background animation';

  return (
    <>
      <canvas className="hero-canvas" ref={canvas} aria-hidden="true" />
      <button
        aria-label={label}
        className="icon-button hero-playback"
        onClick={togglePlayback}
        title={label}
        type="button"
      >
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      </button>
    </>
  );
}
