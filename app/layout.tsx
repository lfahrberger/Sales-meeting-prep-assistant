import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sales Meeting Prep and Follow-Up Assistant",
  description: "Capture meeting notes, generate AI summaries, and track historical customer conversations."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="topbar">
            <div className="topbar-inner">
              <Link href="/" className="brand">
                Sales Meeting Prep and Follow-Up Assistant
              </Link>
              <nav className="nav-links" aria-label="Primary">
                <Link href="/new-meeting">New Meeting</Link>
                <Link href="/meetings">Meeting History</Link>
              </nav>
            </div>
          </header>
          <main className="container">{children}</main>
        </div>
      </body>
    </html>
  );
}
