import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jiliane Aguanza | Personal Site",
  description: "A personal site built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="bg-slate-900 px-6 py-5 text-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
            <Link href="/" className="text-xl font-bold hover:text-blue-300">
              Jiliane Aguanza
            </Link>
            <div className="flex flex-wrap gap-6">
              <Link href="/" className="hover:text-blue-300">
                Home
              </Link>
              <Link href="/about" className="hover:text-blue-300">
                About
              </Link>
              <Link href="/projects" className="hover:text-blue-300">
                Projects
              </Link>
            </div>
          </div>
        </nav>

        <main className="mx-auto min-h-[calc(100vh-160px)] w-full max-w-5xl px-6 py-12">
          {children}
        </main>

        <footer className="border-t py-6 text-center text-gray-500">
          © 2026 Jiliane Aguanza
        </footer>
      </body>
    </html>
  );
}
