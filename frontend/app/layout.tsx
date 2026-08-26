import type { Metadata } from "next";

import "./globals.css";

import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  title: "OccasionCart AI",
  description:
    "AI-powered occasion shopping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
    >
      <body>
        <SiteShell>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}