import type { Metadata } from "next";
import { Baloo_2, Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

const baloo = Baloo_2({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sneha Jha — A walk through Gokuldham",
  description:
    "Full-stack developer. Take a walk through Gokuldham Society — the residents will tell you about the work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${baloo.variable} ${inter.variable} antialiased`}>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
