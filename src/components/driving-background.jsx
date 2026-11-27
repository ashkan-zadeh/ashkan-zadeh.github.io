'use client';

import { useEffect, useRef } from 'react';
import { mountDrivingScene } from '../lib/driving-scene';
import { BackgroundToggle, useBackgroundPlayback } from './background-playback';

export default function DrivingBackground() {
  const canvas = useRef(null);
  const scene = useRef(null);
  const { paused } = useBackgroundPlayback();

  useEffect(() => {
    scene.current = mountDrivingScene(canvas.current);

    return () => {
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.setPaused(paused);
  }, [paused]);

  return (
    <>
      <canvas className="hero-canvas" ref={canvas} aria-hidden="true" />
      <BackgroundToggle className="hero-playback" />
    </>
  );
}
