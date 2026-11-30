import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Navbar } from "@/components/navbar";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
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
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  keywords: [
    "Kritarth Agrawal",
    "Kavach",
    "Kavach CareOS",
    "Airchains",
    "GraniteDB",
    "PocketHunter",
    "Lurkwire",
    "zkFHE",
    "AI Agents",
    "Rust",
  ],
  openGraph: {
    title: DATA.name,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [DATA.avatarUrl],
  },
  twitter: {
    title: DATA.name,
    card: "summary_large_image",
    description: DATA.description,
    images: [DATA.avatarUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "relative min-h-screen bg-background font-sans antialiased",
          geistSans.variable,
          geistMono.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="absolute inset-x-0 top-0 z-0 h-[100px] overflow-hidden">
            <div
              className="h-full w-full"
              style={{
                maskImage: "linear-gradient(to bottom, black, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black, transparent)",
              }}
            >
              <FlickeringGrid
                className="size-full"
                squareSize={2}
                gridGap={2}
                flickerChance={0.12}
                maxOpacity={0.28}
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-2xl px-6 py-12 pb-24 sm:py-24">
            {children}
          </div>

          <Navbar />
        </ThemeProvider>
      </body>
    </html>
  );
}
