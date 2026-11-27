'use client';

import { useEffect, useRef } from 'react';
import { mountCanvasAnimation } from '../lib/canvas-animation';
import { drawPerceptionScene, sceneHeight, sceneWidth } from '../lib/perception-scenes';
import { useBackgroundPlayback } from './background-playback';

export default function PerceptionBackdrop({ view }) {
  const canvas = useRef(null);
  const animation = useRef(null);
  const { paused } = useBackgroundPlayback();

  useEffect(() => {
    const element = canvas.current;
    animation.current = mountCanvasAnimation(
      element,
      (seconds, theme) => drawPerceptionScene(element, view, theme, seconds),
      32,
    );

    return () => {
      animation.current.dispose();
      animation.current = null;
    };
  }, [view]);

  useEffect(() => {
    animation.current.setPaused(paused);
  }, [paused, view]);

  return (
    <canvas
      aria-hidden="true"
      className="section-backdrop"
      data-perception-view={view}
      height={sceneHeight * 2}
      ref={canvas}
      width={sceneWidth * 2}
    />
  );
}
