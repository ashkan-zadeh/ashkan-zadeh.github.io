// Adapted from qsimeon.github.io/assets/js/connectome.js under the MIT licence.
// Draw a gentle sensor-style network behind the introduction.
export function mountConnectome(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const listenerOptions = { signal: events.signal };
  const pointer = { x: -1e4, y: -1e4 };
  let w = 0, h = 0, nodes = [], edges = [], spikes = [], colors = {};
  let frame = null, visible = true, lastFire = 0, lastPointerFire = 0;

  // Custom properties hold unresolved light-dark() pairs, so resolve them through a probe element.
  function readColors() {
    const probe = document.createElement("i");
    probe.style.display = "none";
    canvas.parentElement.append(probe);
    const resolve = (v) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color.match(/[\d.]+/g).slice(0, 3).join(","); };
    colors = { node: resolve("--fg-3"), accent: resolve("--accent"), signal: resolve("--signal") };
    probe.remove();
  }
  const rgba = (c, a) => `rgba(${c},${a})`;

  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // jittered grid keeps the graph evenly spread without clumps
    const cell = w < 700 ? 74 : 92;
    nodes = [];
    for (let y = cell / 2; y < h; y += cell) {
      for (let x = cell / 2; x < w; x += cell) {
        if (Math.random() < 0.18) continue;
        nodes.push({
          bx: x + (Math.random() - 0.5) * cell * 0.8, by: y + (Math.random() - 0.5) * cell * 0.8,
          x: 0, y: 0, phase: Math.random() * Math.PI * 2, amp: 3 + Math.random() * 5,
          glow: 0, refractory: 0, links: [],
        });
      }
    }
    const seen = new Set();
    edges = [];
    nodes.forEach((a, i) => {
      nodes.map((b, j) => ({ j, d: Math.hypot(a.bx - b.bx, a.by - b.by) }))
        .filter((n) => n.j !== i && n.d < cell * 1.9)
        .sort((p, q) => p.d - q.d)
        .slice(0, 3)
        .forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (seen.has(key)) return;
          seen.add(key);
          edges.push([i, j]);
          a.links.push(j); nodes[j].links.push(i);
        });
    });
    spikes = [];
    step(0);
  }

  function fire(i, now) {
    const n = nodes[i];
    if (!n || now < n.refractory) return;
    n.glow = 1;
    n.refractory = now + 900;
    n.links.forEach((j) => spikes.length < 90 && spikes.push({ from: i, to: j, t: 0, v: 0.0012 + Math.random() * 0.0012 }));
  }

  function step(now, dt = 16) {
    const t = now * 0.0004;
    nodes.forEach((n) => {
      n.x = n.bx + Math.sin(t + n.phase) * n.amp;
      n.y = n.by + Math.cos(t * 0.8 + n.phase) * n.amp;
      n.glow = Math.max(0, n.glow - dt * 0.0016);
    });
    const reached = [];
    spikes = spikes.filter((s) => {
      s.t += s.v * dt;
      if (s.t < 1) return true;
      if (Math.random() < 0.5) reached.push(s.to);
      return false;
    });
    reached.forEach((i) => fire(i, now));
    if (!motion.matches && now - lastFire > 380) {
      lastFire = now;
      fire(Math.floor(Math.random() * nodes.length), now);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (const [i, j] of edges) {
      const a = nodes[i], b = nodes[j];
      const near = Math.max(0, 1 - Math.hypot((a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y) / 220);
      ctx.strokeStyle = rgba(colors.node, 0.13 + near * 0.25 + Math.max(a.glow, b.glow) * 0.25);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    for (const s of spikes) {
      const a = nodes[s.from], b = nodes[s.to];
      const x = a.x + (b.x - a.x) * s.t, y = a.y + (b.y - a.y) * s.t;
      const tail = Math.max(0, s.t - 0.22);
      const tx = a.x + (b.x - a.x) * tail, ty = a.y + (b.y - a.y) * tail;
      const grad = ctx.createLinearGradient(tx, ty, x, y);
      grad.addColorStop(0, rgba(colors.accent, 0));
      grad.addColorStop(1, rgba(colors.accent, 0.85));
      ctx.strokeStyle = grad; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = rgba(colors.accent, 0.95);
      ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.lineWidth = 1;
    for (const n of nodes) {
      const near = Math.max(0, 1 - Math.hypot(n.x - pointer.x, n.y - pointer.y) / 160);
      if (n.glow > 0.02) {
        ctx.fillStyle = rgba(colors.accent, n.glow * 0.18);
        ctx.beginPath(); ctx.arc(n.x, n.y, 4 + n.glow * 10, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = n.glow > 0.02 ? rgba(colors.accent, 0.5 + n.glow * 0.5) : rgba(near > 0 ? colors.signal : colors.node, 0.4 + near * 0.6);
      ctx.beginPath(); ctx.arc(n.x, n.y, 1.7 + n.glow * 1.6 + near * 1.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  let previous = 0;
  function loop(now) {
    step(now, Math.min(now - previous || 16, 48));
    previous = now;
    draw();
    frame = requestAnimationFrame(loop);
  }

  function play() {
    if (motion.matches || frame !== null || !visible || document.hidden) return;
    previous = performance.now();
    frame = requestAnimationFrame(loop);
  }

  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }

  function redraw() {
    build();
    if (motion.matches) {
      nodes.forEach((node, i) => {
        if (i % 13 === 4) node.glow = 0.65;
      });
    }
    draw();
  }

  const resize = new ResizeObserver(redraw);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) play();
    else pause();
  });
  const theme = new MutationObserver(() => {
    readColors();
    draw();
  });
  const hero = canvas.parentElement;

  hero.addEventListener("pointermove", (event) => {
    if (motion.matches) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    const now = performance.now();
    if (now - lastPointerFire < 220) return;

    lastPointerFire = now;
    let closest = -1;
    let distance = 70;
    nodes.forEach((node, i) => {
      const candidate = Math.hypot(node.x - pointer.x, node.y - pointer.y);
      if (candidate < distance) {
        distance = candidate;
        closest = i;
      }
    });
    if (closest >= 0) fire(closest, now);
  }, listenerOptions);
  hero.addEventListener("pointerleave", () => { pointer.x = pointer.y = -1e4; }, listenerOptions);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
    else play();
  }, listenerOptions);
  motion.addEventListener("change", () => {
    pause();
    redraw();
    play();
  }, listenerOptions);

  readColors();
  redraw();
  resize.observe(canvas);
  intersection.observe(canvas);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  play();

  return () => {
    pause();
    events.abort();
    resize.disconnect();
    intersection.disconnect();
    theme.disconnect();
  };
}
