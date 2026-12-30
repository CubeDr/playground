export const MIN_MASS = 1;
export const MAX_MASS = 1e12;

export const MASS_PRESETS = [
  { mass: 1, label: '1' },
  { mass: 10, label: '10' },
  { mass: 100, label: '100' },
  { mass: 1e3, label: '10³' },
  { mass: 1e4, label: '10⁴' },
  { mass: 1e6, label: '10⁶' },
  { mass: 1e8, label: '10⁸' },
  { mass: 1e10, label: '10¹⁰' },
  { mass: 1e12, label: '10¹²' },
];

const SUPERSCRIPT_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];

function toSuperscript(n) {
  return String(n)
    .split('')
    .map((ch) => SUPERSCRIPT_DIGITS[Number(ch)] ?? ch)
    .join('');
}

export function clampMass(raw) {
  const num = Number(raw);
  if (!Number.isFinite(num)) return 10000;
  return Math.max(MIN_MASS, Math.min(MAX_MASS, num));
}

export function formatMassLabel(mass) {
  const m = clampMass(mass);
  if (m >= 1000) {
    const exp = Math.round(Math.log10(m));
    if (Math.abs(m - Math.pow(10, exp)) / Math.pow(10, exp) < 1e-12) {
      return `10${toSuperscript(exp)}`;
    }
  }
  if (m < 10000) {
    return Number.isInteger(m) ? m.toLocaleString() : Number(m.toFixed(2)).toString();
  }
  if (m >= 1e9) return `${Number((m / 1e9).toPrecision(3))}B`;
  if (m >= 1e6) return `${Number((m / 1e6).toPrecision(3))}M`;
  return `${Number((m / 1e3).toPrecision(3))}K`;
}

const MAX_PHASE_POINTS = 400;

export class PiCollisionEngine {
  constructor(options = {}) {
    this.m1 = 1;
    this.m2 = 10000;
    this.w1 = 1.0;
    this.w2 = 1.88;
    this.x1 = 3.2;
    this.x2 = 7.4;
    this.v1 = 0;
    this.v2 = -2.2;
    this.time = 0;
    this.collisions = 0;
    this.wallCollisions = 0;
    this.boxCollisions = 0;
    this.done = false;
    this.r0 = 1;
    this.e0 = 0;
    this.phasePoints = [];
    this.lastEventType = null;
    this.reset(options.mass2 ?? 10000);
  }

  reset(mass2 = this.m2) {
    const clampedMass = clampMass(mass2);

    this.m1 = 1;
    this.m2 = clampedMass;
    this.w1 = 1.0;
    this.w2 = Math.min(3.6, 1.0 + Math.log10(this.m2) * 0.22);
    this.x1 = 3.2;
    this.x2 = 7.4;
    this.v1 = 0;
    this.v2 = -2.2;
    this.time = 0;
    this.collisions = 0;
    this.wallCollisions = 0;
    this.boxCollisions = 0;
    this.done = false;
    this.lastEventType = null;

    this.e0 = 0.5 * this.m1 * this.v1 * this.v1 + 0.5 * this.m2 * this.v2 * this.v2;
    this.r0 = Math.sqrt(this.m2 * this.v2 * this.v2 + this.m1 * this.v1 * this.v1) || 1;
    this.phasePoints = [];
    this.recordPhasePoint(true);
  }

  getPhasePoint() {
    return {
      x: (Math.sqrt(this.m2) * this.v2) / this.r0,
      y: (Math.sqrt(this.m1) * this.v1) / this.r0,
    };
  }

  recordPhasePoint(force = false) {
    const pt = this.getPhasePoint();
    if (!force && this.phasePoints.length > 0) {
      const prev = this.phasePoints[this.phasePoints.length - 1];
      const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      if (this.m2 >= 1e8 && dist < 0.012) {
        return;
      }
    }
    this.phasePoints.push(pt);
    if (this.phasePoints.length > MAX_PHASE_POINTS) {
      // Keep first point and compress slightly to preserve full arc shape
      const stride = 2;
      const compacted = [this.phasePoints[0]];
      for (let i = 1; i < this.phasePoints.length - 1; i += stride) {
        compacted.push(this.phasePoints[i]);
      }
      compacted.push(this.phasePoints[this.phasePoints.length - 1]);
      this.phasePoints = compacted;
    }
  }

  getNextEvent() {
    const wallDt = this.v1 < 0 ? Math.max(0, (this.x1 - this.w1 * 0.5) / (-this.v1)) : Infinity;
    const gap = (this.x2 - this.w2 * 0.5) - (this.x1 + this.w1 * 0.5);
    const boxDt = this.v1 > this.v2 ? Math.max(0, gap / (this.v1 - this.v2)) : Infinity;

    if (!Number.isFinite(wallDt) && !Number.isFinite(boxDt)) {
      return { type: 'none', dt: Infinity };
    }
    if (wallDt <= boxDt) {
      return { type: 'wall', dt: wallDt };
    }
    return { type: 'box', dt: boxDt };
  }

  applyNextEvent(event) {
    const { type, dt } = event;
    this.time += dt;

    if (type === 'wall') {
      this.x1 = this.w1 * 0.5;
      this.x2 += this.v2 * dt;
      this.v1 = -this.v1;
      this.collisions += 1;
      this.wallCollisions += 1;
      this.lastEventType = 'wall';
      return 'wall';
    }

    if (type === 'box') {
      this.x2 += this.v2 * dt;
      this.x1 = this.x2 - (this.w1 + this.w2) * 0.5;

      // Numerically stable elastic collision formula (avoids m2 - m1 cancellation)
      const rel = this.v1 - this.v2;
      const dv = (2 * rel) / (this.m1 + this.m2);
      this.v1 -= this.m2 * dv;
      this.v2 += this.m1 * dv;

      this.collisions += 1;
      this.boxCollisions += 1;
      this.lastEventType = 'box';
      return 'box';
    }

    this.done = true;
    return 'none';
  }

  /**
   * Advance the simulation up to targetTime using exact event scheduling.
   * Caps processed collision events per call to keep 60fps UI responsive at high digits.
   */
  stepToTime(targetTime, options = {}) {
    if (this.done) {
      return { deltaCollisions: 0, lastEventType: this.lastEventType, done: true, hitBudget: false };
    }

    const maxEvents = Math.max(1, Math.floor(options.maxEvents ?? 250000));
    const startCollisions = this.collisions;
    let processed = 0;
    let lastEvent = this.lastEventType;
    let hitBudget = false;
    const sampleStride =
      this.m2 >= 1e12 ? 2048 : this.m2 >= 1e10 ? 256 : this.m2 >= 1e8 ? 32 : this.m2 >= 1e6 ? 4 : 1;

    while (processed < maxEvents) {
      const event = this.getNextEvent();
      if (event.type === 'none') {
        this.done = true;
        this.recordPhasePoint(true);
        break;
      }

      const eventTime = this.time + event.dt;
      if (eventTime > targetTime) {
        const rem = targetTime - this.time;
        if (rem > 0) {
          this.x1 += this.v1 * rem;
          this.x2 += this.v2 * rem;
          this.time = targetTime;
        }
        break;
      }

      lastEvent = this.applyNextEvent(event);
      processed += 1;

      if (processed % sampleStride === 0 || this.collisions <= 12) {
        this.recordPhasePoint(false);
      }
    }

    if (processed >= maxEvents && !this.done) {
      hitBudget = true;
      this.recordPhasePoint(true);
    }

    return {
      deltaCollisions: this.collisions - startCollisions,
      lastEventType: lastEvent,
      done: this.done,
      hitBudget,
    };
  }

  getKineticEnergy() {
    return 0.5 * this.m1 * this.v1 * this.v1 + 0.5 * this.m2 * this.v2 * this.v2;
  }

  getRelativeEnergyError() {
    if (this.e0 === 0) return 0;
    return Math.abs(this.getKineticEnergy() - this.e0) / this.e0;
  }

  runToCompletion() {
    while (!this.done) {
      const event = this.getNextEvent();
      if (event.type === 'none') {
        this.done = true;
        break;
      }
      this.applyNextEvent(event);
    }
    this.recordPhasePoint(true);
    return {
      collisions: this.collisions,
      wallCollisions: this.wallCollisions,
      boxCollisions: this.boxCollisions,
      energyError: this.getRelativeEnergyError(),
      v1: this.v1,
      v2: this.v2,
    };
  }
}
