import type { Metadata } from 'next';
import { GOOGLE_FONTS_CSS_URL } from '@/lib/defaults';
import { getLocalFontFaceCss } from '@/lib/localFonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vector Desk Calendar Engine — 210×148mm',
  description:
    'Programmatic 13-page print-ready desk calendar generator (Cover + 12 months) outputting unflattened vector PDFs and SVGs for Canva.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localFontCss = getLocalFontFaceCss();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_CSS_URL} />
        {localFontCss && (
          <style id="local-fonts" dangerouslySetInnerHTML={{ __html: localFontCss }} />
        )}
      </head>
      <body className="antialiased bg-slate-100 text-slate-900">{children}</body>
    </html>
  );
}
