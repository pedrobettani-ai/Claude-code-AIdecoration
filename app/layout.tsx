import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI Room Decorator — See it before you buy it",
  description:
    "Upload a photo of your room and use AI to visualize how any furniture piece would look in your space.",
  keywords: [
    "interior design",
    "AI decorator",
    "furniture visualization",
    "room planner",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-sand-50 text-charcoal-800 font-sans">
        {children}
      </body>
    </html>
  );
}
