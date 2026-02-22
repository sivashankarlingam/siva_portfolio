import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import ParticlesBackground from "@/components/ui/ParticlesBackground";
import RotatingBackground from "@/components/ui/RotatingBackground";
import ScrollProgress from "@/components/ui/ScrollProgress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "L.L.V. SIVA SHANKAR | Portfolio",
  description: "MCA Student & AI / Full Stack Developer Portfolio",
  openGraph: {
    title: "L.L.V. SIVA SHANKAR | Portfolio",
    description: "Personal portfolio of L.L.V. SIVA SHANKAR, showcasing AI and Full Stack development projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-neon-2/30 selection:text-white bg-background text-foreground min-h-screen`}
      >
        <ScrollProgress />
        <CustomCursor />
        <ParticlesBackground />
        <RotatingBackground />

        <main className="relative z-10 w-full overflow-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
