'use client';

import { useEffect, useRef } from 'react';
import { drawPerceptionScene, sceneHeight, sceneWidth } from '../lib/perception-scenes';

export default function PerceptionBackdrop({ view }) {
  const canvas = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const repaint = () => drawPerceptionScene(canvas.current, view, root.dataset.theme);
    repaint();

    const observer = new MutationObserver(repaint);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, [view]);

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
