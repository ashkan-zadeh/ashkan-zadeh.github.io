import { drawNeuralNetwork } from './neural-network';

// Illustrative camera views. The geometry and labels describe a synthetic scene.
export const sceneWidth = 822;
export const sceneHeight = 225;
const cameraWidth = 600;

const horizon = [382, 56];
const road = [[316, 62], [424, 62], [597, 174], [37, 174]];
const pavement = [
  [[299, 62], [316, 62], [37, 174], [0, 174], [0, 154]],
  [[424, 62], [439, 62], [600, 145], [600, 174], [597, 174]],
];
const buildings = [
  [83, 46, 47, 36], [138, 33, 51, 48], [198, 47, 42, 32],
  [449, 36, 26, 42], [481, 21, 49, 60], [538, 32, 44, 55],
];
const trees = [[72, 74, 15], [255, 67, 11], [470, 82, 11], [586, 91, 17]];

const objects = [
  {
    name: 'VAN', kind: 'vehicle', accent: 'blue', size: [34, 29],
    from: [367, 66], to: [383, 123], duration: 8.4, offset: .28,
  },
  {
    name: 'CAR', kind: 'vehicle', accent: 'teal', size: [65, 39],
    from: [393, 83], to: [469, 131], duration: 6.8, offset: .55,
  },
  {
    name: 'CYCLIST', kind: 'cyclist', accent: 'gold', size: [41, 43],
    from: [335, 83], to: [258, 129], duration: 7.2, offset: .61,
  },
  {
    name: 'PERSON', kind: 'pedestrian', accent: 'rose', size: [24, 47],
    from: [477, 78], to: [560, 111], duration: 8.8, offset: .50,
  },
];

function boundsAt(object, progress) {
  const scale = .62 + progress * .44;
  return [
    object.from[0] + (object.to[0] - object.from[0]) * progress,
    object.from[1] + (object.to[1] - object.from[1]) * progress,
    object.size[0] * scale,
    object.size[1] * scale,
  ];
}

function movingObjects(seconds) {
  return objects.map((object) => {
    const progress = (seconds / object.duration + object.offset) % 1;
    return {
      ...object,
      progress,
      box: boundsAt(object, progress),
      visibility: Math.min(1, progress * 9, (1 - progress) * 9),
    };
  });
}

const palettes = {
  light: {
    ink: '#565668', quiet: '#7d7e8c', paper: '#f8f7f4', ground: '#d8dbe4',
    pavement: '#e6dfdb', building: '#dbdee5', foliage: '#a9c3b6',
    blue: '#4f68b8', teal: '#197b72', gold: '#94651b', rose: '#a54769',
  },
  dark: {
    ink: '#a9aabb', quiet: '#858594', paper: '#121216', ground: '#2c3242',
    pavement: '#35323e', building: '#2d303b', foliage: '#4a6c65',
    blue: '#8fa8fa', teal: '#62ccb9', gold: '#e3b55a', rose: '#ed94b4',
  },
};

const semantic = {
  road: '#7387c0', pavement: '#b889cb', building: '#8f96bb', foliage: '#7cb591',
  vehicle: '#45b8a8', cyclist: '#deb464', pedestrian: '#d27d9c',
};

function path(context, points, close = false) {
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) context.lineTo(...point);
  if (close) context.closePath();
}

function shape(context, points, colour) {
  context.fillStyle = colour;
  path(context, points, true);
  context.fill();
}

function line(context, points, colour, width = 1) {
  context.strokeStyle = colour;
  context.lineWidth = width;
  path(context, points);
  context.stroke();
}

function dot(context, x, y, radius, colour) {
  context.fillStyle = colour;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

function drawStreet(context, colours, segmented) {
  context.globalAlpha = segmented ? .56 : .52;
  shape(context, road, segmented ? semantic.road : colours.ground);
  for (const slab of pavement) shape(context, slab, segmented ? semantic.pavement : colours.pavement);

  for (const [x, y, w, h] of buildings) {
    context.fillStyle = segmented ? semantic.building : colours.building;
    context.fillRect(x, y, w, h);
  }

  for (const [x, y, radius] of trees) {
    const colour = segmented ? semantic.foliage : colours.foliage;
    dot(context, x, y - radius / 2, radius, colour);
    line(context, [[x, y], [x, y + radius * .8]], colour, 3);
  }

  context.globalAlpha = .38;
  line(context, [road[0], road[3]], colours.quiet);
  line(context, [road[1], road[2]], colours.quiet);
  line(context, [[44, 84], [251, 84], [316, 62]], colours.quiet);
  line(context, [[439, 62], [504, 85], [586, 85]], colours.quiet);

  if (!segmented) {
    context.globalAlpha = .33;
    context.setLineDash([7, 10]);
    line(context, [horizon, [332, 173]], colours.quiet);
    context.setLineDash([]);

    for (const [x, y, w] of buildings) {
      for (let column = x + 7; column < x + w - 5; column += 11) {
        line(context, [[column, y + 9], [column, y + 17]], colours.quiet);
      }
    }
  }
  context.globalAlpha = 1;
}

function drawObject(context, object, colours, segmented, seconds) {
  const [x, y, w, h] = object.box;
  const colour = segmented ? semantic[object.kind] : colours.ink;
  context.save();
  context.translate(x, y);
  context.scale(w / 100, h / 100);
  context.globalAlpha = (segmented ? .82 : .48) * object.visibility;

  if (object.kind === 'vehicle') {
    shape(context, [[7, 43], [20, 29], [31, 9], [71, 9], [82, 29], [94, 45], [94, 87], [7, 87]], colour);
    if (!segmented) {
      shape(context, [[26, 37], [37, 16], [65, 16], [76, 37]], colours.paper);
      line(context, [[13, 64], [27, 64]], colours.paper, 4);
      line(context, [[73, 64], [88, 64]], colours.paper, 4);
    }
  } else if (object.kind === 'cyclist') {
    for (const centre of [23, 77]) {
      context.lineWidth = 4;
      context.strokeStyle = colour;
      context.beginPath();
      context.arc(centre, 76, 17, 0, Math.PI * 2);
      context.stroke();
    }
    line(context, [[23, 76], [42, 48], [55, 75], [23, 76]], colour, 5);
    line(context, [[55, 75], [68, 41], [77, 76]], colour, 5);
    dot(context, 59, 13, 9, colour);
    line(context, [[59, 25], [43, 43], [65, 50]], colour, 8);
  } else {
    const stride = 8 * Math.sin(seconds * 8);
    dot(context, 51, 14, 11, colour);
    line(context, [[50, 28], [50, 60], [32 + stride, 92]], colour, 13);
    line(context, [[50, 60], [69 - stride, 91]], colour, 13);
    line(context, [[51, 35], [25, 59]], colour, 8);
    line(context, [[52, 35], [74, 52]], colour, 8);
  }

  context.restore();
}

function detectionBox(context, object, colours) {
  const [x, y, w, h] = object.box;
  const accent = colours[object.accent];
  context.globalAlpha = .91 * object.visibility;
  context.strokeStyle = accent;
  context.lineWidth = 1;
  context.strokeRect(x, y, w, h);

  const corner = 6;
  line(context, [[x, y + corner], [x, y], [x + corner, y]], accent, 2);
  line(context, [[x + w - corner, y + h], [x + w, y + h], [x + w, y + h - corner]], accent, 2);

  context.font = 'bold 10px monospace';
  context.fillStyle = colours.paper;
  context.fillRect(x - 1, y - 13, context.measureText(object.name).width + 4, 12);
  context.fillStyle = accent;
  context.fillText(object.name, x + 1, y - 3);
  context.globalAlpha = 1;
}

function arrow(context, [x, y], [dx, dy], colour) {
  const end = [x + dx, y + dy];
  const angle = Math.atan2(dy, dx);
  line(context, [[x, y], end], colour, 1.2);
  line(context, [
    [end[0] - 5 * Math.cos(angle - .55), end[1] - 5 * Math.sin(angle - .55)],
    end,
    [end[0] - 5 * Math.cos(angle + .55), end[1] - 5 * Math.sin(angle + .55)],
  ], colour);
}

const features = [[147, 51], [198, 59], [259, 78], [321, 143], [480, 101], [492, 58], [533, 102], [559, 143]];

function drawFeatures(context, colours, detections, seconds) {
  context.globalAlpha = .77;
  for (const [x, y] of features) {
    const dx = (x - horizon[0]) * .14;
    const dy = Math.max(6, (y - horizon[1]) * .26);
    const travel = (seconds * .82 + x / 1200) % 1;
    arrow(context, [x, y], [dx, dy], colours.gold);
    dot(context, x + dx * travel, y + dy * travel, 2.65, colours.teal);
  }

  for (const object of detections) {
    const [x, y, w, h] = object.box;
    const [nextX, nextY] = boundsAt(object, Math.min(1, object.progress + .24));
    context.globalAlpha = .9 * object.visibility;
    const point = [x + w * .55, y + h * .31];
    dot(context, ...point, 3.3, colours.teal);
    arrow(context, point, [nextX - x, nextY - y], colours.gold);
  }
  context.globalAlpha = 1;
}

function drawTracks(context, colours, detections) {
  for (const object of detections) {
    const trail = [];
    for (const delay of [0, .65, 1.35, 2.1]) {
      const phase = object.progress - delay / object.duration;
      if (phase < 0) break;
      const [x, y, w, h] = boundsAt(object, phase);
      trail.push([x + w / 2, y + h + 3]);
    }
    if (trail.length < 2) continue;

    context.globalAlpha = .77 * object.visibility;
    context.setLineDash([3, 4]);
    line(context, trail, colours[object.accent], 1.6);
    context.setLineDash([]);
    for (const [x, y] of trail.slice(1)) dot(context, x, y, 2, colours[object.accent]);
  }
  context.globalAlpha = 1;
}

function drawAttention(context, detections, colours, seconds) {
  // Normalised illustrative weights highlight different objects over time.
  const tokens = detections.map((object, i) => {
    const [x, y, w, h] = object.box;
    return {
      x: x + w / 2,
      y: y + h / 2,
      weight: Math.exp(1.8 * Math.cos(seconds * 1.7 + i * 1.8)) * object.visibility,
    };
  });
  const total = tokens.reduce((sum, token) => sum + token.weight, 0);
  if (total === 0) return;

  for (let y = 53; y < 173; y += 10) {
    for (let x = 277; x < 596; x += 10) {
      let weight = 0;
      for (const token of tokens) {
        const dx = x - token.x;
        const dy = y - token.y;
        weight += (token.weight / total) * Math.exp(-(dx * dx + dy * dy) / 1350);
      }
      if (weight < .04) continue;
      context.globalAlpha = Math.min(.68, weight * 1.12);
      context.fillStyle = weight > .36 ? colours.rose : colours.gold;
      context.fillRect(x - 3.8, y - 3.8, 7.6, 7.6);
    }
  }

  const strongest = tokens.reduce((best, token) => token.weight > best.weight ? token : best);
  context.globalAlpha = .86;
  context.strokeStyle = colours.rose;
  context.lineWidth = 1.45;
  context.beginPath();
  context.arc(strongest.x, strongest.y, 15 + 4 * Math.sin(seconds * 3.5), 0, Math.PI * 2);
  context.stroke();
  context.font = 'bold 10px monospace';
  context.fillStyle = colours.rose;
  context.fillText('ATTENTION', 383, 42);
  context.globalAlpha = 1;
}

function drawLegend(context, colours) {
  context.font = '10px monospace';
  let x = 246;
  for (const name of ['road', 'vehicle', 'cyclist', 'pedestrian', 'vegetation']) {
    const swatch = name === 'vegetation' ? semantic.foliage : semantic[name];
    context.fillStyle = swatch;
    context.fillRect(x, 5, 8, 8);
    context.fillStyle = colours.ink;
    context.fillText(name, x + 12, 12);
    x += 22 + context.measureText(name).width;
  }
}

export function drawPerceptionScene(canvas, view, theme, seconds, compact) {
  const width = compact ? cameraWidth : sceneWidth;
  if (canvas.width !== width * 2) canvas.width = width * 2;
  const context = canvas.getContext('2d');
  if (!context) return;

  context.setTransform(canvas.width / width, 0, 0, canvas.height / sceneHeight, 0, 0);
  context.clearRect(0, 0, width, sceneHeight);
  const colours = palettes[theme] ?? palettes.light;
  const combined = view === 'combined';
  const segmented = combined || view === 'segmentation';
  const attention = combined || view === 'attention';
  const detections = movingObjects(seconds);

  drawNeuralNetwork(context, {
    x: compact ? 22 : 32,
    y: compact ? 6 : 19,
    width: compact ? 340 : 358,
    height: compact ? 158 : 191,
  }, seconds, theme);

  context.save();
  context.translate(compact ? 0 : 223, 22);
  drawStreet(context, colours, segmented);
  if (attention) drawAttention(context, detections, colours, seconds);
  for (const object of detections) drawObject(context, object, colours, segmented, seconds);

  if (combined || view === 'features') drawFeatures(context, colours, detections, seconds);
  if (view === 'attention') drawTracks(context, colours, detections);
  if (attention || view === 'detection') {
    for (const object of detections) detectionBox(context, object, colours);
  }
  if (segmented) drawLegend(context, colours);
  context.restore();
}
