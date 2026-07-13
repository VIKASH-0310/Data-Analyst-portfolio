import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vikash M | Data Analyst Portfolio",
  description:
    "Professional portfolio of Vikash M, a results-driven Data Analyst specializing in Python, SQL, Power BI, and Deep Learning.",
  keywords: [
    "Vikash M",
    "Data Analyst",
    "Portfolio",
    "Python",
    "SQL",
    "Power BI",
    "Deloitte Data Analytics",
    "Deep Learning",
    "OpenCV",
    "B.Tech AI & Data Science",
  ],
  authors: [{ name: "Vikash M" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="bg-pure-black text-white antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
