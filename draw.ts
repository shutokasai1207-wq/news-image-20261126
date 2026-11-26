// draw.ts — lays out the 1024x1024 front page of "THE WORLD IN ONE PAGE"
// and draws every motif from scratch (rects, lines, circles, triangles).
// All text is plain ASCII and wrapped with the font's own metrics so no
// string ever overflows its box.

import { Canvas, type RGB } from "./canvas.ts";
import { measure, wrapText } from "./font.ts";
import { LEAD, SUPPORTING, IN_BRIEF } from "./stories.ts";

export const W = 1024;
export const H = 1024;

const PAPER: RGB = [251, 247, 238];
const INK: RGB = [26, 23, 18];
const RED: RGB = [163, 22, 33];
const BLUE: RGB = [29, 78, 137];
const GRAY: RGB = [107, 101, 92];
const TINT: RGB = [240, 234, 217];
const MOTIF_BG: RGB = [237, 230, 210];
const SKY: RGB = [207, 227, 238];
const SEA: RGB = [46, 110, 142];
const SUN: RGB = [232, 180, 60];
const ORANGE: RGB = [214, 110, 40];
const WHITE: RGB = [255, 255, 255];
const YELLOW: RGB = [240, 200, 80];

const MARGIN = 30;
const CONTENT_W = W - MARGIN * 2; // 964
const RIGHT = W - MARGIN; // 994

/** Ellipse outline by parametric stepping. */
function ellipse(c: Canvas, cx: number, cy: number, rx: number, ry: number, col: RGB): void {
  for (let a = 0; a < 360; a += 2) {
    const rad = (a * Math.PI) / 180;
    c.setPixel(Math.round(cx + rx * Math.cos(rad)), Math.round(cy + ry * Math.sin(rad)), col);
  }
}

/** 8-point starburst (explosion / sun rays) centred at (cx, cy). */
function starburst(c: Canvas, cx: number, cy: number, r1: number, r2: number, col: RGB): void {
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const r = i % 2 === 0 ? r1 : r2;
    c.line(cx, cy, Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), col);
  }
}

// ---------------------------------------------------------------- motifs

/** Lead scene: a container ship under a crane, with a tariff badge. */
function drawLeadScene(c: Canvas, x: number, y: number, w: number, h: number): void {
  c.strokeRect(x, y, w, h, INK);
  c.fillRect(x + 1, y + 1, w - 2, h - 2, SKY);
  // Sun with rays, top right.
  const sx = x + w - 46;
  const sy = y + 34;
  starburst(c, sx, sy, 30, 20, SUN);
  c.fillCircle(sx, sy, 15, SUN);
  // Sea.
  const seaY = y + h - 42;
  c.fillRect(x + 1, seaY, w - 2, 41, SEA);
  c.hline(x + 6, seaY + 10, 60, 2, WHITE);
  c.hline(x + w - 80, seaY + 22, 70, 2, WHITE);
  c.hline(x + 40, seaY + 30, 90, 2, WHITE);
  // Crane on the left: mast, jib, hook line, hook block.
  const mastX = x + 34;
  c.fillRect(mastX, y + 26, 6, seaY - y - 26, INK);
  c.fillRect(mastX, y + 26, 150, 6, INK);
  c.line(mastX + 150, y + 32, mastX + 150, y + 66, INK);
  c.fillRect(mastX + 144, y + 66, 12, 10, RED);
  c.line(mastX + 6, y + 26, mastX + 40, y + 58, INK);
  // Container ship: hull + stacked containers + bridge.
  const hullY = seaY - 18;
  c.fillTriangle(x + 70, hullY + 18, x + 92, hullY, x + w - 30, hullY, INK);
  c.fillRect(x + 92, hullY, w - 122, 18, INK);
  c.fillRect(x + 92, hullY, w - 122, 4, RED);
  // Containers: three stacks in red, blue, yellow.
  const cont = (cx: number, cy: number, col: RGB) => {
    c.fillRect(cx, cy, 44, 16, col);
    c.strokeRect(cx, cy, 44, 16, INK);
    c.vline(cx + 11, cy, 16, 1, INK);
    c.vline(cx + 22, cy, 16, 1, INK);
    c.vline(cx + 33, cy, 16, 1, INK);
  };
  cont(x + 100, hullY - 16, RED);
  cont(x + 146, hullY - 16, BLUE);
  cont(x + 192, hullY - 16, YELLOW);
  cont(x + 100, hullY - 32, BLUE);
  cont(x + 146, hullY - 32, YELLOW);
  cont(x + 100, hullY - 48, RED);
  // Bridge tower.
  c.fillRect(x + w - 62, hullY - 58, 26, 58, WHITE);
  c.strokeRect(x + w - 62, hullY - 58, 26, 58, INK);
  c.fillRect(x + w - 58, hullY - 52, 18, 6, BLUE);
  c.fillRect(x + w - 58, hullY - 40, 18, 6, BLUE);
  // Tariff badge: red disc with a white percent sign.
  c.fillCircle(x + 52, y + 44, 24, RED);
  c.circle(x + 52, y + 44, 24, WHITE);
  c.drawTextCentered("%", x + 52, y + 34, 3, WHITE);
  // Gulls.
  c.line(x + 200, y + 24, x + 206, y + 20, INK);
  c.line(x + 206, y + 20, x + 212, y + 24, INK);
  c.line(x + 228, y + 34, x + 234, y + 30, INK);
  c.line(x + 234, y + 30, x + 240, y + 34, INK);
}

/** Small motif inside a 58x58 bordered box at (x, y). */
function drawMotif(c: Canvas, kind: string, x: number, y: number): void {
  const s = 58;
  c.fillRect(x, y, s, s, MOTIF_BG);
  c.strokeRect(x, y, s, s, INK);
  const cx = x + 29;
  const cy = y + 29;
  if (kind === "nukes") {
    // Atom: nucleus + three orbital ellipses + a small rocket.
    ellipse(c, cx - 4, cy, 20, 8, BLUE);
    ellipse(c, cx - 4, cy, 8, 20, BLUE);
    ellipse(c, cx - 4, cy, 20, 8, RED);
    c.fillCircle(cx - 4, cy, 4, RED);
    c.fillTriangle(x + 44, y + 6, x + 50, y + 16, x + 38, y + 16, INK);
    c.fillRect(x + 41, y + 16, 6, 8, INK);
    c.fillTriangle(x + 41, y + 24, x + 47, y + 24, x + 44, y + 30, ORANGE);
  } else if (kind === "jets") {
    // Jet silhouette + explosion starburst.
    starburst(c, x + 44, y + 14, 12, 6, ORANGE);
    c.fillTriangle(x + 10, y + 34, x + 46, y + 26, x + 46, y + 32, INK);
    c.fillTriangle(x + 10, y + 34, x + 46, y + 36, x + 46, y + 42, INK);
    c.fillTriangle(x + 28, y + 30, x + 36, y + 18, x + 40, y + 30, INK);
    c.fillTriangle(x + 28, y + 38, x + 36, y + 50, x + 40, y + 38, INK);
    c.fillRect(x + 44, y + 30, 8, 4, INK);
  } else if (kind === "oil") {
    // Derrick + flame + barrel.
    c.line(x + 14, y + 50, x + 24, y + 12, INK);
    c.line(x + 42, y + 50, x + 32, y + 12, INK);
    c.line(x + 17, y + 40, x + 39, y + 40, INK);
    c.line(x + 20, y + 30, x + 36, y + 30, INK);
    c.line(x + 24, y + 12, x + 46, y + 20, INK);
    c.fillTriangle(x + 24, y + 12, x + 30, y + 12, x + 27, y + 2, ORANGE);
    c.fillRect(x + 42, y + 42, 12, 10, RED);
    c.strokeRect(x + 42, y + 42, 12, 10, INK);
  } else if (kind === "space") {
    // Space station: core + solar panels, stars, small astronaut helmet.
    c.fillRect(x + 8, y + 8, 2, 2, INK);
    c.fillRect(x + 48, y + 12, 2, 2, INK);
    c.fillRect(x + 20, y + 44, 2, 2, INK);
    c.fillRect(x + 10, y + 26, 12, 8, WHITE);
    c.strokeRect(x + 10, y + 26, 12, 8, INK);
    c.fillRect(x + 24, y + 28, 12, 4, BLUE);
    c.fillRect(x + 38, y + 26, 12, 8, BLUE);
    c.strokeRect(x + 38, y + 26, 12, 8, INK);
    c.fillRect(x + 24, y + 22, 4, 16, INK);
    c.fillCircle(x + 44, y + 44, 7, WHITE);
    c.circle(x + 44, y + 44, 7, INK);
    c.fillCircle(x + 44, y + 44, 3, BLUE);
  } else if (kind === "iran") {
    // Airliner + warning triangle.
    c.fillTriangle(x + 8, y + 36, x + 44, y + 28, x + 44, y + 34, INK);
    c.fillTriangle(x + 8, y + 36, x + 44, y + 38, x + 44, y + 44, INK);
    c.fillTriangle(x + 24, y + 32, x + 32, y + 20, x + 36, y + 32, INK);
    c.fillTriangle(x + 24, y + 40, x + 32, y + 52, x + 36, y + 40, INK);
    c.fillTriangle(x + 42, y + 8, x + 52, y + 26, x + 32, y + 26, RED);
    c.fillTriangle(x + 45, y + 12, x + 49, y + 22, x + 37, y + 22, MOTIF_BG);
    c.drawText("!", x + 40, y + 12, 1, RED);
  }
}

// ---------------------------------------------------------------- page

export function renderPage(): Canvas {
  const c = new Canvas(W, H, PAPER);

  // ---- Masthead -------------------------------------------------------
  c.hline(MARGIN, 22, CONTENT_W, 2, INK);
  c.hline(MARGIN, 26, CONTENT_W, 1, INK);
  c.drawTextCentered("THE WORLD IN ONE PAGE", W / 2, 36, 6, INK);
  c.drawTextCentered("THE DAY'S NEWS FROM EVERY CORNER OF THE GLOBE", W / 2, 86, 2, GRAY);
  // Dateline band: black, white text, the day unmissable.
  c.fillRect(MARGIN, 106, CONTENT_W, 34, INK);
  c.drawTextCentered("THURSDAY, 26 NOVEMBER 2026", W / 2, 113, 3, WHITE);
  c.drawText("No. 331", MARGIN + 10, 117, 1, WHITE);
  c.drawTextRight("WORLD EDITION", RIGHT - 10, 117, 1, WHITE);

  // ---- Lead story -----------------------------------------------------
  let y = 152;
  c.drawText(LEAD.kicker, MARGIN, y, 2, RED);
  c.drawTextRight("WASHINGTON", RIGHT, y, 2, GRAY);
  y = 172;
  const headLines = wrapText(LEAD.headline, CONTENT_W, 4);
  for (const line of headLines) {
    c.drawText(line, MARGIN, y, 4, INK);
    y += 34;
  }
  y += 2;
  c.hline(MARGIN, y, CONTENT_W, 1, INK);
  y += 10;
  const sceneY = y;
  const sceneH = 168;
  drawLeadScene(c, MARGIN, sceneY, 360, sceneH);
  c.drawText("A CARGO SHIP AT THE CENTRE OF THE TRADE FIGHT", MARGIN, sceneY + sceneH + 6, 1, GRAY);
  const bodyX = MARGIN + 380;
  const bodyW = RIGHT - bodyX;
  const bodyLines = wrapText(LEAD.body, bodyW, 2);
  let by = sceneY + 2;
  for (const line of bodyLines) {
    c.drawText(line, bodyX, by, 2, INK);
    by += 17;
  }

  // ---- Supporting stories --------------------------------------------
  y = 446;
  c.hline(MARGIN, y, CONTENT_W, 2, INK);
  y += 6;
  c.drawText("MORE OF THE DAY", MARGIN, y, 2, RED);
  c.drawTextRight("FIVE STORIES FROM FIVE CORNERS OF THE GLOBE", RIGHT, y, 1, GRAY);
  y += 18;
  const bandH = 64;
  const bandGap = 4;
  for (let i = 0; i < SUPPORTING.length; i++) {
    const st = SUPPORTING[i];
    const by0 = y + i * (bandH + bandGap);
    drawMotif(c, st.motif, MARGIN, by0 + 3);
    const tx = MARGIN + 70;
    const tw = RIGHT - tx;
    c.drawText(st.kicker, tx, by0 + 1, 1, RED);
    c.drawText(st.headline, tx, by0 + 10, 3, INK);
    const lines = wrapText(st.body, tw, 2);
    let ly = by0 + 34;
    for (const line of lines.slice(0, 2)) {
      c.drawText(line, tx, ly, 2, INK);
      ly += 14;
    }
    if (i < SUPPORTING.length - 1) {
      c.hline(MARGIN, by0 + bandH + 1, CONTENT_W, 1, TINT);
    }
  }
  y += SUPPORTING.length * (bandH + bandGap) - bandGap;

  // ---- In brief --------------------------------------------------------
  y += 8;
  c.hline(MARGIN, y, CONTENT_W, 2, INK);
  y += 6;
  c.drawText("IN BRIEF", MARGIN, y, 2, RED);
  c.drawTextRight("THE REST OF THE DAY IN ONE LINE EACH", RIGHT, y, 1, GRAY);
  y += 20;
  for (const item of IN_BRIEF) {
    const lines = wrapText(item, CONTENT_W, 2);
    for (const line of lines) {
      c.drawText(line, MARGIN, y, 2, INK);
      y += 15;
    }
  }

  // ---- Footer ----------------------------------------------------------
  c.hline(MARGIN, 998, CONTENT_W, 1, INK);
  c.drawTextCentered(
    "ALL STORIES FIRST REPORTED ON THURSDAY 26 NOVEMBER 2026",
    W / 2,
    1004,
    1,
    GRAY,
  );
  return c;
}
