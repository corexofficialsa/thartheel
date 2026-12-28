import type { Metadata, Viewport } from "next";
import { Anek_Malayalam, Jost } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { ServiceWorkerRegister } from "@/components/service-worker-register";
import { CookieNotice } from "@/components/site/cookie-notice";
import { UtmCapture } from "@/components/site/utm-capture";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { displayFont } from "@/lib/fonts";
import "./globals.css";

// Brand Guide fonts: Jost for all English text (Regular to Bold) and Anek
// Malayalam for Malayalam. Both feed the `--font-sans` / `--font-heading`
// stacks in globals.css; the browser picks Anek Malayalam only for
// Malayalam characters, and next/font's unicode-range means it is only
// downloaded on pages that actually show Malayalam.
const fontJost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: "variable",
});

const fontAnek = Anek_Malayalam({
  variable: "--font-anek",
  subsets: ["malayalam"],
  weight: "variable",
  preload: false,
});

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL?.startsWith("https://") ? process.env.NEXT_PUBLIC_APP_URL : "https://www.mirqath.com";
const DESCRIPTION =
  "Mirqath Quran Academy gives learners structured, hands-on training in correct recitation: Makhraj, Tajweed, recitation and Khatm, with qualified teachers who hold a valid Ijazah. Online, Sunday to Wednesday. Run by the RICC Youth Wing, Riyadh.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Mirqath Quran Academy", template: "%s · Mirqath Quran Academy" },
  description: DESCRIPTION,
  applicationName: "Mirqath Quran Academy",
  openGraph: {
    type: "website",
    siteName: "Mirqath Quran Academy",
    title: "Mirqath Quran Academy",
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/brand/mirqath-logo.png", width: 1200, height: 1046, alt: "Mirqath Quran Academy" }],
  },
  twitter: { card: "summary", title: "Mirqath Quran Academy", description: DESCRIPTION, images: ["/brand/mirqath-logo.png"] },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Mirqath Quran Academy" },
};

export const viewport: Viewport = {
  themeColor: "#01294F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontJost.variable} ${fontAnek.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only z-[60] rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster />
          <ServiceWorkerRegister />
          <CookieNotice />
          <UtmCapture />
        </ThemeProvider>
      </body>
    </html>
  );
}
