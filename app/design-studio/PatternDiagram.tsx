/**
 * Line diagrams of floor installation patterns, drawn as SVG at build time.
 * Boards are ink-filled rects; the paper-coloured stroke reads as the joint.
 */

export type PatternKind =
  | "plank-regular"
  | "plank-antique"
  | "herringbone-regular"
  | "herringbone-double"
  | "square-regular"
  | "square-plank"
  | "mix-herringbone-square"
  | "mix-plank-herringbone";

type Rect = [x: number, y: number, w: number, h: number];

const W = 300;
const H = 200;

/** Split a board into n parallel strips along its length. */
function strips([x, y, w, h]: Rect, n: number): Rect[] {
  const out: Rect[] = [];
  if (w >= h) for (let i = 0; i < n; i++) out.push([x, y + (h / n) * i, w, h / n]);
  else for (let i = 0; i < n; i++) out.push([x + (w / n) * i, y, w / n, h]);
  return out;
}

/** Vertical columns of boards, each column with its own widths, lengths and start offset. */
function planks(columns: { width: number; lengths: number[]; offset: number }[]): Rect[] {
  const out: Rect[] = [];
  let x = 0;
  for (const { width, lengths, offset } of columns) {
    let y = -offset;
    let i = 0;
    while (y < H) {
      const len = lengths[i % lengths.length];
      out.push([x, y, width, len]);
      y += len;
      i++;
    }
    x += width;
  }
  return out;
}

/**
 * Herringbone in an un-rotated frame: a staircase of horizontal + vertical boards,
 * repeated along the lattice vector (L, -L). Rotated 45° when drawn.
 */
function herringbone(w: number, L: number, reach: number): Rect[] {
  const out: Rect[] = [];
  const n = Math.ceil(reach / w) + 2;
  const m = Math.ceil(reach / L) + 2;
  for (let j = -m; j <= m; j++) {
    for (let i = -n; i <= n; i++) {
      const dx = j * L;
      const dy = -j * L;
      const hx = i * w + dx;
      const hy = i * w + dy;
      if (Math.abs(hx) > reach || Math.abs(hy) > reach) continue;
      out.push([hx, hy, L, w]);
      out.push([hx, hy + w, w, L]);
    }
  }
  return out;
}

/** Checkerboard of square blocks, each made of parallel strips. */
function basketweave(size: number, n: number, colOffset = 0): Rect[] {
  const out: Rect[] = [];
  for (let c = 0; c * size < W; c++) {
    const off = c % 2 ? colOffset : 0;
    for (let r = -1; r * size + off < H; r++) {
      const [x, y] = [c * size, r * size + off];
      const horizontal = (c + r + 2) % 2 === 0;
      for (let i = 0; i < n; i++) {
        const t = (size / n) * i;
        out.push(horizontal ? [x, y + t, size, size / n] : [x + t, y, size / n, size]);
      }
    }
  }
  return out;
}

/** Pinwheel: a strip square framed by four long boards, on the lattice (a+b, 0), ((a+b)/2, a+b). */
function pinwheel(a: number, b: number): Rect[] {
  const out: Rect[] = [];
  const p = a + b;
  for (let n = -2; n * p < H + p; n++) {
    for (let m = -3; m * p < W + p; m++) {
      const ox = m * p + (n * p) / 2;
      const oy = n * p;
      if (ox > W + p || ox < -2 * p) continue;
      out.push(...strips([ox, oy, a, b], 2));
      out.push(...strips([ox + a, oy, b, a], 2));
      out.push(...strips([ox + b, oy + a, a, b], 2));
      out.push(...strips([ox, oy + b, b, a], 2));
      const s = a - b;
      for (let i = 0; i < 4; i++) out.push([ox + b, oy + b + (s / 4) * i, s, s / 4]);
    }
  }
  return out;
}

function Boards({ rects }: { rects: Rect[] }) {
  return (
    <>
      {rects.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} />
      ))}
    </>
  );
}

function Herringbone({ w, L, double = false }: { w: number; L: number; double?: boolean }) {
  const boards = herringbone(double ? w * 2 : w, L, 260);
  const rects = double ? boards.flatMap((b) => strips(b, 2)) : boards;
  return (
    <g transform={`translate(${W / 2} ${H / 2}) rotate(45)`}>
      <Boards rects={rects} />
    </g>
  );
}

export default function PatternDiagram({ kind, label }: { kind: PatternKind; label: string }) {
  let body: React.ReactNode;

  switch (kind) {
    case "plank-regular":
      body = (
        <Boards
          rects={planks(
            [0, 120, 50, 170, 20, 90].map((offset) => ({ width: 50, lengths: [210], offset })),
          )}
        />
      );
      break;
    case "plank-antique":
      body = (
        <Boards
          rects={planks([
            { width: 42, lengths: [126, 72, 194], offset: 40 },
            { width: 20, lengths: [72, 194, 126], offset: 10 },
            { width: 54, lengths: [194, 126, 72], offset: 60 },
            { width: 42, lengths: [126, 194, 72], offset: 100 },
            { width: 20, lengths: [194, 72, 126], offset: 30 },
            { width: 54, lengths: [72, 126, 194], offset: 0 },
            { width: 26, lengths: [126, 72, 194], offset: 80 },
            { width: 42, lengths: [194, 126, 72], offset: 140 },
          ])}
        />
      );
      break;
    case "herringbone-regular":
      body = <Herringbone w={10} L={60} />;
      break;
    case "herringbone-double":
      body = <Herringbone w={8} L={64} double />;
      break;
    case "square-regular":
      body = <Boards rects={basketweave(50, 5)} />;
      break;
    case "square-plank":
      body = <Boards rects={basketweave(50, 5, 25)} />;
      break;
    case "mix-herringbone-square":
      body = <Boards rects={pinwheel(75, 25)} />;
      break;
    case "mix-plank-herringbone": {
      const b = 24; // plank border depth
      const id = "clip-mix-plank-herringbone";
      body = (
        <>
          <defs>
            <clipPath id={id}>
              <rect x={b} y={b} width={W - 2 * b} height={H - 2 * b} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${id})`}>
            <Herringbone w={10} L={60} />
          </g>
          <Boards
            rects={[
              ...strips([0, 0, W - b, b], 2),
              ...strips([W - b, 0, b, H - b], 2),
              ...strips([b, H - b, W - b, b], 2),
              ...strips([0, b, b, H - b], 2),
            ]}
          />
        </>
      );
      break;
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {body}
    </svg>
  );
}
