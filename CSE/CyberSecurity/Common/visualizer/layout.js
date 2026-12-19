// Print-friendly layout (A4 portrait proportions) for the Cybersecurity Common roadmap.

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
  'osCli', 'networking', 'packets', 'webBasics', 'logging',
  'secCore', 'crypto', 'iam',
  'owasp', 'frameworks', 'incident',
  'practice',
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

  // Band 1: Systems & Networking (5 columns).
  const sysBottom = Math.max(
    add(place(clusters.osCli, c[0], TOP, COL)),
    add(place(clusters.networking, c[1], TOP, COL)),
    add(place(clusters.packets, c[2], TOP, COL)),
    add(place(clusters.webBasics, c[3], TOP, COL)),
    add(place(clusters.logging, c[4], TOP, COL)),
  );

  // Band 2: Core Security & Crypto.
  const crossTop = sysBottom + GAP;
  const midY = crossTop + GAP;
  const midBottom = Math.max(
    add(place(clusters.secCore, c[0], midY, wide)),
    add(place(clusters.crypto, c[2], midY, wide)),
    add(place(clusters.iam, c[4], midY, COL)),
  );
  const crossBottom = midBottom + GAP;

  // Band 3: AppSec, Threat Frameworks & Incident Response.
  const secTop = crossBottom + GAP;
  const secBottom = Math.max(
    add(place(clusters.owasp, c[0], secTop, wide)),
    add(place(clusters.frameworks, c[2], secTop, wide)),
    add(place(clusters.incident, c[4], secTop, COL)),
  );

  const areaX = 24;
  const areaW = PAGE_WIDTH - 2 * areaX;
  const sysTop = TOP - 40;
  const secEnd = secBottom + GAP;

  // Band 4: Scripting & Lab Practice.
  const pracTop = secEnd + GAP;
  const pracRows = Math.ceil(clusters.practice.boxes.length / clusters.practice.per);
  const pracH = Math.max(132, pracRows * (BOX_H2 + SPACE) - SPACE + 2 * GAP);
  const pracRect = { x: areaX, y: pracTop, w: areaW, h: pracH };
  const pracContentH = place(clusters.practice, 0, 0, spanW(5)).bottom;
  add(place(clusters.practice, c[0], pracTop + (pracH - pracContentH) / 2, spanW(5)));
  const pracEnd = pracTop + pracH;

  const footer = { x: areaX, y: pracEnd + GAP, w: areaW, h: FOOTER_H };

  return {
    width: PAGE_WIDTH,
    height: footer.y + footer.h + 16,
    titleY: 49,
    footer,
    areas: {
      SOFTWARE: { x: areaX, y: sysTop, w: areaW, h: crossBottom - sysTop },
      HARDWARE: { x: areaX, y: crossTop, w: areaW, h: secEnd - crossTop },
      'SOFT SKILLS': pracRect,
    },
    cross: { x: areaX, y: crossTop, w: areaW, h: crossBottom - crossTop },
    bands: [
      { label: 'SYSTEMS & NETWORKING', cls: 'sw', y0: sysTop, y1: crossTop },
      { label: 'CORE SECURITY & CRYPTO', cls: 'both', y0: crossTop, y1: crossBottom },
      { label: 'APPSEC, THREATS & IR', cls: 'hw', y0: crossBottom, y1: secEnd },
      { label: 'SCRIPTING & LABS', cls: 'ss', y0: pracTop, y1: pracEnd },
    ],
    groups: [],
    items,
    missing,
  };
}

