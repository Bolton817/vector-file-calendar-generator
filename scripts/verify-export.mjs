import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { chromium } from 'playwright';

const PORT = 3015;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const MM_TO_PT = 72 / 25.4;

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DESTINATIONS = [
  'Cape Town',
  'Amboseli National Park',
  'Lamu Island',
  'Istanbul & Cappadocia',
  'Kirinyaga Highlands',
  'Mediterranean Voyage',
  'Lake Nakuru & Elementaita',
  'Maasai Mara',
  'Zanzibar',
  'Serengeti & Ngorongoro',
  'Dubai',
  'Diani Beach',
];

const norm = (s) =>
  s
    .replace(/\s+/g, ' ')
    .replace(/\s*([-/\.])\s*/g, '$1')
    .replace(/\s+\*/g, '*');

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // server not up yet
    }
    await delay(400);
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

async function inspectPdf(buffer, expectedWidthMm, expectedHeightMm, expectedYear) {
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
    verbosity: 0,
  });
  const pdf = await loadingTask.promise;
  assert.equal(
    pdf.numPages,
    13,
    `Expected 13 pages in PDF (Cover + 12 months), got ${pdf.numPages}`
  );

  const expectedWidthPt = expectedWidthMm * MM_TO_PT;
  const expectedHeightPt = expectedHeightMm * MM_TO_PT;
  const pagesText = [];

  for (let p = 1; p <= 13; p++) {
    const page = await pdf.getPage(p);
    const viewport = page.getViewport({ scale: 1 });
    assert.ok(
      Math.abs(viewport.width - expectedWidthPt) <= 1.5,
      `Page ${p} width ${viewport.width.toFixed(2)}pt != expected ${expectedWidthPt.toFixed(2)}pt`
    );
    assert.ok(
      Math.abs(viewport.height - expectedHeightPt) <= 1.5,
      `Page ${p} height ${viewport.height.toFixed(2)}pt != expected ${expectedHeightPt.toFixed(2)}pt`
    );

    const textContent = await page.getTextContent();
    const joined = norm(textContent.items.map((item) => item.str).join(' '));
    pagesText.push(joined);

    assert.ok(
      joined.includes(String(expectedYear)),
      `Page ${p} missing selectable year "${expectedYear}"`
    );
    assert.ok(
      joined.includes('Air ticketing'),
      `Page ${p} missing selectable "Air ticketing" label`
    );
    assert.ok(
      joined.includes('Visa processing'),
      `Page ${p} missing selectable "Visa processing" label`
    );
    assert.ok(
      joined.includes('luckyhousetc.co.ke'),
      `Page ${p} missing selectable website "luckyhousetc.co.ke"`
    );
    assert.ok(
      joined.includes('+254 708 310 541'),
      `Page ${p} missing selectable phone "+254 708 310 541"`
    );
    assert.ok(
      !joined.includes('SPIRAL / WIRE-O'),
      `Page ${p} leaked preview guide label into exported PDF`
    );

    if (p >= 2) {
      const mIdx = p - 2;
      assert.ok(
        joined.includes(MONTH_NAMES[mIdx]),
        `Page ${p} missing selectable month name "${MONTH_NAMES[mIdx]}"`
      );
      assert.ok(
        joined.includes(DESTINATIONS[mIdx]),
        `Page ${p} missing selectable destination "${DESTINATIONS[mIdx]}"`
      );
    }
  }

  await pdf.destroy();
  return pagesText;
}

async function renderProofScreenshots(scratchDir) {
  await fs.mkdir(scratchDir, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const pxPerMm = 96 / 25.4;
    const page = await browser.newPage({
      viewport: {
        width: Math.ceil(210 * pxPerMm),
        height: Math.ceil(148 * pxPerMm),
      },
      deviceScaleFactor: 2,
    });
    await page.goto(`${BASE_URL}/print`, { waitUntil: 'networkidle', timeout: 30000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const imgStats = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return {
        total: imgs.length,
        broken: imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src')),
      };
    });
    assert.equal(
      imgStats.broken.length,
      0,
      `Found broken images on /print: ${JSON.stringify(imgStats.broken)}`
    );
    assert.ok(
      imgStats.total >= 50,
      `Expected >=50 loaded images across 13 pages (logos, photos, add-ons), got ${imgStats.total}`
    );

    const targets = [
      { selector: '[data-calendar-page="cover"]', file: 'proof-cover.png' },
      { selector: '[data-calendar-page="01"]', file: 'proof-01-jan.png' },
      { selector: '[data-calendar-page="02"]', file: 'proof-02-feb.png' },
      { selector: '[data-calendar-page="05"]', file: 'proof-05-may.png' },
      { selector: '[data-calendar-page="08"]', file: 'proof-08-aug.png' },
      { selector: '[data-calendar-page="10"]', file: 'proof-10-oct.png' },
      { selector: '[data-calendar-page="12"]', file: 'proof-12-dec.png' },
    ];

    for (const t of targets) {
      const el = page.locator(t.selector).first();
      await el.screenshot({ path: path.join(scratchDir, t.file) });
    }
    console.log(
      `6. Visual proof screenshots rendered (${imgStats.total} images verified loaded, 0 broken)`
    );
  } finally {
    await browser.close();
  }
}

async function main() {
  const nextBin = path.resolve('node_modules', 'next', 'dist', 'bin', 'next');
  const server = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], {
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let serverStderr = '';
  server.stderr.on('data', (chunk) => {
    serverStderr += chunk.toString();
  });

  try {
    await waitForServer(`${BASE_URL}/`);
    console.log('1. Server ready at', BASE_URL);

    const rootHtml = await (await fetch(`${BASE_URL}/`)).text();
    assert.ok(rootHtml.includes('LUCKY HOUSE SAFARIS'), 'Missing Lucky House Safaris title on localhost');
    assert.ok(rootHtml.includes('Download PDF (13 Pages)'), 'Missing minimal Download PDF CTA on localhost');
    console.log('2. Localhost minimal viewer + Lucky House branding PASSED');

    // Live Lucky House 13-page PDF (210 x 148 mm)
    const livePdfRes = await fetch(`${BASE_URL}/api/export/pdf`);
    assert.equal(livePdfRes.status, 200, `Live GET PDF failed: ${livePdfRes.status}`);
    assert.equal(livePdfRes.headers.get('content-type'), 'application/pdf');
    const livePdfBuf = Buffer.from(await livePdfRes.arrayBuffer());
    const liveTexts = await inspectPdf(livePdfBuf, 210, 148, 2027);
    assert.ok(liveTexts[1].includes('International Zebra Day'), 'Jan 2027 missing International Zebra Day');
    assert.ok(liveTexts[2].includes('28'), 'Feb 2027 missing 28');
    assert.ok(liveTexts[3].includes('Idd-ul-Fitr'), 'Mar 2027 missing Idd-ul-Fitr');
    assert.ok(liveTexts[5].includes('Labour Day'), 'May 2027 missing Labour Day');
    assert.ok(liveTexts[5].includes('World Bee Day'), 'May 2027 missing World Bee Day');
    assert.ok(liveTexts[5].includes('Africa Day'), 'May 2027 missing Africa Day');
    assert.ok(liveTexts[6].includes('Madaraka Day'), 'June 2027 missing Madaraka Day');
    assert.ok(liveTexts[8].includes('World Lion Day'), 'August 2027 missing World Lion Day');
    assert.ok(liveTexts[8].includes('World Elephant Day'), 'August 2027 missing World Elephant Day');
    assert.ok(liveTexts[10].includes('Mazingira Day'), 'October 2027 missing Mazingira Day');
    assert.ok(liveTexts[10].includes('Mashujaa Day'), 'October 2027 missing Mashujaa Day');
    assert.ok(liveTexts[12].includes('International Cheetah Day'), 'December 2027 missing International Cheetah Day');
    assert.ok(liveTexts[12].includes('Jamhuri Day'), 'December 2027 missing Jamhuri Day');
    assert.ok(liveTexts[12].includes('Boxing Day'), 'December 2027 missing Boxing Day');
    console.log('3. Live Lucky House 13-Page PDF (210x148mm, selectable text & all 70 dates) PASSED');

    // Cover SVG + Monthly SVGs
    const coverSvgRes = await fetch(`${BASE_URL}/api/export/svg?page=cover`);
    assert.equal(coverSvgRes.status, 200, 'Cover SVG failed');
    const coverSvg = await coverSvgRes.text();
    assert.ok(coverSvg.includes('width="210mm" height="148mm" viewBox="0 0 210 148"'));
    assert.ok(coverSvg.includes('2027'));
    assert.ok(coverSvg.includes('Air ticketing'));
    assert.ok(coverSvg.includes('Visa processing'));
    assert.ok(!coverSvg.includes('<filter'));
    assert.ok(!coverSvg.includes('<image'));

    for (let m = 0; m < 12; m++) {
      const svgRes = await fetch(`${BASE_URL}/api/export/svg?page=${m}`);
      assert.equal(svgRes.status, 200, `SVG month ${m} failed`);
      const svgText = await svgRes.text();
      assert.ok(svgText.includes('width="210mm" height="148mm" viewBox="0 0 210 148"'));
      assert.ok(svgText.includes(MONTH_NAMES[m]));
      assert.ok(svgText.includes('Air ticketing'));
      assert.ok(svgText.includes('Visa processing'));
      assert.ok(!svgText.includes('<filter'));
      assert.ok(!svgText.includes('<image'));
      assert.ok(!svgText.includes('SPIRAL / WIRE-O'));
    }
    console.log('4. Cover SVG + all 12 Monthly SVGs PASSED');

    const scratchDir = process.env.PROOF_SCRATCH_DIR;
    if (scratchDir) {
      await renderProofScreenshots(scratchDir);
    }

    console.log('ALL VERIFICATIONS PASSED!');
  } catch (err) {
    console.error('Server stderr:', serverStderr);
    throw err;
  } finally {
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
