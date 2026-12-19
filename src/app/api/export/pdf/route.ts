import { NextRequest, NextResponse } from 'next/server';
import { chromium } from 'playwright';
import { ACTIVE_CALENDAR_DESIGN } from '@/config/calendarDesign';
import { getEffectivePageSize } from '@/lib/defaults';
import { deletePrintJob, savePrintJob } from '@/lib/printStore';
import { CalendarConfig, calendarConfigSchema } from '@/types/calendar';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function generatePdfResponse(request: NextRequest, config: CalendarConfig) {
  let token: string | null = null;
  let browser: Awaited<ReturnType<typeof chromium.launch>> | null = null;

  try {
    token = await savePrintJob(config);
    const origin = request.nextUrl.origin;
    const printUrl = `${origin}/print?job=${token}`;

    const { pageW, pageH, trimW, trimH } = getEffectivePageSize(config.dimensions);
    const pxPerMm = 96 / 25.4;
    const viewportWidth = Math.max(400, Math.ceil(pageW * pxPerMm));
    const viewportHeight = Math.max(300, Math.ceil(pageH * pxPerMm));

    browser = await chromium.launch({
      headless: true,
      args: ['--font-render-hinting=none'],
    });

    const page = await browser.newPage({
      viewport: { width: viewportWidth, height: viewportHeight },
      deviceScaleFactor: 1,
    });

    await page.goto(printUrl, {
      waitUntil: 'networkidle',
      timeout: 30000,
    });

    await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener('load', () => resolve(), { once: true });
                img.addEventListener('error', () => resolve(), { once: true });
              })
        )
      );
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });
    });

    const pdfBuffer = await page.pdf({
      preferCSSPageSize: true,
      printBackground: true,
      margin: {
        top: '0mm',
        right: '0mm',
        bottom: '0mm',
        left: '0mm',
      },
    });

    const filename = `desk-calendar-${config.year}-${trimW}x${trimH}mm.pdf`;
    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    if (token) {
      await deletePrintJob(token);
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const rawText = await request.text();
    const config = rawText.trim()
      ? calendarConfigSchema.parse(JSON.parse(rawText))
      : ACTIVE_CALENDAR_DESIGN;
    return await generatePdfResponse(request, config);
  } catch (error) {
    console.error('PDF export error:', error);
    const message = error instanceof Error ? error.message : 'Failed to generate vector PDF';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  try {
    return await generatePdfResponse(request, ACTIVE_CALENDAR_DESIGN);
  } catch (error) {
    console.error('PDF export error:', error);
    const message = error instanceof Error ? error.message : 'Failed to generate vector PDF';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
