import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "I Know The History | Story-Backed Geopolitics & Historical Context",
  description:
    "Fast, scannable historical backstories and modern geopolitical context grounded in vetted sources with transparent citations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body className="min-h-screen bg-[#0B101B] text-[#F1F5F9] font-sans antialiased">
        <header className="sticky top-0 z-40 border-b border-[#1E293B] bg-[#0B101B]/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link href="/" className="flex items-center gap-3 group">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="text-[#C59B5F] transition-transform duration-200 group-hover:scale-105"
              >
                <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeWidth="1.5" />
                <polygon points="16,5 19.2,16 16,27 12.8,16" fill="currentColor" opacity="0.25" />
                <polygon points="16,6 18.6,16 16,14.2 13.4,16" fill="#D4AF6A" />
                <circle cx="16" cy="16" r="2" fill="#F1F5F9" />
              </svg>
              <span className="text-sm font-semibold tracking-[0.18em] text-[#F1F5F9] uppercase">
                I Know The History
              </span>
            </Link>

            <nav className="flex flex-wrap items-center gap-5 text-sm text-[#94A3B8]">
              <Link href="/" className="hover:text-[#F1F5F9] transition-colors">
                Explore
              </Link>
              <Link href="/timelines" className="hover:text-[#F1F5F9] transition-colors">
                Timelines
              </Link>
              <Link href="/collections" className="hover:text-[#F1F5F9] transition-colors">
                Collections
              </Link>
              <Link href="/library" className="hover:text-[#F1F5F9] transition-colors">
                Curated PDF Library
              </Link>
              <Link
                href="/collections#pro"
                className="rounded-full border border-[#C59B5F]/50 bg-[#121826] px-3 py-1 text-xs font-medium text-[#D4AF6A] hover:border-[#D4AF6A] transition-colors"
              >
                Pro · $7–$10/mo
              </Link>
            </nav>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}