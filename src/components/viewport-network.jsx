'use client';

import { useEffect, useRef } from 'react';
import { mountCanvasAnimation } from '../lib/canvas-animation';
import { drawNeuralNetwork } from '../lib/neural-network';
import { useBackgroundPlayback } from './background-playback';

export default function ViewportNetwork() {
  const canvas = useRef(null);
  const animation = useRef(null);
  const { paused } = useBackgroundPlayback();

  useEffect(() => {
    const element = canvas.current;
    const context = element.getContext('2d');
    if (!context) return;

    let width = 0;
    let height = 0;

    function resize() {
      width = element.clientWidth;
      height = element.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      element.width = Math.round(width * scale);
      element.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
    }

    function paint(seconds, theme) {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      drawNeuralNetwork(context, {
        x: width * .035,
        y: height * .035,
        width: width * .93,
        height: height * .93,
      }, seconds, theme);
    }

    resize();
    const scene = mountCanvasAnimation(element, paint, 32);
    animation.current = scene;

    const dimensions = new ResizeObserver(() => {
      resize();
      scene.paint();
    });
    dimensions.observe(element);

    return () => {
      dimensions.disconnect();
      scene.dispose();
      animation.current = null;
    };
  }, []);

  useEffect(() => {
    animation.current?.setPaused(paused);
  }, [paused]);

  return <canvas aria-hidden="true" className="viewport-network" ref={canvas} />;
}
