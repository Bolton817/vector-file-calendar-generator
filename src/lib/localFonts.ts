import fs from 'node:fs';
import path from 'node:path';

export interface LocalFontEntry {
  family: string;
  file: string;
  format: 'opentype' | 'truetype' | 'woff' | 'woff2';
}

const FONT_FORMATS: Record<string, LocalFontEntry['format']> = {
  '.otf': 'opentype',
  '.ttf': 'truetype',
  '.woff': 'woff',
  '.woff2': 'woff2',
};

export function listLocalFonts(): LocalFontEntry[] {
  const fontsDir = path.join(process.cwd(), 'public', 'fonts');
  if (!fs.existsSync(fontsDir)) {
    return [];
  }

  try {
    const entries = fs.readdirSync(fontsDir, { withFileTypes: true });
    const fonts: LocalFontEntry[] = [];

    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      const format = FONT_FORMATS[ext];
      if (!format) continue;

      const family = path.basename(entry.name, path.extname(entry.name));
      fonts.push({
        family,
        file: entry.name,
        format,
      });
    }

    return fonts.sort((a, b) => a.family.localeCompare(b.family));
  } catch {
    return [];
  }
}

export function getLocalFontFaceCss(): string {
  const fonts = listLocalFonts();
  return fonts
    .map((font) => {
      const safeFamily = font.family.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      const encodedFile = encodeURIComponent(font.file);
      return [
        '@font-face {',
        `  font-family: '${safeFamily}';`,
        `  src: url('/fonts/${encodedFile}') format('${font.format}');`,
        '  font-weight: 100 900;',
        '  font-style: normal;',
        '  font-display: swap;',
        '}',
      ].join('\n');
    })
    .join('\n');
}
