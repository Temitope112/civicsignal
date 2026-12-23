
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense, type ReactNode } from "react";

import { SiteHeader } from "@/components/layout/site-header";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CivicSignal — Community issues. Visible progress.",
    template: "%s | CivicSignal",
  },
  description:
    "A community-powered platform for reporting neighbourhood issues and tracking visible progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Suspense
          fallback={
            <div
              className="h-[76px] border-b border-border bg-canvas"
              aria-hidden="true"
            />
          }
        >
          <SiteHeader />
        </Suspense>

        {children}
      </body>
    </html>
  );
}
