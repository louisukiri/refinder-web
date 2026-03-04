import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "REFinder — Find Properties As You Drive",
  description:
    "REFinder shows you for-sale properties near your current location in real time. Powered by live listing data.",
  openGraph: {
    title: "REFinder — Find Properties As You Drive",
    description: "Real-time nearby property listings on your Android phone.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`}>{children}</body>
    </html>
  );
}
