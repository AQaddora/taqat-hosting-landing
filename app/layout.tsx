import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora, Space_Mono, Cairo } from "next/font/google";
import { LangProvider } from "@/components/lang-context";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TAQAT Hosting — Host your project on TAQAT Academy",
  description:
    "Deploy full-stack apps in minutes on TAQAT Academy Hosting. Auto-detect your stack, one-click databases, in-browser terminal, native SSH. Free for TAQAT trainees.",
  openGraph: {
    title: "TAQAT Hosting — Host your project on TAQAT Academy",
    description:
      "Deploy full-stack apps in minutes. Auto-detect your stack, one-click databases, in-browser terminal, native SSH.",
    url: "https://landing.apps.taqat.academy",
    siteName: "TAQAT Hosting",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TAQAT Hosting",
    description: "Host your project on TAQAT Academy",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  metadataBase: new URL("https://landing.apps.taqat.academy"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${sora.variable} ${mono.variable} ${cairo.variable} font-sans antialiased`}
        style={{ margin: 0 }}
      >
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
