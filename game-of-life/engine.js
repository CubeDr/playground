/**
 * Conway's Game of Life simulation engine (B3/S23) with age & trail tracking.
 */

export const PATTERNS = {
  gosperGun: {
    width: 36,
    height: 9,
    cells: [
      [24, 0],
      [22, 1], [24, 1],
      [12, 2], [13, 2], [20, 2], [21, 2], [34, 2], [35, 2],
      [11, 3], [15, 3], [20, 3], [21, 3], [34, 3], [35, 3],
      [0, 4], [1, 4], [10, 4], [16, 4], [20, 4], [21, 4],
      [0, 5], [1, 5], [10, 5], [14, 5], [16, 5], [17, 5], [22, 5], [24, 5],
      [10, 6], [16, 6], [24, 6],
      [11, 7], [15, 7],
      [12, 8], [13, 8],
    ],
  },
  pulsar: {
    width: 13,
    height: 13,
    cells: [
      [2, 0], [3, 0], [4, 0], [8, 0], [9, 0], [10, 0],
      [0, 2], [5, 2], [7, 2], [12, 2],
      [0, 3], [5, 3], [7, 3], [12, 3],
      [0, 4], [5, 4], [7, 4], [12, 4],
      [2, 5], [3, 5], [4, 5], [8, 5], [9, 5], [10, 5],
      [2, 7], [3, 7], [4, 7], [8, 7], [9, 7], [10, 7],
      [0, 8], [5, 8], [7, 8], [12, 8],
      [0, 9], [5, 9], [7, 9], [12, 9],
      [0, 10], [5, 10], [7, 10], [12, 10],
      [2, 12], [3, 12], [4, 12], [8, 12], [9, 12], [10, 12],
    ],
  },
  rPentomino: {
    width: 3,
    height: 3,
    cells: [
      [1, 0], [2, 0],
      [0, 1], [1, 1],
      [1, 2],
    ],
  },
  acorn: {
    width: 7,
    height: 3,
    cells: [
      [1, 0],
      [3, 1],
      [0, 2], [1, 2], [4, 2], [5, 2], [6, 2],
    ],
  },
  glider: {
    width: 3,
    height: 3,
    cells: [
      [1, 0],
      [2, 1],
      [0, 2], [1, 2], [2, 2],
    ],
  },
  lwss: {
    width: 5,
    height: 4,
    cells: [
      [1, 0], [4, 0],
      [0, 1],
      [0, 2], [4, 2],
      [0, 3], [1, 3], [2, 3], [3, 3],
    ],
  },
  pentadecathlon: {
    width: 10,
    height: 3,
    cells: [
      [2, 0], [7, 0],
      [0, 1], [1, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [9, 1],
      [2, 2], [7, 2],
    ],
  },
};

export class LifeEngine {
  constructor(cols = 64, rows = 40) {
    this.cols = cols;
    this.rows = rows;
    this.wrap = true;
    this.generation = 0;
    this.population = 0;
    this.allocate();
  }

  allocate() {
    const size = this.cols * this.rows;
    this.cells = new Uint8Array(size);
    this.nextCells = new Uint8Array(size);
    this.ages = new Uint16Array(size);
    this.nextAges = new Uint16Array(size);
    this.trails = new Float32Array(size);
  }

  resize(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.generation = 0;
    this.population = 0;
    this.allocate();
  }

  clear() {
    this.cells.fill(0);
    this.nextCells.fill(0);
    this.ages.fill(0);
    this.nextAges.fill(0);
    this.trails.fill(0);
    this.generation = 0;
    this.population = 0;
  }

  randomize(density = 0.28) {
    this.clear();
    let count = 0;
    const len = this.cells.length;
    for (let i = 0; i < len; i++) {
      if (Math.random() < density) {
        this.cells[i] = 1;
        this.ages[i] = 1;
        count += 1;
      }
    }
    this.population = count;
  }

  index(col, row) {
    return row * this.cols + col;
  }

  getCell(col, row) {
    if (col < 0 || col >= this.cols || row < 0 || row >= this.rows) return 0;
    return this.cells[this.index(col, row)];
  }

  setCell(col, row, alive) {
    if (col < 0 || col >= this.cols || row < 0 || row >= this.rows) return false;
    const idx = this.index(col, row);
    const nextVal = alive ? 1 : 0;
    const prevVal = this.cells[idx];
    if (prevVal === nextVal) return false;

    this.cells[idx] = nextVal;
    if (nextVal === 1) {
      this.ages[idx] = 1;
      this.population += 1;
    } else {
      this.ages[idx] = 0;
      this.population -= 1;
    }
    return true;
  }

  loadPattern(patternKey) {
    const pattern = PATTERNS[patternKey];
    if (!pattern) return false;
    this.clear();
    const offsetX = Math.floor((this.cols - pattern.width) / 2);
    const offsetY = Math.floor((this.rows - pattern.height) / 2);
    for (const [x, y] of pattern.cells) {
      this.setCell(offsetX + x, offsetY + y, 1);
    }
    return true;
  }

  step() {
    const cols = this.cols;
    const rows = this.rows;
    const wrap = this.wrap;
    const cells = this.cells;
    const nextCells = this.nextCells;
    const ages = this.ages;
    const nextAges = this.nextAges;
    const trails = this.trails;

    let aliveCount = 0;

    for (let r = 0; r < rows; r++) {
      const rUp = r === 0 ? (wrap ? rows - 1 : -1) : r - 1;
      const rDown = r === rows - 1 ? (wrap ? 0 : -1) : r + 1;
      const rowOffset = r * cols;
      const upOffset = rUp >= 0 ? rUp * cols : -1;
      const downOffset = rDown >= 0 ? rDown * cols : -1;

      for (let c = 0; c < cols; c++) {
        const cLeft = c === 0 ? (wrap ? cols - 1 : -1) : c - 1;
        const cRight = c === cols - 1 ? (wrap ? 0 : -1) : c + 1;

        let neighbors = 0;
        if (upOffset >= 0) {
          if (cLeft >= 0) neighbors += cells[upOffset + cLeft];
          neighbors += cells[upOffset + c];
          if (cRight >= 0) neighbors += cells[upOffset + cRight];
        }
        if (cLeft >= 0) neighbors += cells[rowOffset + cLeft];
        if (cRight >= 0) neighbors += cells[rowOffset + cRight];
        if (downOffset >= 0) {
          if (cLeft >= 0) neighbors += cells[downOffset + cLeft];
          neighbors += cells[downOffset + c];
          if (cRight >= 0) neighbors += cells[downOffset + cRight];
        }

        const idx = rowOffset + c;
        const isAlive = cells[idx] === 1;

        if (isAlive ? (neighbors === 2 || neighbors === 3) : neighbors === 3) {
          nextCells[idx] = 1;
          nextAges[idx] = isAlive ? Math.min(65535, ages[idx] + 1) : 1;
          trails[idx] = 0;
          aliveCount += 1;
        } else {
          nextCells[idx] = 0;
          nextAges[idx] = 0;
          if (isAlive) {
            trails[idx] = 1.0;
          } else if (trails[idx] > 0.02) {
            trails[idx] *= 0.78;
          } else {
            trails[idx] = 0;
          }
        }
      }
    }

    this.cells = nextCells;
    this.nextCells = cells;
    this.ages = nextAges;
    this.nextAges = ages;
    this.generation += 1;
    this.population = aliveCount;
  }
}
