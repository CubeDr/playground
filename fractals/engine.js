export const FRACTAL_TYPES = ['mandelbrot', 'julia', 'burningShip'];

export const PALETTES = ['cosmic', 'ember', 'emerald', 'monochrome'];

export const DEFAULT_JULIA_C = { re: -0.7269, im: 0.1889 };

export const BOOKMARKS = [
  {
    id: 'overview',
    type: 'mandelbrot',
    centerX: -0.5,
    centerY: 0,
    zoom: 1,
    maxIter: 200,
    juliaC: DEFAULT_JULIA_C,
  },
  {
    id: 'seahorse',
    type: 'mandelbrot',
    centerX: -0.743643887,
    centerY: 0.131825904,
    zoom: 220,
    maxIter: 420,
    juliaC: DEFAULT_JULIA_C,
  },
  {
    id: 'elephant',
    type: 'mandelbrot',
    centerX: 0.2817179219,
    centerY: 0.5771052841,
    zoom: 38,
    maxIter: 320,
    juliaC: DEFAULT_JULIA_C,
  },
  {
    id: 'spiral',
    type: 'mandelbrot',
    centerX: -0.7453,
    centerY: 0.1127,
    zoom: 95,
    maxIter: 360,
    juliaC: DEFAULT_JULIA_C,
  },
  {
    id: 'minibrot',
    type: 'mandelbrot',
    centerX: -1.7497591451,
    centerY: 0.0000000037,
    zoom: 1800,
    maxIter: 480,
    juliaC: DEFAULT_JULIA_C,
  },
  {
    id: 'juliaSpiral',
    type: 'julia',
    centerX: 0,
    centerY: 0,
    zoom: 1.15,
    maxIter: 260,
    juliaC: { re: -0.7269, im: 0.1889 },
  },
  {
    id: 'burningShipView',
    type: 'burningShip',
    centerX: -1.755,
    centerY: -0.028,
    zoom: 18,
    maxIter: 280,
    juliaC: DEFAULT_JULIA_C,
  },
];

const PALETTE_STOPS = {
  cosmic: [
    [0.0, [9, 13, 30]],
    [0.18, [29, 78, 216]],
    [0.42, [124, 58, 237]],
    [0.68, [34, 211, 238]],
    [0.88, [224, 242, 254]],
    [1.0, [9, 13, 30]],
  ],
  ember: [
    [0.0, [20, 8, 12]],
    [0.2, [127, 29, 29]],
    [0.45, [234, 88, 12]],
    [0.72, [250, 204, 21]],
    [0.9, [254, 249, 195]],
    [1.0, [20, 8, 12]],
  ],
  emerald: [
    [0.0, [5, 22, 20]],
    [0.22, [6, 95, 70]],
    [0.5, [16, 185, 129]],
    [0.78, [94, 234, 212]],
    [0.92, [236, 253, 245]],
    [1.0, [5, 22, 20]],
  ],
  monochrome: [
    [0.0, [10, 14, 24]],
    [0.32, [71, 85, 105]],
    [0.66, [203, 213, 225]],
    [0.86, [248, 250, 252]],
    [1.0, [10, 14, 24]],
  ],
};

function clampByte(v) {
  if (v <= 0) return 0;
  if (v >= 255) return 255;
  return v | 0;
}

/**
 * Compute smooth escape-time iteration count.
 * Returns -1 when the point remains bounded within maxIter.
 */
export function computeEscape(re, im, options = {}) {
  const type = options.type || 'mandelbrot';
  const maxIter = Math.max(10, Math.floor(options.maxIter || 200));
  const juliaC = options.juliaC || DEFAULT_JULIA_C;

  let zr;
  let zi;
  let cr;
  let ci;

  if (type === 'julia') {
    zr = re;
    zi = im;
    cr = juliaC.re;
    ci = juliaC.im;
  } else {
    zr = 0;
    zi = 0;
    cr = re;
    ci = im;
  }

  let zr2 = zr * zr;
  let zi2 = zi * zi;
  let iter = 0;

  if (type === 'burningShip') {
    while (zr2 + zi2 <= 4 && iter < maxIter) {
      const absR = zr < 0 ? -zr : zr;
      const absI = zi < 0 ? -zi : zi;
      zi = 2 * absR * absI + ci;
      zr = zr2 - zi2 + cr;
      zr2 = zr * zr;
      zi2 = zi * zi;
      iter += 1;
    }
  } else {
    while (zr2 + zi2 <= 4 && iter < maxIter) {
      zi = 2 * zr * zi + ci;
      zr = zr2 - zi2 + cr;
      zr2 = zr * zr;
      zi2 = zi * zi;
      iter += 1;
    }
  }

  if (iter >= maxIter) {
    return -1;
  }

  const modulus = Math.sqrt(zr2 + zi2);
  if (modulus > 1) {
    const nu = Math.log(Math.log(modulus)) / Math.LN2;
    const smooth = iter + 1 - nu;
    return Number.isFinite(smooth) && smooth >= 0 ? smooth : iter;
  }
  return iter;
}

/**
 * Map smooth escape value to an RGB tuple [r, g, b] in 0..255.
 */
export function paletteColor(escapeValue, maxIter, paletteName = 'cosmic') {
  if (escapeValue < 0) {
    return [5, 7, 13];
  }

  const stops = PALETTE_STOPS[paletteName] || PALETTE_STOPS.cosmic;
  const freq = Math.sqrt(escapeValue) * 0.14;
  const t = ((freq % 1) + 1) % 1;

  for (let i = 0; i < stops.length - 1; i += 1) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (t >= t0 && t <= t1) {
      const local = t1 > t0 ? (t - t0) / (t1 - t0) : 0;
      return [
        clampByte(Math.round(c0[0] + (c1[0] - c0[0]) * local)),
        clampByte(Math.round(c0[1] + (c1[1] - c0[1]) * local)),
        clampByte(Math.round(c0[2] + (c1[2] - c0[2]) * local)),
      ];
    }
  }

  const last = stops[stops.length - 1][1];
  return [clampByte(last[0]), clampByte(last[1]), clampByte(last[2])];
}

/**
 * Convert canvas pixel coordinates to complex plane coordinates.
 */
export function pixelToComplex(px, py, width, height, view) {
  const aspect = width / Math.max(1, height);
  const scaleY = 2.8 / (view.zoom * height);
  const scaleX = (2.8 * aspect) / (view.zoom * width);
  return {
    re: view.centerX + (px - width * 0.5) * scaleX,
    im: view.centerY + (py - height * 0.5) * scaleY,
  };
}

/**
 * Render fractal into RGBA Uint8ClampedArray buffer.
 * Supports progressive sampling via step > 1 (e.g. step = 4 while panning).
 */
export function renderFractalBuffer(data, width, height, view, options = {}) {
  const step = Math.max(1, Math.floor(options.step || 1));
  const type = options.type || 'mandelbrot';
  const maxIter = Math.max(10, Math.floor(options.maxIter || 200));
  const palette = options.palette || 'cosmic';
  const juliaC = options.juliaC || DEFAULT_JULIA_C;

  const spanY = 2.8 / view.zoom;
  const spanX = spanY * (width / Math.max(1, height));
  const xStart = view.centerX - spanX * 0.5;
  const yStart = view.centerY - spanY * 0.5;
  const dx = spanX / Math.max(1, width);
  const dy = spanY / Math.max(1, height);

  const escapeOpts = { type, maxIter, juliaC };

  for (let y = 0; y < height; y += step) {
    const im = yStart + (y + step * 0.5) * dy;
    const blockH = Math.min(step, height - y);
    for (let x = 0; x < width; x += step) {
      const re = xStart + (x + step * 0.5) * dx;
      const esc = computeEscape(re, im, escapeOpts);
      const [r, g, b] = paletteColor(esc, maxIter, palette);
      const blockW = Math.min(step, width - x);

      for (let by = 0; by < blockH; by += 1) {
        const rowOffset = (y + by) * width;
        for (let bx = 0; bx < blockW; bx += 1) {
          const idx = (rowOffset + x + bx) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }
    }
  }
}
