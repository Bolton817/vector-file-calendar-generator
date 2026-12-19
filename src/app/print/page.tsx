import { CalendarPage } from '@/components/CalendarPage';
import { CoverPage } from '@/components/CoverPage';
import { ACTIVE_CALENDAR_DESIGN } from '@/config/calendarDesign';
import { buildYearCalendar } from '@/lib/calendar';
import { getEffectivePageSize } from '@/lib/defaults';
import { readPrintJob } from '@/lib/printStore';

export const dynamic = 'force-dynamic';

interface PrintPageProps {
  searchParams: Promise<{ job?: string }>;
}

export default async function PrintPage({ searchParams }: PrintPageProps) {
  const params = await searchParams;
  const loadedConfig = params.job ? await readPrintJob(params.job) : null;
  const config = loadedConfig ?? ACTIVE_CALENDAR_DESIGN;

  const { pageW, pageH } = getEffectivePageSize(config.dimensions);
  const months = buildYearCalendar(config);

  const pageCss = `
    @page {
      size: ${pageW}mm ${pageH}mm;
      margin: 0;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: ${config.theme.backgroundColor};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <main
        id="print-root"
        style={{
          margin: 0,
          padding: 0,
          width: `${pageW}mm`,
        }}
      >
        {config.includeCover && (
          <div
            key="cover"
            style={{
              width: `${pageW}mm`,
              height: `${pageH}mm`,
              overflow: 'hidden',
              margin: 0,
              padding: 0,
              breakAfter: 'page',
              pageBreakAfter: 'always',
              breakInside: 'avoid',
            }}
          >
            <CoverPage config={config} isExport={true} showGuides={false} />
          </div>
        )}

        {months.map((month, idx) => (
          <div
            key={month.monthIndex}
            style={{
              width: `${pageW}mm`,
              height: `${pageH}mm`,
              overflow: 'hidden',
              margin: 0,
              padding: 0,
              breakAfter: idx < 11 ? 'page' : 'auto',
              pageBreakAfter: idx < 11 ? 'always' : 'auto',
              breakInside: 'avoid',
            }}
          >
            <CalendarPage
              config={config}
              monthData={month}
              isExport={true}
              showGuides={false}
            />
          </div>
        ))}
      </main>
    </>
  );
}
