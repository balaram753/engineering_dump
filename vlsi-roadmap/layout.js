// Print-friendly layout (A4 portrait proportions) for the VLSI & Hardware Design roadmap.

export const SPACE = 10;
const COL = 170;
const GUTTER = 26;
const LEFT = 86;
const TOP = 148;
const BOX_H = 26;
const BOX_H2 = 42;
const HEAD_H = 20;
const HEAD = HEAD_H + SPACE;
const GAP = 2 * SPACE;
const FOOTER_H = 56;
const CHAR_W = 6.3;
const TEXT_PAD = 8;

export const PAGE_WIDTH = LEFT * 2 + COL * 5 + GUTTER * 4;

const colX = (i) => LEFT + i * (COL + GUTTER);
const spanW = (n) => n * COL + (n - 1) * GUTTER;

export const PLACED = [
  'digitalCore', 'hdl', 'verification', 'timing', 'physDesign',
  'mixedConverters', 'mixedClocking', 'mixedSim',
  'semiconductors', 'analogCircuits', 'analogLayout',
  'pcb',
];

function place(cluster, x, y, w) {
  const items = [];
  let cy = y;
  if (cluster.headerBox || cluster.caption) {
    items.push({
      kind: cluster.headerBox ? 'header' : 'caption',
      box: cluster.headerBox || null,
      text: cluster.headerBox ? cluster.headerBox.text : cluster.caption,
      x, y: cy, w, h: HEAD_H,
    });
    cy += HEAD;
  }
  const per = cluster.per || 1;
  const bw = (w - (per - 1) * SPACE) / per;
  for (let i = 0; i < cluster.boxes.length; i += per) {
    const row = cluster.boxes.slice(i, i + per);
    const h = row.some((b) => b.text.length * CHAR_W + 2 * TEXT_PAD > bw && b.text.includes(' ')) ? BOX_H2 : BOX_H;
    row.forEach((box, j) => items.push({ kind: 'box', box, text: box.text, x: x + j * (bw + SPACE), y: cy, w: bw, h }));
    cy += h + SPACE;
  }
  return { items, bottom: cy - SPACE };
}

export function buildLayout(plan) {
  const clusters = {};
  for (const id of PLACED) {
    const spec = plan.clusters[id] || {};
    const own = plan.boxes.filter((b) => b.cluster === id);
    clusters[id] = { ...spec, headerBox: own.find((b) => b.header) || null, boxes: own.filter((b) => !b.header) };
  }
  const missing = plan.boxes.filter((b) => !PLACED.includes(b.cluster)).map((b) => `${b.cluster}: ${b.text}`);

  const items = [];
  const add = (result) => {
    items.push(...result.items);
    return result.bottom;
  };
  const c = [0, 1, 2, 3, 4].map(colX);
  const wide = spanW(2);

  // Band 1: Digital VLSI (5 columns).
  const digBottom = Math.max(
    add(place(clusters.digitalCore, c[0], TOP, COL)),
    add(place(clusters.hdl, c[1], TOP, COL)),
    add(place(clusters.verification, c[2], TOP, COL)),
    add(place(clusters.timing, c[3], TOP, COL)),
    add(place(clusters.physDesign, c[4], TOP, COL)),
  );

  // Band 2: Mixed-Signal (Digital ∩ Analog).
  const crossTop = digBottom + GAP;
  const mixedY = crossTop + GAP;
  const mixedBottom = Math.max(
    add(place(clusters.mixedConverters, c[0], mixedY, wide)),
    add(place(clusters.mixedClocking, c[2], mixedY, wide)),
    add(place(clusters.mixedSim, c[4], mixedY, COL)),
  );
  const crossBottom = mixedBottom + GAP;

  // Band 3: Analog VLSI.
  const analogTop = crossBottom + GAP;
  const analogBottom = Math.max(
    add(place(clusters.semiconductors, c[0], analogTop, wide)),
    add(place(clusters.analogCircuits, c[2], analogTop, wide)),
    add(place(clusters.analogLayout, c[4], analogTop, COL)),
  );

  const areaX = 24;
  const areaW = PAGE_WIDTH - 2 * areaX;
  const digTop = TOP - 40;
  const analogEnd = analogBottom + GAP;

  // Band 4: PCB Design (Separate Stream).
  const pcbTop = analogEnd + GAP;
  const pcbRows = Math.ceil(clusters.pcb.boxes.length / clusters.pcb.per);
  const pcbH = Math.max(132, pcbRows * (BOX_H2 + SPACE) - SPACE + 2 * GAP);
  const pcbRect = { x: areaX, y: pcbTop, w: areaW, h: pcbH };
  const pcbContentH = place(clusters.pcb, 0, 0, spanW(5)).bottom;
  add(place(clusters.pcb, c[0], pcbTop + (pcbH - pcbContentH) / 2, spanW(5)));
  const pcbEnd = pcbTop + pcbH;

  const footer = { x: areaX, y: pcbEnd + GAP, w: areaW, h: FOOTER_H };

  return {
    width: PAGE_WIDTH,
    height: footer.y + footer.h + 16,
    titleY: 49,
    footer,
    areas: {
      SOFTWARE: { x: areaX, y: digTop, w: areaW, h: crossBottom - digTop },
      HARDWARE: { x: areaX, y: crossTop, w: areaW, h: analogEnd - crossTop },
      'SOFT SKILLS': pcbRect,
    },
    cross: { x: areaX, y: crossTop, w: areaW, h: crossBottom - crossTop },
    bands: [
      { label: 'DIGITAL VLSI', cls: 'sw', y0: digTop, y1: crossTop },
      { label: 'MIXED-SIGNAL (DIGITAL ∩ ANALOG)', cls: 'both', y0: crossTop, y1: crossBottom },
      { label: 'ANALOG VLSI', cls: 'hw', y0: crossBottom, y1: analogEnd },
      { label: 'PCB DESIGN', cls: 'ss', y0: pcbTop, y1: pcbEnd },
    ],
    groups: [],
    items,
    missing,
  };
}

