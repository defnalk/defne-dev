import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { SITE } from "../../content/site";
import { ScrollProvider } from "@/components/ScrollProvider";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: { default: SITE.ogTitle, template: `%s — ${SITE.name}` },
  description: SITE.ogDescription,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: `https://${SITE.domain}` }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    url: `https://${SITE.domain}`,
    title: SITE.ogTitle,
    description: SITE.ogDescription,
    siteName: SITE.name,
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.ogTitle,
    description: SITE.ogDescription,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07090c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} dark`}>
      <body className="font-sans bg-ink-950 text-steam-50 grain">
        <ScrollProvider>{children}</ScrollProvider>
      </body>
    </html>
  );
}
