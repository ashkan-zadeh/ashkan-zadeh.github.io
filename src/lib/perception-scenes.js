// Illustrative camera views. The geometry and labels describe a synthetic scene.
export const sceneWidth = 600;
export const sceneHeight = 180;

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
  { name: 'VAN', kind: 'vehicle', box: [373, 69, 34, 29], accent: 'blue' },
  { name: 'CAR', kind: 'vehicle', box: [412, 108, 65, 39], accent: 'teal' },
  { name: 'CYCLIST', kind: 'cyclist', box: [290, 105, 41, 43], accent: 'gold' },
  { name: 'PERSON', kind: 'pedestrian', box: [519, 94, 24, 47], accent: 'rose' },
];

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

function drawObject(context, object, colours, segmented) {
  const [x, y, w, h] = object.box;
  const colour = segmented ? semantic[object.kind] : colours.ink;
  context.save();
  context.translate(x, y);
  context.scale(w / 100, h / 100);
  context.globalAlpha = segmented ? .82 : .43;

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
    dot(context, 51, 14, 11, colour);
    line(context, [[50, 28], [50, 60], [32, 92]], colour, 13);
    line(context, [[50, 60], [69, 91]], colour, 13);
    line(context, [[51, 35], [25, 59]], colour, 8);
    line(context, [[52, 35], [74, 52]], colour, 8);
  }

  context.restore();
}

function detectionBox(context, object, colours) {
  const [x, y, w, h] = object.box;
  const accent = colours[object.accent];
  context.globalAlpha = .85;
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

function drawFeatures(context, colours) {
  const points = [
    [147, 51], [198, 59], [259, 78], [289, 107], [321, 143], [381, 74],
    [403, 89], [446, 126], [480, 101], [492, 58], [533, 102], [559, 143],
  ];
  context.globalAlpha = .81;
  for (const [x, y] of points) {
    const dx = (x - horizon[0]) * .14;
    const dy = Math.max(6, (y - horizon[1]) * .26);
    const end = [x + dx, y + dy];
    const angle = Math.atan2(dy, dx);
    dot(context, x, y, 3.1, colours.teal);
    line(context, [[x, y], end], colours.gold, 1.2);
    line(context, [
      [end[0] - 5 * Math.cos(angle - .55), end[1] - 5 * Math.sin(angle - .55)],
      end,
      [end[0] - 5 * Math.cos(angle + .55), end[1] - 5 * Math.sin(angle + .55)],
    ], colours.gold);
  }
  context.globalAlpha = 1;
}

function drawTracks(context, colours) {
  for (const object of objects) {
    const [x, y, w, h] = object.box;
    const bottom = [x + w / 2, y + h + 3];
    const direction = (bottom[0] - horizon[0]) * .32;
    const trail = [bottom, [bottom[0] + direction, bottom[1] + 16], [bottom[0] + direction * 2, bottom[1] + 31]];
    context.globalAlpha = .64;
    context.setLineDash([3, 5]);
    line(context, trail, colours[object.accent], 1.4);
    context.setLineDash([]);
    for (const [px, py] of trail.slice(1)) dot(context, px, py, 2, colours[object.accent]);
  }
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

export function drawPerceptionScene(canvas, view, theme) {
  const context = canvas.getContext('2d');
  if (!context) return;

  context.setTransform(canvas.width / sceneWidth, 0, 0, canvas.height / sceneHeight, 0, 0);
  context.clearRect(0, 0, sceneWidth, sceneHeight);
  const colours = palettes[theme] ?? palettes.light;
  const segmented = view === 'segmentation';

  drawStreet(context, colours, segmented);
  for (const object of objects) drawObject(context, object, colours, segmented);

  if (view === 'features') drawFeatures(context, colours);
  if (view === 'tracking') drawTracks(context, colours);
  if (view === 'detection' || view === 'tracking') {
    for (const object of objects) detectionBox(context, object, colours);
  }
  if (segmented) drawLegend(context, colours);
}
