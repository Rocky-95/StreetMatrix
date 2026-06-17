import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Street Matrix | Sustainable Mobility & Smart Cities",
  description:
    "Street Matrix works towards making cities more livable and sustainable through expertise in Urban Planning, Mobility, Safety, Smart Tech, and Visual Design.",
  keywords: [
    "sustainable cities",
    "urban planning",
    "smart mobility",
    "urban safety",
    "street design",
    "sustainable transport",
  ],
  openGraph: {
    title: "Street Matrix | Sustainable Mobility & Smart Cities",
    description:
      "Making cities more livable and sustainable through Urban Planning, Mobility, Safety, and Visual Design.",
    type: "website",
    url: "https://www.streetmatrix.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
