// Print-friendly layout (A4 portrait proportions) for the CSE & Specializations roadmap.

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
  'csLang', 'csDsa', 'csCore', 'csMath', 'csTools',
  'csSoftware', 'csFullStack', 'csCloud',
  'csAiMl', 'csDataSci', 'csCyber',
  'csEmerging',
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

  // Band 1: Core CSE Foundations (5 columns).
  const coreBottom = Math.max(
    add(place(clusters.csLang, c[0], TOP, COL)),
    add(place(clusters.csDsa, c[1], TOP, COL)),
    add(place(clusters.csCore, c[2], TOP, COL)),
    add(place(clusters.csMath, c[3], TOP, COL)),
    add(place(clusters.csTools, c[4], TOP, COL)),
  );

  // Band 2: Software Engineering, Full Stack & Cloud.
  const crossTop = coreBottom + GAP;
  const midY = crossTop + GAP;
  const midBottom = Math.max(
    add(place(clusters.csSoftware, c[0], midY, COL)),
    add(place(clusters.csFullStack, c[1], midY, wide)),
    add(place(clusters.csCloud, c[3], midY, wide)),
  );
  const crossBottom = midBottom + GAP;

  // Band 3: AI & ML, Data Science & Cyber Security.
  const specTop = crossBottom + GAP;
  const specBottom = Math.max(
    add(place(clusters.csAiMl, c[0], specTop, wide)),
    add(place(clusters.csDataSci, c[2], specTop, wide)),
    add(place(clusters.csCyber, c[4], specTop, COL)),
  );

  const areaX = 24;
  const areaW = PAGE_WIDTH - 2 * areaX;
  const coreTop = TOP - 40;
  const specEnd = specBottom + GAP;

  // Band 4: Emerging & Domain Tracks.
  const emTop = specEnd + GAP;
  const emRows = Math.ceil(clusters.csEmerging.boxes.length / clusters.csEmerging.per);
  const emH = Math.max(132, emRows * (BOX_H2 + SPACE) - SPACE + 2 * GAP);
  const emRect = { x: areaX, y: emTop, w: areaW, h: emH };
  const emContentH = place(clusters.csEmerging, 0, 0, spanW(5)).bottom;
  add(place(clusters.csEmerging, c[0], emTop + (emH - emContentH) / 2, spanW(5)));
  const emEnd = emTop + emH;

  const footer = { x: areaX, y: emEnd + GAP, w: areaW, h: FOOTER_H };

  return {
    width: PAGE_WIDTH,
    height: footer.y + footer.h + 16,
    titleY: 49,
    footer,
    areas: {
      SOFTWARE: { x: areaX, y: coreTop, w: areaW, h: crossBottom - coreTop },
      HARDWARE: { x: areaX, y: crossTop, w: areaW, h: specEnd - crossTop },
      'SOFT SKILLS': emRect,
    },
    cross: { x: areaX, y: crossTop, w: areaW, h: crossBottom - crossTop },
    bands: [
      { label: 'CORE CSE FOUNDATIONS', cls: 'sw', y0: coreTop, y1: crossTop },
      { label: 'SOFTWARE ENG, FULL STACK & CLOUD', cls: 'both', y0: crossTop, y1: crossBottom },
      { label: 'AI/ML, DATA SCIENCE & CYBER SECURITY', cls: 'hw', y0: crossBottom, y1: specEnd },
      { label: 'EMERGING & DOMAIN TRACKS', cls: 'ss', y0: emTop, y1: emEnd },
    ],
    groups: [],
    items,
    missing,
  };
}

