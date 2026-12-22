import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import TargetCursor from "@/components/TargetCursor";
import { EnquiryProvider } from "@/components/EnquiryProvider";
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
  title: "Rahan M | Software Engineer, Systems & ML Builder",
  description:
    "Portfolio of Rahan M — B.Tech CSE student at NIT Calicut, upcoming Microsoft intern, and freelance software developer & technical consultant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-teal/25 selection:text-navy">
        <EnquiryProvider>
          <TargetCursor
            targetSelector="a, button, .cursor-target"
            spinDuration={2}
            hideDefaultCursor
            parallaxOn
          />
          {children}
        </EnquiryProvider>
      </body>
    </html>
  );
}
