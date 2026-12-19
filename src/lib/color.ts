const HEX6 = /^#[0-9a-fA-F]{6}$/;
const HEX3 = /^#[0-9a-fA-F]{3}$/;

export function normalizeHex(hex: string, fallback = '#000000'): string {
  const trimmed = hex.trim();
  if (HEX6.test(trimmed)) {
    return trimmed.toUpperCase();
  }
  if (HEX3.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback.toUpperCase();
}

function parseRgb(hex: string): [number, number, number] {
  const clean = normalizeHex(hex).slice(1);
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function toHexByte(n: number): string {
  return Math.max(0, Math.min(255, Math.round(n)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();
}

/**
 * Pre-blends a foreground hex color over a solid background hex color at alpha (0..1)
 * returning an opaque #RRGGBB hex string so PDF/SVG exports avoid transparency groups.
 */
export function blendHex(fgHex: string, bgHex: string, alpha: number): string {
  const a = Math.max(0, Math.min(1, alpha));
  const [fr, fg, fb] = parseRgb(fgHex);
  const [br, bg, bb] = parseRgb(bgHex);
  const r = fr * a + br * (1 - a);
  const g = fg * a + bg * (1 - a);
  const b = fb * a + bb * (1 - a);
  return `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`;
}

export function getContrastText(bgHex: string): string {
  const [r, g, b] = parseRgb(bgHex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#0F172A' : '#FFFFFF';
}
