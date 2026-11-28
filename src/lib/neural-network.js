const wideLayers = [5, 7, 7, 5];
const narrowLayers = [4, 6, 6, 4];
const connectionColours = {
  light: { wire: '#617d7b', pulse: '#167e73', focus: '#a26c14' },
  dark: { wire: '#669997', pulse: '#72ddcb', focus: '#efc476' },
};

function disk(context, x, y, radius, colour) {
  context.fillStyle = colour;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

function stroke(context, from, to, colour, width) {
  context.strokeStyle = colour;
  context.lineWidth = width;
  context.beginPath();
  context.moveTo(...from);
  context.lineTo(...to);
  context.stroke();
}

function along(from, to, fraction) {
  return [
    from[0] + (to[0] - from[0]) * fraction,
    from[1] + (to[1] - from[1]) * fraction,
  ];
}

export function drawNeuralNetwork(context, bounds, seconds, theme) {
  const { x, y, width, height } = bounds;
  const colours = connectionColours[theme] ?? connectionColours.light;
  const animationTime = seconds * .35;
  const neuronCounts = width < 480 ? narrowLayers : wideLayers;
  const spacing = height / (neuronCounts[1] - .7);
  const radius = Math.min(9.5, width * .028, spacing * .18);
  const layers = neuronCounts.map((count, layer) => Array.from({ length: count }, (_, i) => {
    const drift = Math.sin(animationTime * 1.8 + layer * 1.4 + i * .9) * spacing * .12;
    return [
      x + radius + layer * (width - radius * 2) / (neuronCounts.length - 1),
      y + height / 2 + (i - (count - 1) / 2) * spacing + drift,
    ];
  }));

  context.save();
  for (let layer = 0; layer < layers.length - 1; layer += 1) {
    for (const [index, from] of layers[layer].entries()) {
      for (const [target, to] of layers[layer + 1].entries()) {
        context.globalAlpha = .23;
        stroke(context, from, to, colours.wire, 1);

        if ((index + target + layer) % 3 !== 0) continue;
        const phase = (animationTime * .66 + layer * .31 + (index * 3 + target) * .11) % 1;
        const lead = along(from, to, phase);
        const tail = along(from, to, Math.max(0, phase - .16));
        const accent = (index + layer) % 2 === 0 ? colours.pulse : colours.focus;
        context.globalAlpha = .69 * Math.min(1, phase * 7, (1 - phase) * 7);
        stroke(context, tail, lead, accent, 1.9);
        disk(context, ...lead, radius * .42, accent);
      }
    }
  }

  for (const [layer, nodes] of layers.entries()) {
    for (const [index, node] of nodes.entries()) {
      const activation = .5 + .5 * Math.sin(animationTime * 4 - layer * 1.7 + index * .9);
      const accent = layer === layers.length - 1 ? colours.focus : colours.pulse;
      context.globalAlpha = .15 + activation * .18;
      disk(context, ...node, radius * (1.8 + activation * .95), accent);
      context.globalAlpha = .54 + activation * .34;
      disk(context, ...node, radius, accent);
    }
  }
  context.restore();
}
