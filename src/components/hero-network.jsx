'use client';

import { useEffect, useRef } from 'react';
import { mountConnectome } from '../lib/connectome';

export default function HeroNetwork() {
  const canvas = useRef(null);

  useEffect(() => mountConnectome(canvas.current), []);

  return <canvas className="hero-canvas" ref={canvas} aria-hidden="true" />;
}
