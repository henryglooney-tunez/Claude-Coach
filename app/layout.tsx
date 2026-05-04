import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shell/theme-provider";
import { Sidebar } from "@/components/shell/sidebar";
import { CoachDock } from "@/components/shell/coach-dock";
import { MobileNav } from "@/components/shell/mobile-nav";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Claude Coach — performance OS",
  description:
    "Personal endurance training command center. WHOOP, Strava, Garmin, and an embedded AI coach.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0c10" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${mono.variable}`}
    >
      <body className="app-vignette">
        <ThemeProvider>
          <TooltipProvider delayDuration={120}>
            <div className="app-frame flex min-h-screen">
              <Sidebar />
              <div className="flex-1 min-w-0 flex flex-col pb-16 lg:pb-0">
                {children}
              </div>
            </div>
            <MobileNav />
            <CoachDock />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
