// Decorative top-down driving scene. Coordinates and returns are illustrative.
const palette = {
  light: {
    asphalt: 'rgba(180, 170, 151, .15)',
    shoulder: 'rgba(107, 95, 75, .28)',
    marking: 'rgba(119, 108, 87, .37)',
    lidar: '#3a9286',
    radar: '#a37327',
    beam: 'rgba(183, 134, 44, .23)',
    body: '#4a514e',
    cabin: '#d3ded8',
    tyres: '#303b37',
    lights: '#fff5d8',
  },
  dark: {
    asphalt: 'rgba(73, 74, 78, .18)',
    shoulder: 'rgba(163, 164, 171, .25)',
    marking: 'rgba(176, 177, 184, .32)',
    lidar: '#5fd3c6',
    radar: '#e3b55a',
    beam: 'rgba(227, 181, 90, .24)',
    body: '#adb9b6',
    cabin: '#293638',
    tyres: '#24272b',
    lights: '#fff4d9',
  },
};

const turn = 2 * Math.PI;
const sweepStart = -Math.PI * .76;
const sweepEnd = -Math.PI * .24;

function makeReturns(halfRoad, extent, count) {
  let seed = 71;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  return Array.from({ length: count }, (_, i) => {
    const side = i % 2 === 0 ? 1 : -1;
    const spread = random();
    return {
      x: side * (halfRoad + 4 + spread * spread * 96),
      y: (random() * 2 - 1) * extent,
      radius: .7 + random() * 1.45,
      opacity: .26 + random() * .46,
      radar: i % 7 === 0,
    };
  });
}

function road(context, halfRoad, extent, colours) {
  context.fillStyle = colours.asphalt;
  context.fillRect(-halfRoad, -extent, halfRoad * 2, extent * 2);
  context.lineWidth = 1;
  context.strokeStyle = colours.shoulder;
  context.beginPath();
  for (const side of [-1, 1]) {
    context.moveTo(side * halfRoad, -extent);
    context.lineTo(side * halfRoad, extent);
  }
  context.stroke();

  context.strokeStyle = colours.marking;
  context.setLineDash([13, 19]);
  context.beginPath();
  context.moveTo(0, -extent);
  context.lineTo(0, extent);
  context.stroke();
  context.setLineDash([]);
}

function scan(context, x, y, reach, seconds, colours) {
  const beam = context.createRadialGradient(x, y, 14, x, y, reach);
  beam.addColorStop(0, colours.beam);
  beam.addColorStop(1, 'transparent');
  context.fillStyle = beam;
  context.beginPath();
  context.moveTo(x, y);
  context.arc(x, y, reach, sweepStart, sweepEnd);
  context.closePath();
  context.fill();

  context.lineWidth = 1;
  context.strokeStyle = colours.radar;
  context.globalAlpha = .28;
  for (const fraction of [.32, .62, 1]) {
    context.beginPath();
    context.arc(x, y, reach * fraction, sweepStart, sweepEnd);
    context.stroke();
  }

  // Sweep across the forward radar sector.
  const angle = sweepStart + (sweepEnd - sweepStart) * (.5 + .45 * Math.sin(seconds * 2.4));
  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x + reach * Math.cos(angle), y + reach * Math.sin(angle));
  context.stroke();

  context.strokeStyle = colours.lidar;
  const pulse = (seconds * .44 + .18) % 1;
  context.globalAlpha = .38 * (1 - pulse);
  context.beginPath();
  context.arc(x, y, 26 + pulse * reach * .71, 0, turn);
  context.stroke();
  context.globalAlpha = 1;
}

function vehicle(context, x, y, colours) {
  context.save();
  context.translate(x, y);

  context.fillStyle = colours.tyres;
  for (const side of [-1, 1]) {
    context.fillRect(side * 9 - 2, -14, 4, 8);
    context.fillRect(side * 9 - 2, 8, 4, 8);
  }

  context.fillStyle = colours.body;
  context.beginPath();
  context.roundRect(-9, -20, 18, 40, [5, 5, 4, 4]);
  context.fill();

  context.fillStyle = colours.cabin;
  context.beginPath();
  context.roundRect(-6, -10, 12, 19, 3);
  context.fill();
  context.fillStyle = colours.body;
  context.fillRect(-5, -4, 10, 7);

  context.fillStyle = colours.lights;
  context.fillRect(-6.5, -17, 3, 2);
  context.fillRect(3.5, -17, 3, 2);
  context.fillStyle = colours.radar;
  context.fillRect(-6.5, 16, 3, 2);
  context.fillRect(3.5, 16, 3, 2);
  context.strokeStyle = colours.lidar;
  context.lineWidth = 1.1;
  context.beginPath();
  context.arc(0, -1, 2.2, 0, turn);
  context.stroke();
  context.restore();
}

export function mountDrivingScene(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };

  let width = 0;
  let height = 0;
  let halfRoad = 0;
  let extent = 0;
  let returns = [];
  let colours = palette.light;
  let previous = 0;
  let elapsed = 0;
  let frame = null;
  let visible = false;
  let paused = false;

  function paint() {
    const seconds = reduceMotion.matches ? 0 : elapsed;
    const narrow = width <= 760;
    const progress = (seconds / 13 + .36) % 1;
    const x = halfRoad * .47;
    const y = height * (.72 - 1.48 * progress);
    const reach = narrow ? 101 : 156;

    context.clearRect(0, 0, width, height);
    context.save();
    context.translate(width * (narrow ? .81 : .83), height * .5);
    context.rotate(narrow ? .2 : .29);
    road(context, halfRoad, extent, colours);

    for (const point of returns) {
      const lit = point.y < y && Math.hypot(point.x - x, point.y - y) < reach;
      context.globalAlpha = Math.min(.95, point.opacity + (lit ? .26 : 0));
      context.fillStyle = point.radar ? colours.radar : colours.lidar;
      context.beginPath();
      context.arc(point.x, point.y, point.radius + (lit ? .3 : 0), 0, turn);
      context.fill();
    }
    context.globalAlpha = 1;

    scan(context, x, y, reach, seconds, colours);
    vehicle(context, x, y, colours);
    context.restore();
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    halfRoad = width <= 760 ? 40 : 68;
    extent = height * 1.3;
    returns = makeReturns(halfRoad, extent, width <= 760 ? 190 : 290);

    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    paint();
  }

  function animate(now) {
    elapsed += Math.min((now - previous) / 1000, .05);
    previous = now;
    paint();
    frame = requestAnimationFrame(animate);
  }

  function updatePlayback() {
    const shouldPlay = visible && !paused && !reduceMotion.matches && !document.hidden;
    if (shouldPlay && frame === null) {
      previous = performance.now();
      frame = requestAnimationFrame(animate);
    } else if (!shouldPlay && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }

  function applyTheme() {
    colours = palette[document.documentElement.dataset.theme] ?? palette.light;
    paint();
  }

  const dimensions = new ResizeObserver(resize);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  });
  const theme = new MutationObserver(applyTheme);

  resize();
  applyTheme();
  dimensions.observe(canvas);
  intersection.observe(canvas);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', updatePlayback, options);
  reduceMotion.addEventListener('change', () => {
    updatePlayback();
    paint();
  }, options);

  return {
    setPaused(value) {
      paused = value;
      updatePlayback();
    },
    dispose() {
      paused = true;
      updatePlayback();
      dimensions.disconnect();
      intersection.disconnect();
      theme.disconnect();
      listeners.abort();
    },
  };
}
