export function mountCanvasAnimation(canvas, render, frameInterval = 0) {
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };

  let elapsed = 0;
  let previous = 0;
  let nextPaint = 0;
  let frame = null;
  let visible = false;
  let paused = false;

  function paint() {
    render(reducedMotion.matches ? 0 : elapsed, root.dataset.theme);
  }

  function tick(now) {
    elapsed += Math.min((now - previous) / 1000, .05);
    previous = now;
    if (now >= nextPaint) {
      paint();
      nextPaint = now + frameInterval;
    }
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    if (frame === null) return;
    cancelAnimationFrame(frame);
    frame = null;
  }

  function updatePlayback() {
    if (!visible || paused || reducedMotion.matches || document.hidden) {
      stop();
    } else if (frame === null) {
      previous = performance.now();
      nextPaint = previous;
      frame = requestAnimationFrame(tick);
    }
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  });
  const theme = new MutationObserver(paint);

  paint();
  intersection.observe(canvas);
  theme.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', updatePlayback, options);
  reducedMotion.addEventListener('change', () => {
    updatePlayback();
    paint();
  }, options);

  return {
    paint,
    setPaused(value) {
      paused = value;
      updatePlayback();
    },
    dispose() {
      stop();
      intersection.disconnect();
      theme.disconnect();
      listeners.abort();
    },
  };
}
