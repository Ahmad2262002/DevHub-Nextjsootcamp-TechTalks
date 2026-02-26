/**
 * RootLayout
 * 
 * Provides the core HTML structure for the entire Next.js application.
 * It initializes global configurations like fonts, SEO metadata, and root-level UI components (Toaster).
 */

import type { Metadata, Viewport } from "next";
// Import Google Fonts from the optimize loader to ensure performance and correct typography.
import { Inter, Outfit } from "next/font/google";
// Import the global toast notification container.
import { Toaster } from "sonner";
import "./globals.css";
import { Providers } from "@/components/Providers";

// Configure the 'Inter' font (general UI text).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Configure the 'Outfit' font (headings and branding).
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

// Define the mobile-friendly viewport settings, including the browser's theme color.
export const viewport: Viewport = {
  themeColor: "#0f172a",
}

/**
 * Global Metadata Configuration
 * Used by Next.js to generate <title>, <meta> tags for SEO, and social sharing links.
 */
export const metadata: Metadata = {
  title: {
    // Default title used if the page doesn't specify one.
    default: "DEV_HUB // Developer Community Platform",
    // Template for page titles: "[Page Name] | DEV_HUB"
    template: "%s | DEV_HUB"
  },
  description: "A premium community platform for developers to share knowledge, showcase projects, and connect with peers.",
  keywords: ["developer", "community", "programming", "tech", "hub", "projects"],
  authors: [{ name: "TechTalks Team" }],
  icons: {
    icon: "/favicon.ico",
  },
};

/**
 * RootLayout Component
 * @param children - The active page content being rendered within the layout.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // Apply the CSS variables for fonts and define the dark theme body styles.
        // 'antialiased' improves font rendering on macOS.
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-slate-950 text-slate-200 flex flex-col min-h-screen`}
      >
        <Providers>
          {/* Render the current route's page component */}
          {children}

          {/* 
            Global Notification System (Toaster) 
            Configured with custom hex colors to match the app's 'Luxe' aesthetic.
          */}
          <Toaster
            position="bottom-right"
            theme="dark"
            toastOptions={{
              style: {
                background: "#0f172a",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#e2e8f0",
                fontFamily: "monospace",
                fontSize: "12px",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}