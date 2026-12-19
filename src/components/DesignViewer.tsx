'use client';

import React, { useMemo, useState } from 'react';
import {
  Eye,
  EyeOff,
  FileCode2,
  FileDown,
  Grid,
  Loader2,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CalendarPage } from '@/components/CalendarPage';
import { CoverPage } from '@/components/CoverPage';
import { buildYearCalendar, MONTH_NAMES, MONTH_SHORT_NAMES } from '@/lib/calendar';
import { getEffectivePageSize } from '@/lib/defaults';
import { CalendarConfig } from '@/types/calendar';

interface DesignViewerProps {
  config: CalendarConfig;
  localFontCount: number;
}

type ActivePage = 'cover' | number;
type ViewMode = 'single' | 'all';

const MM_TO_PX = 96 / 25.4;

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function DesignViewer({ config, localFontCount }: DesignViewerProps) {
  const [activePage, setActivePage] = useState<ActivePage>(
    config.includeCover ? 'cover' : 0
  );
  const [viewMode, setViewMode] = useState<ViewMode>('single');
  const [zoom, setZoom] = useState(0.95);
  const [showGuides, setShowGuides] = useState(true);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingSvg, setIsExportingSvg] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  const months = useMemo(() => buildYearCalendar(config), [config]);
  const geom = getEffectivePageSize(config.dimensions);
  const totalPages = config.includeCover ? 13 : 12;

  const baseWidthPx = geom.pageW * MM_TO_PX;
  const baseHeightPx = geom.pageH * MM_TO_PX;
  const effectiveZoom = viewMode === 'all' ? Math.min(zoom, 0.72) : zoom;
  const scaledW = Math.round(baseWidthPx * effectiveZoom);
  const scaledH = Math.round(baseHeightPx * effectiveZoom);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const handleDownloadPdf = async () => {
    setIsExportingPdf(true);
    try {
      const res = await fetch('/api/export/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `PDF export failed (${res.status})`);
      }
      const blob = await res.blob();
      triggerDownload(
        blob,
        `desk-calendar-${config.year}-${geom.trimW}x${geom.trimH}mm.pdf`
      );
      showToast('success', `Downloaded ${totalPages}-page vector PDF.`);
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Failed to export vector PDF.'
      );
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDownloadSvg = async () => {
    setIsExportingSvg(true);
    try {
      const res = await fetch('/api/export/svg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config, page: activePage }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `SVG export failed (${res.status})`);
      }
      const blob = await res.blob();
      const filename =
        activePage === 'cover'
          ? `desk-calendar-${config.year}-00-cover.svg`
          : `desk-calendar-${config.year}-${String(activePage + 1).padStart(
              2,
              '0'
            )}-${MONTH_NAMES[activePage].toLowerCase()}.svg`;
      triggerDownload(blob, filename);
      showToast(
        'success',
        activePage === 'cover'
          ? 'Downloaded Cover SVG.'
          : `Downloaded ${MONTH_NAMES[activePage]} SVG.`
      );
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Failed to export SVG.'
      );
    } finally {
      setIsExportingSvg(false);
    }
  };

  const handleSelectPage = (target: ActivePage) => {
    setActivePage(target);
    if (viewMode === 'all') {
      const id = target === 'cover' ? 'preview-page-cover' : `preview-page-${target}`;
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeLabel =
    activePage === 'cover'
      ? `Cover (${config.year})`
      : `${MONTH_NAMES[activePage]} ${config.year}`;

  const activeSvgButtonLabel =
    activePage === 'cover'
      ? 'Download Cover SVG'
      : `Download ${MONTH_SHORT_NAMES[activePage]} SVG`;

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-slate-100">
      {/* Minimal Header: Design Info + Page Switcher + Download Buttons */}
      <header className="bg-white border-b border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Left: Title & Spec Badge */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
            {String(config.year).slice(-2)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-semibold text-slate-900 truncate">
                {`${config.brand.name} · ${config.year}`}
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                {`${geom.trimW} × ${geom.trimH} mm · ${totalPages} Pages`}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              {`Canva-ready vector PDF · ${localFontCount} local fonts loaded`}
            </p>
          </div>
        </div>

        {/* Center: Page Switcher */}
        <div className="flex items-center gap-1 overflow-x-auto py-0.5 max-w-full">
          {config.includeCover && (
            <button
              type="button"
              onClick={() => handleSelectPage('cover')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors shrink-0 ${
                activePage === 'cover'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Cover
            </button>
          )}
          {MONTH_SHORT_NAMES.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => handleSelectPage(idx)}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors shrink-0 ${
                activePage === idx
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right: View Controls & Download CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:inline-flex rounded-md border border-slate-200 p-0.5 bg-slate-50">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                viewMode === 'single' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <Maximize2 className="w-3 h-3" />
              Single
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                viewMode === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <Grid className="w-3 h-3" />
              {`All ${totalPages}`}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGuides((v) => !v)}
            title="Toggle print safe-zone guides (automatically hidden on export)"
            className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
              showGuides
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {showGuides ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            Guides
          </button>

          <div className="hidden xl:inline-flex items-center border border-slate-200 rounded-md bg-white">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.45, Number((z - 0.1).toFixed(2))))}
              className="p-1.5 text-slate-600 hover:text-slate-900"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="px-2 text-xs font-medium text-slate-700 min-w-[44px] text-center"
              title="Reset zoom"
            >
              {`${Math.round(effectiveZoom * 100)}%`}
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
              className="p-1.5 text-slate-600 hover:text-slate-900"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadSvg}
            disabled={isExportingSvg || isExportingPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 disabled:opacity-50 transition-colors"
          >
            {isExportingSvg ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileCode2 className="w-3.5 h-3.5" />
            )}
            <span>{activeSvgButtonLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExportingPdf || isExportingSvg}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 transition-colors"
          >
            {isExportingPdf ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileDown className="w-3.5 h-3.5" />
            )}
            <span>
              {isExportingPdf
                ? `Exporting ${totalPages}-Page PDF...`
                : `Download PDF (${totalPages} Pages)`}
            </span>
          </button>
        </div>
      </header>

      {/* Main Centered Design Canvas */}
      <main className="flex-1 overflow-auto p-6 lg:p-10">
        {viewMode === 'single' ? (
          <div className="min-h-full flex flex-col items-center justify-center">
            <div className="mb-2.5 text-xs text-slate-500 font-medium">
              {activePage === 'cover'
                ? `Page 1 of ${totalPages} — ${activeLabel}`
                : `Page ${activePage + (config.includeCover ? 2 : 1)} of ${totalPages} — ${activeLabel}`}
            </div>
            <div
              className="shadow-xl ring-1 ring-slate-300/80 bg-white overflow-hidden"
              style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
            >
              <div
                style={{
                  transform: `scale(${effectiveZoom})`,
                  transformOrigin: 'top left',
                  width: `${baseWidthPx}px`,
                  height: `${baseHeightPx}px`,
                }}
              >
                {activePage === 'cover' ? (
                  <CoverPage config={config} isExport={false} showGuides={showGuides} />
                ) : (
                  <CalendarPage
                    config={config}
                    monthData={months[activePage]}
                    isExport={false}
                    showGuides={showGuides}
                  />
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-8 pb-10">
            {config.includeCover && (
              <div
                id="preview-page-cover"
                onClick={() => setActivePage('cover')}
                className="cursor-pointer group flex flex-col items-center"
              >
                <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-600">
                  <span>{`00 · Cover (${config.year})`}</span>
                  {activePage === 'cover' && (
                    <span className="px-1.5 py-0.5 text-[10px] rounded bg-slate-900 text-white">
                      Selected
                    </span>
                  )}
                </div>
                <div
                  className={`bg-white overflow-hidden transition-shadow ${
                    activePage === 'cover'
                      ? 'shadow-xl ring-2 ring-slate-900'
                      : 'shadow-md ring-1 ring-slate-300 group-hover:shadow-lg'
                  }`}
                  style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
                >
                  <div
                    style={{
                      transform: `scale(${effectiveZoom})`,
                      transformOrigin: 'top left',
                      width: `${baseWidthPx}px`,
                      height: `${baseHeightPx}px`,
                    }}
                  >
                    <CoverPage config={config} isExport={false} showGuides={showGuides} />
                  </div>
                </div>
              </div>
            )}

            {months.map((month, idx) => {
              const isSelected = activePage === idx;
              return (
                <div
                  key={month.monthIndex}
                  id={`preview-page-${idx}`}
                  onClick={() => setActivePage(idx)}
                  className="cursor-pointer group flex flex-col items-center"
                >
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-600">
                    <span>{`${month.monthNumberPadded} · ${month.monthName}`}</span>
                    {isSelected && (
                      <span className="px-1.5 py-0.5 text-[10px] rounded bg-slate-900 text-white">
                        Selected
                      </span>
                    )}
                  </div>
                  <div
                    className={`bg-white overflow-hidden transition-shadow ${
                      isSelected
                        ? 'shadow-xl ring-2 ring-slate-900'
                        : 'shadow-md ring-1 ring-slate-300 group-hover:shadow-lg'
                    }`}
                    style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
                  >
                    <div
                      style={{
                        transform: `scale(${effectiveZoom})`,
                        transformOrigin: 'top left',
                        width: `${baseWidthPx}px`,
                        height: `${baseHeightPx}px`,
                      }}
                    >
                      <CalendarPage
                        config={config}
                        monthData={month}
                        isExport={false}
                        showGuides={showGuides}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {toast && (
        <div
          role="status"
          className={`fixed bottom-4 right-4 z-50 px-4 py-2.5 rounded-lg text-xs font-medium shadow-lg border ${
            toast.type === 'success'
              ? 'bg-slate-900 text-white border-slate-800'
              : 'bg-red-600 text-white border-red-700'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
