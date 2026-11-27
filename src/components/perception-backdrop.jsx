'use client';

import { useEffect, useRef } from 'react';
import { mountCanvasAnimation } from '../lib/canvas-animation';
import { drawPerceptionScene, sceneHeight, sceneWidth } from '../lib/perception-scenes';
import { useBackgroundPlayback } from './background-playback';

export default function PerceptionBackdrop({ view, className = 'section-backdrop' }) {
  const canvas = useRef(null);
  const animation = useRef(null);
  const { paused } = useBackgroundPlayback();

  useEffect(() => {
    const element = canvas.current;
    const compact = matchMedia('(max-width: 540px)');
    const scene = mountCanvasAnimation(
      element,
      (seconds, theme) => drawPerceptionScene(element, view, theme, seconds, compact.matches),
      32,
    );

    animation.current = scene;
    compact.addEventListener('change', scene.paint);

    return () => {
      compact.removeEventListener('change', scene.paint);
      scene.dispose();
      animation.current = null;
    };
  }, [view]);

  useEffect(() => {
    animation.current.setPaused(paused);
  }, [paused, view]);

  return (
    <canvas
      aria-hidden="true"
      className={className}
      data-perception-view={view}
      height={sceneHeight * 2}
      ref={canvas}
      width={sceneWidth * 2}
    />
  );
}
