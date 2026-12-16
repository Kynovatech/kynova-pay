export interface KParticlePoint {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  dx: number;
  dy: number;
  rot: number;
  delay: number;
}

const PURPLE_SHADES = ["#C084FC", "#A855F7", "#9333EA", "#7C3AED", "#6D28D9"];
const GOLD_SHADES = ["#FDE047", "#FBBF24", "#F59E0B"];

function seeded(index: number, salt: number): number {
  const v = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

/**
 * Generates deterministic particle coordinates sampled directly from the
 * approved Kynova stylized "K" geometry (viewBox 0 0 120 120):
 * - Left slanted stem
 * - Upper sweeping purple arm
 * - Lower faceted leg
 * - Golden orbital swoosh
 * - 4 top-right floating golden pixel squares
 */
export function buildKParticlePoints(countPerPart = 14): KParticlePoint[] {
  const points: KParticlePoint[] = [];
  let id = 0;

  const pushPoint = (x: number, y: number, isGold: boolean, fixedSize?: number) => {
    const r1 = seeded(id, 1);
    const r2 = seeded(id, 2);
    const r3 = seeded(id, 3);
    const angle = r1 * Math.PI * 2;
    const distance = 16 + r2 * 24;
    const palette = isGold ? GOLD_SHADES : PURPLE_SHADES;

    points.push({
      id,
      x,
      y,
      size: fixedSize ?? 2.2 + r3 * 2.1,
      color: palette[id % palette.length],
      dx: Math.cos(angle) * distance + (x - 58) * 0.35,
      dy: Math.sin(angle) * distance + (y - 60) * 0.35,
      rot: (r1 - 0.5) * 180,
      delay: r2 * 0.08,
    });
    id += 1;
  };

  // 1. Left slanted stem: top (32..50, 24) to bottom (22..39, 97)
  for (let i = 0; i < countPerPart + 4; i++) {
    const t = i / (countPerPart + 3);
    const baseX = 41 - t * 10;
    const baseY = 25 + t * 72;
    const offset = (seeded(i, 11) - 0.5) * 11;
    pushPoint(baseX + offset, baseY, false);
  }

  // 2. Lower faceted leg: (45, 63) -> (88, 97)
  for (let i = 0; i < countPerPart; i++) {
    const t = i / (countPerPart - 1);
    const baseX = 46 + t * 40;
    const baseY = 63 + t * 34;
    const offset = (seeded(i, 23) - 0.5) * 9;
    pushPoint(baseX + offset, baseY + offset * 0.3, false);
  }

  // 3. Upper sweeping purple arm: curve from (32, 71) up-right to (89, 43)
  for (let i = 0; i < countPerPart; i++) {
    const t = i / (countPerPart - 1);
    const x = 33 + t * 57;
    const y = 70 - Math.sin(t * Math.PI * 0.85) * 40 - t * 16;
    const offset = (seeded(i, 37) - 0.5) * 6;
    pushPoint(x, y + offset, false);
  }

  // 4. Golden orbital swoosh: curve from (22, 90) across (55, 56) to (89, 52)
  for (let i = 0; i < countPerPart + 2; i++) {
    const t = i / (countPerPart + 1);
    const x = 22 + t * 67;
    const y = 91 - Math.sin(t * Math.PI * 0.78) * 42 - t * 24;
    pushPoint(x, y, true, 2.4 + seeded(i, 41) * 1.6);
  }

  // 5. Four official top-right golden pixels
  pushPoint(95, 23, true, 5.5);
  pushPoint(105, 17, true, 4.6);
  pushPoint(106, 28, true, 5.2);
  pushPoint(97, 32, true, 4.2);

  return points;
}
