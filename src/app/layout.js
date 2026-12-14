import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import CursorDot from "@/components/CursorDot";
import CommandPalette from "@/components/CommandPalette";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "@/data/site";

const font = localFont({
  src: "./fonts/Switzer-Variable.woff2",
  weight: "100 900",
  display: "swap",
});

const serif = localFont({
  src: "./fonts/Sentient-VariableItalic.woff2",
  weight: "200 700",
  style: "italic",
  display: "swap",
  variable: "--font-serif",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    // Static PNG (GitHub Pages can't run Next's image route). Made from the old
    // opengraph-image.js design; replace public/og-image.png to change it.
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE_NAME} — Full-Stack Engineer · AI` }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${font.className} ${serif.variable}`}>
        <SmoothScroll />
        <CursorDot />
        <Header />
        <PageTransition>{children}</PageTransition>
        <CommandPalette />
      </body>
    </html>
  );
}
