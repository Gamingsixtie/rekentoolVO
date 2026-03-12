import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rekentool VO — Prijsvergelijking onderwijsproducten",
  description:
    "Objectieve kostenvergelijking tussen Cito-producten en concurrerende onderwijstoets- en volgsystemen voor het voortgezet onderwijs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased">
        <header className="bg-cito-primary text-white no-print">
          <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6">
            <h1 className="text-2xl font-bold tracking-tight">Rekentool VO</h1>
            <p className="mt-0.5 text-sm text-white/70">
              Prijsvergelijking onderwijsproducten — Schooljaar 2025-2026
            </p>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">{children}</main>
        <footer className="border-t border-cito-border bg-cito-surface py-6 text-center text-sm text-cito-text-muted no-print">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            Alle prijzen excl. BTW tenzij anders vermeld · Schooljaar
            2025-2026
          </div>
        </footer>
      </body>
    </html>
  );
}
