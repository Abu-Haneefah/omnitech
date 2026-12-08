import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SmoothScroll from "@/src/components/layout/SmoothScroll";

export const metadata: Metadata = {
  title: "OmniTech",
  description: "We turn your ideas into real products, without spending a fortune. Discover digital products and custom development by OmniTech.",
  openGraph: {
    title: "OmniTech — Technology for every industry",
    description: "We turn your ideas into real products, without spending a fortune.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OmniTech — Technology for every industry",
    description: "We turn your ideas into real products, without spending a fortune.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col"><SmoothScroll />{children}</body>
    </html>
  );
}
