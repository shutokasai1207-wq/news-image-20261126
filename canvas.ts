// canvas.ts — a small RGBA pixel-buffer canvas with the drawing primitives
// the front page needs. No dependencies; everything is plain arithmetic
// over a Uint8ClampedArray so the output is fully deterministic.

import { GLYPHS, GLYPH_W, GLYPH_H, charAdvance } from "./font.ts";

export type RGB = [number, number, number];

export class Canvas {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8ClampedArray;

  constructor(width: number, height: number, bg: RGB) {
    this.width = width;
    this.height = height;
    this.data = new Uint8ClampedArray(width * height * 4);
    this.fill(bg);
  }

  fill(c: RGB): void {
    for (let i = 0; i < this.width * this.height; i++) {
      this.data[i * 4] = c[0];
      this.data[i * 4 + 1] = c[1];
      this.data[i * 4 + 2] = c[2];
      this.data[i * 4 + 3] = 255;
    }
  }

  setPixel(x: number, y: number, c: RGB): void {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
    const i = (y * this.width + x) * 4;
    this.data[i] = c[0];
    this.data[i + 1] = c[1];
    this.data[i + 2] = c[2];
    this.data[i + 3] = 255;
  }

  fillRect(x: number, y: number, w: number, h: number, c: RGB): void {
    const x0 = Math.max(0, Math.floor(x));
    const y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.width, Math.ceil(x + w));
    const y1 = Math.min(this.height, Math.ceil(y + h));
    for (let yy = y0; yy < y1; yy++) {
      for (let xx = x0; xx < x1; xx++) {
        const i = (yy * this.width + xx) * 4;
        this.data[i] = c[0];
        this.data[i + 1] = c[1];
        this.data[i + 2] = c[2];
        this.data[i + 3] = 255;
      }
    }
  }

  /** 1px outline of a rectangle. */
  strokeRect(x: number, y: number, w: number, h: number, c: RGB): void {
    this.fillRect(x, y, w, 1, c);
    this.fillRect(x, y + h - 1, w, 1, c);
    this.fillRect(x, y, 1, h, c);
    this.fillRect(x + w - 1, y, 1, h, c);
  }

  /** Horizontal line, thickness t. */
  hline(x: number, y: number, w: number, t: number, c: RGB): void {
    this.fillRect(x, y, w, t, c);
  }

  /** Vertical line, thickness t. */
  vline(x: number, y: number, h: number, t: number, c: RGB): void {
    this.fillRect(x, y, t, h, c);
  }

  /** Bresenham line, 1px. */
  line(x0: number, y0: number, x1: number, y1: number, c: RGB): void {
    let dx = Math.abs(x1 - x0);
    let dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    let x = x0;
    let y = y0;
    for (;;) {
      this.setPixel(x, y, c);
      if (x === x1 && y === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y += sy;
      }
    }
  }

  /** Filled circle (midpoint scan). */
  fillCircle(cx: number, cy: number, r: number, c: RGB): void {
    for (let dy = -r; dy <= r; dy++) {
      const half = Math.floor(Math.sqrt(r * r - dy * dy));
      this.fillRect(cx - half, cy + dy, half * 2 + 1, 1, c);
    }
  }

  /** Circle outline, 1px. */
  circle(cx: number, cy: number, r: number, c: RGB): void {
    for (let a = 0; a < 360; a += 1) {
      const rad = (a * Math.PI) / 180;
      this.setPixel(Math.round(cx + r * Math.cos(rad)), Math.round(cy + r * Math.sin(rad)), c);
    }
  }

  /** Filled triangle. */
  fillTriangle(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, c: RGB): void {
    const minX = Math.min(x0, x1, x2);
    const maxX = Math.max(x0, x1, x2);
    const minY = Math.min(y0, y1, y2);
    const maxY = Math.max(y0, y1, y2);
    const d = (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0);
    if (d === 0) return;
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const w0 = ((x1 - x) * (y2 - y) - (y1 - y) * (x2 - x)) / d;
        const w1 = ((x2 - x) * (y0 - y) - (y2 - y) * (x0 - x)) / d;
        const w2 = 1 - w0 - w1;
        if (w0 >= 0 && w1 >= 0 && w2 >= 0) this.setPixel(x, y, c);
      }
    }
  }

  /** Draw one glyph of the bitmap font at (x, y), scaled by `scale`. */
  drawGlyph(ch: string, x: number, y: number, scale: number, c: RGB): void {
    const g = GLYPHS[ch] ?? GLYPHS[" "];
    for (let row = 0; row < GLYPH_H; row++) {
      for (let col = 0; col < GLYPH_W; col++) {
        if (g[row][col] === "#") {
          this.fillRect(x + col * scale, y + row * scale, scale, scale, c);
        }
      }
    }
  }

  /** Draw text left-aligned at (x, y). Returns the pixel width drawn. */
  drawText(text: string, x: number, y: number, scale: number, c: RGB): number {
    let cx = x;
    for (const ch of text) {
      this.drawGlyph(ch, cx, y, scale, c);
      cx += charAdvance(scale);
    }
    return cx - x - (text.length > 0 ? scale : 0);
  }

  /** Draw text centred on cx at y. */
  drawTextCentered(text: string, cx: number, y: number, scale: number, c: RGB): void {
    const w = text.length * charAdvance(scale) - scale;
    this.drawText(text, cx - Math.floor(w / 2), y, scale, c);
  }

  /** Draw text right-aligned so its right edge is at x. */
  drawTextRight(text: string, x: number, y: number, scale: number, c: RGB): void {
    const w = text.length * charAdvance(scale) - scale;
    this.drawText(text, x - w, y, scale, c);
  }
}
