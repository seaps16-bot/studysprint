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
      <body>
        <header>
          <Link href="/">StudySprint</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
