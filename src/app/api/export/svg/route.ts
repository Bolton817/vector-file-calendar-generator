import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ACTIVE_CALENDAR_DESIGN } from '@/config/calendarDesign';
import { MONTH_NAMES } from '@/lib/calendar';
import { buildCoverSvg, buildMonthSvg } from '@/lib/svgBuilder';
import { calendarConfigSchema } from '@/types/calendar';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const svgRequestSchema = z.object({
  config: calendarConfigSchema.optional(),
  monthIndex: z.coerce.number().int().min(-1).max(11).optional(),
  page: z.union([z.literal('cover'), z.coerce.number().int().min(0).max(11)]).optional(),
});

function renderSvgResponse(
  config = ACTIVE_CALENDAR_DESIGN,
  target: 'cover' | number
) {
  if (target === 'cover' || target === -1) {
    const svg = buildCoverSvg(config);
    const filename = `desk-calendar-${config.year}-00-cover.svg`;
    return new NextResponse(svg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });
  }

  const svg = buildMonthSvg(config, target);
  const monthNumber = String(target + 1).padStart(2, '0');
  const monthName = MONTH_NAMES[target].toLowerCase();
  const filename = `desk-calendar-${config.year}-${monthNumber}-${monthName}.svg`;

  return new NextResponse(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.json();
    const parsed = svgRequestSchema.parse(rawBody);
    const config = parsed.config ?? ACTIVE_CALENDAR_DESIGN;
    const target =
      parsed.page !== undefined
        ? parsed.page
        : parsed.monthIndex === -1
        ? 'cover'
        : parsed.monthIndex ?? 0;

    return renderSvgResponse(config, target);
  } catch (error) {
    console.error('SVG export error:', error);
    const message = error instanceof Error ? error.message : 'Failed to generate vector SVG';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  const pageParam = request.nextUrl.searchParams.get('page');
  if (pageParam === 'cover') {
    return renderSvgResponse(ACTIVE_CALENDAR_DESIGN, 'cover');
  }
  const monthParam = Number(
    pageParam ?? request.nextUrl.searchParams.get('month') ?? '0'
  );
  const monthIndex =
    Number.isInteger(monthParam) && monthParam >= 0 && monthParam <= 11
      ? monthParam
      : 0;
  return renderSvgResponse(ACTIVE_CALENDAR_DESIGN, monthIndex);
}
