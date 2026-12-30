export const FACES = ['U', 'D', 'F', 'B', 'L', 'R'];

export const FACE_COLORS = {
  U: '#f8fafc', // White
  D: '#facc15', // Yellow
  F: '#22c55e', // Green
  B: '#3b82f6', // Blue
  L: '#f97316', // Orange
  R: '#ef4444', // Red
};

// Exact 3D right-handed coordinate mapping matching CSS 3D face transforms.
// +X = Right (R), +Y = Up (U), +Z = Front (F).
// Each face's 3x3 stickers (0..8) run left->right (col 0..2), top->bottom (row 0..2).
const FACE_BASIS = {
  F: { normal: [0, 0, 1], right: [1, 0, 0], down: [0, -1, 0] },
  B: { normal: [0, 0, -1], right: [-1, 0, 0], down: [0, -1, 0] },
  R: { normal: [1, 0, 0], right: [0, 0, -1], down: [0, -1, 0] },
  L: { normal: [-1, 0, 0], right: [0, 0, 1], down: [0, -1, 0] },
  U: { normal: [0, 1, 0], right: [1, 0, 0], down: [0, 0, 1] },
  D: { normal: [0, -1, 0], right: [1, 0, 0], down: [0, 0, -1] },
};

// Clockwise rotation of (x, y, z) when looking at the face from outside.
const FACE_ROTATE_CW = {
  U: (x, y, z) => [-z, y, x],
  D: (x, y, z) => [z, y, -x],
  F: (x, y, z) => [y, -x, z],
  B: (x, y, z) => [-y, x, z],
  R: (x, y, z) => [x, z, -y],
  L: (x, y, z) => [x, -z, y],
};

function normalToFace(nx, ny, nz) {
  if (ny === 1) return 'U';
  if (ny === -1) return 'D';
  if (nz === 1) return 'F';
  if (nz === -1) return 'B';
  if (nx === -1) return 'L';
  return 'R';
}

function stickerPos(face, idx) {
  const { normal, right, down } = FACE_BASIS[face];
  const u = (idx % 3) - 1;
  const v = Math.floor(idx / 3) - 1;
  return [
    normal[0] + u * right[0] + v * down[0],
    normal[1] + u * right[1] + v * down[1],
    normal[2] + u * right[2] + v * down[2],
  ];
}

// Exact CSS 3D rotation spec matching FACE_ROTATE_CW (CSS +Y points down, engine +Y points up).
export const FACE_TURN_SPEC = {
  U: { axis: 'Y', layerAxis: 'y', layerVal: 1, cwDeg: -90 },
  D: { axis: 'Y', layerAxis: 'y', layerVal: -1, cwDeg: 90 },
  F: { axis: 'Z', layerAxis: 'z', layerVal: 1, cwDeg: 90 },
  B: { axis: 'Z', layerAxis: 'z', layerVal: -1, cwDeg: -90 },
  R: { axis: 'X', layerAxis: 'x', layerVal: 1, cwDeg: 90 },
  L: { axis: 'X', layerAxis: 'x', layerVal: -1, cwDeg: -90 },
};

function posToStickerIndex(face, x, y, z) {
  const { right, down } = FACE_BASIS[face];
  const u = x * right[0] + y * right[1] + z * right[2];
  const v = x * down[0] + y * down[1] + z * down[2];
  return (v + 1) * 3 + (u + 1);
}

export function getCubieStickerIndex(face, x, y, z) {
  return posToStickerIndex(face, x, y, z);
}

export function generateScrambleMoves(movesCount = 20) {
  const moves = [];
  let lastFace = null;

  for (let i = 0; i < movesCount; i += 1) {
    const choices = FACES.filter((f) => f !== lastFace);
    const face = choices[Math.floor(Math.random() * choices.length)];
    const dir = Math.random() < 0.5 ? 1 : -1;
    moves.push(dir === 1 ? face : `${face}'`);
    lastFace = face;
  }

  return moves;
}

// Precompute exact sticker destination maps for each face's CW turn.
const CW_MAPS = {};
for (const turnFace of FACES) {
  const { normal: tn } = FACE_BASIS[turnFace];
  const rot = FACE_ROTATE_CW[turnFace];
  const mapping = [];

  for (const face of FACES) {
    const { normal: fn } = FACE_BASIS[face];
    for (let i = 0; i < 9; i += 1) {
      const [px, py, pz] = stickerPos(face, i);
      const layerDot = px * tn[0] + py * tn[1] + pz * tn[2];
      if (layerDot === 1) {
        const [npx, npy, npz] = rot(px, py, pz);
        const [nnx, nny, nnz] = rot(fn[0], fn[1], fn[2]);
        const toFace = normalToFace(nnx, nny, nnz);
        const toIndex = posToStickerIndex(toFace, npx, npy, npz);
        mapping.push({ fromFace: face, fromIndex: i, toFace, toIndex });
      }
    }
  }

  CW_MAPS[turnFace] = mapping;
}

export class RubiksCubeEngine {
  constructor() {
    this.state = {};
    this.history = [];
    this.reset();
  }

  reset() {
    for (const f of FACES) {
      this.state[f] = Array(9).fill(f);
    }
    this.history = [];
  }

  cloneState() {
    const copy = {};
    for (const f of FACES) {
      copy[f] = this.state[f].slice();
    }
    return copy;
  }

  /**
   * Rotate a face: dir = 1 (clockwise), -1 (counter-clockwise).
   */
  rotateFace(face, dir = 1, { record = true } = {}) {
    if (!CW_MAPS[face]) return false;
    const mapping = CW_MAPS[face];
    const prev = this.cloneState();

    if (dir === 1) {
      for (const m of mapping) {
        this.state[m.toFace][m.toIndex] = prev[m.fromFace][m.fromIndex];
      }
    } else {
      for (const m of mapping) {
        this.state[m.fromFace][m.fromIndex] = prev[m.toFace][m.toIndex];
      }
    }

    if (record) {
      this.history.push(dir === 1 ? face : `${face}'`);
    }
    return true;
  }

  applyMove(notation, options = {}) {
    const trimmed = String(notation || '').trim();
    if (!trimmed) return false;
    const face = trimmed[0].toUpperCase();
    if (!CW_MAPS[face]) return false;

    if (trimmed.endsWith('2')) {
      this.rotateFace(face, 1, { record: false });
      this.rotateFace(face, 1, { record: false });
      if (options.record !== false) {
        this.history.push(`${face}2`);
      }
      return true;
    }

    const dir = trimmed.endsWith("'") ? -1 : 1;
    return this.rotateFace(face, dir, options);
  }

  undo() {
    const last = this.history.pop();
    if (!last) return null;
    const face = last[0];
    if (last.endsWith('2')) {
      this.rotateFace(face, 1, { record: false });
      this.rotateFace(face, 1, { record: false });
    } else {
      const invDir = last.endsWith("'") ? 1 : -1;
      this.rotateFace(face, invDir, { record: false });
    }
    return last;
  }

  scramble(movesCount = 20) {
    this.reset();
    const moves = generateScrambleMoves(movesCount);

    for (const notation of moves) {
      this.applyMove(notation);
    }

    if (this.isSolved()) {
      this.rotateFace('R', 1, { record: true });
      moves.push('R');
    }
    return moves;
  }

  isSolved() {
    for (const f of FACES) {
      const stickers = this.state[f];
      const target = stickers[4];
      for (let i = 0; i < 9; i += 1) {
        if (stickers[i] !== target) return false;
      }
    }
    return true;
  }

  getMoves() {
    return this.history.slice();
  }
}
