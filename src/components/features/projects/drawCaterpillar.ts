import rough from "roughjs";
import type { Options, PathInfo } from "roughjs/bin/core";

// Sleeps' caterpillar, drawn the way the app draws it (apps/web/src/domain/caterpillar in the
// Sleeps repo): roughjs strokes, same proportions, same face. It runs at build time only, so
// no roughjs reaches the browser. Laid out as one straight row rather than the app's snake.

// Stand-in colours: roughjs needs real values, and each is swapped for a class the page styles
const PENCIL = "#000001";
const CRAYON = "#000002";

const STEP = 100;
const PAD = 10;
const r = STEP / 1.9;
const headR = r * 1.15;
// Thicker than the app's r × 0.06: this drawing is shown much smaller
const strokeWidth = r * 0.12;
const round = (d: string) => d.replace(/-?\d*\.\d+(e-?\d+)?/g, (m) => String(Math.round(+m)));

const classFor = (p: PathInfo) => {
  if (p.fill === PENCIL) return "cat-dot";
  if (p.stroke === CRAYON) return "cat-crayon";
  return "cat-pencil";
};
const toSvg = (list: PathInfo[]) =>
  list
    .filter((p) => p.stroke !== "none" || (p.fill && p.fill !== "none")) // drop empty outlines, keep solid fills
    .map(
      (p) =>
        `<path class="${classFor(p)}" d="${round(p.d)}" stroke-width="${Math.round(p.strokeWidth * 10) / 10}"/>`
    )
    .join("");

export interface CaterpillarDrawing {
  viewBox: string;
  legs: string;
  backing: string;
  /** One hatching per circle, in order, so the page can colour circles in one at a time */
  fills: string[];
  outlines: string;
  /** Behind the head, so the face circle covers the hat's base */
  hat: string;
  headCircle: string;
  awakeFace: string;
  partyFace: string;
}

export function drawCaterpillar(total: number, seed = 7): CaterpillarDrawing {
  const gen = rough.generator();
  let shape = 0;
  const opts = (extra: Options = {}): Options => ({
    roughness: 1.2,
    bowing: 1.5,
    stroke: PENCIL,
    strokeWidth,
    seed: seed + shape++,
    ...extra,
  });

  const top = PAD + headR * 2.05; // room for the party hat and antennae
  const circles = Array.from({ length: total }, (_, i) => ({ x: PAD + r + i * STEP, y: top }));
  const head = { x: PAD + r + total * STEP, y: top };
  const at = (dx: number, dy: number): [number, number] => [
    head.x + headR * dx,
    head.y + headR * dy,
  ];
  const line = (a: [number, number], b: [number, number]) =>
    gen.toPaths(gen.line(...a, ...b, opts()));
  const dot = (x: number, y: number, size: number) =>
    gen.toPaths(
      gen.circle(
        x,
        y,
        size,
        opts({ fill: PENCIL, fillStyle: "solid", curveStepCount: 5, disableMultiStroke: true })
      )
    );

  const legs = circles.flatMap((c) =>
    [-1, 1].flatMap((side) =>
      gen.toPaths(
        gen.line(
          c.x + side * r * 0.35,
          c.y + r * 0.85,
          c.x + side * r * 0.45,
          c.y + r * 1.45,
          opts({ disableMultiStroke: true })
        )
      )
    )
  );

  const outlines: PathInfo[] = [];
  const fills = circles.map((c, i) => {
    // Drawn as a filled circle so the hatching follows the same wobbly edge as the outline
    const paths = gen.toPaths(
      gen.circle(
        c.x,
        c.y,
        r * 2,
        opts({
          curveStepCount: 7,
          fill: CRAYON,
          fillStyle: "hachure",
          hachureGap: r * 0.3,
          hachureAngle: -41 + (i % 3) * 15,
          fillWeight: r * 0.09,
          disableMultiStrokeFill: true,
        })
      )
    );
    outlines.push(...paths.filter((p) => p.stroke === PENCIL));
    return toSvg(paths.filter((p) => p.stroke === CRAYON));
  });

  const hat = gen.toPaths(
    gen.polygon([at(-0.23, -1.04), at(0.58, -0.83), at(0.43, -1.95)], {
      ...opts(),
      stroke: "none",
      fill: CRAYON,
      fillStyle: "hachure",
      hachureAngle: -30,
      hachureGap: headR * 0.16,
      fillWeight: headR * 0.09,
      disableMultiStrokeFill: true,
    })
  );
  const headCircle = gen.toPaths(gen.circle(head.x, head.y, headR * 2, opts()));
  const eyes = [...dot(...at(0.15, -0.25), headR * 0.22), ...dot(...at(0.55, -0.25), headR * 0.22)];
  const smile = (depth: number, y: number) =>
    gen.toPaths(
      gen.arc(
        ...at(0.35, y),
        headR * 0.7,
        headR * depth,
        0.15 * Math.PI,
        0.85 * Math.PI,
        false,
        opts()
      )
    );

  const awakeFace = [
    ...eyes,
    ...smile(0.5, 0.15),
    ...line(at(0.1, -0.9), at(-0.2, -1.6)),
    ...line(at(0.5, -0.85), at(0.8, -1.55)),
    ...dot(...at(-0.2, -1.6), headR * 0.2),
    ...dot(...at(0.8, -1.55), headR * 0.2),
  ];
  const partyFace = [...eyes, ...smile(0.64, 0.16), ...dot(...at(0.4, -2), headR * 0.24)];

  const width = Math.ceil(head.x + headR + PAD);
  const height = Math.ceil(top + r * 1.5 + PAD);
  return {
    viewBox: `0 0 ${width} ${height}`,
    legs: toSvg(legs),
    backing: circles
      .map(
        (c) =>
          `<circle cx="${Math.round(c.x)}" cy="${Math.round(c.y)}" r="${Math.round(r * 0.96)}"/>`
      )
      .join(""),
    fills,
    outlines: toSvg(outlines),
    hat: toSvg(hat),
    headCircle: `<circle class="cat-paper" cx="${Math.round(head.x)}" cy="${Math.round(head.y)}" r="${Math.round(headR * 0.96)}"/>${toSvg(headCircle)}`,
    awakeFace: toSvg(awakeFace),
    partyFace: toSvg(partyFace),
  };
}
