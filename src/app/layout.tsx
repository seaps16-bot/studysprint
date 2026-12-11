import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySprint",
  description: "A tiny flashcard app with Leitner boxes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="border-b border-stone-200">
          <div className="mx-auto max-w-2xl px-4 py-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-accent">
              StudySprint
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-2xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
