import { DesignViewer } from '@/components/DesignViewer';
import { ACTIVE_CALENDAR_DESIGN } from '@/config/calendarDesign';
import { listLocalFonts } from '@/lib/localFonts';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const localFontCount = listLocalFonts().length;
  return <DesignViewer config={ACTIVE_CALENDAR_DESIGN} localFontCount={localFontCount} />;
}
