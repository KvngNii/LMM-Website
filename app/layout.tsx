import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lavittamm.com"),
  title: "LMM | Brand and Creative Partner",
  description:
    "LMM is a brand and creative partner bringing strategy, design and marketing together for founders who care about what they build and the people they serve.",
  openGraph: {
    title: "LMM | Brand and Creative Partner",
    description: "Strategy, identity, content and marketing from one team, for founders who care about what they build.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#191919", width: "device-width", initialScale: 1 };

const preload = ["Manrope-Medium", "Manrope-SemiBold", "FreightDispProBook-Italic"];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script below adds the "js" class to <html> before
    // React hydrates, and some browser extensions add attributes too. Both are expected.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <style dangerouslySetInnerHTML={{ __html: "html.js .reveal{visibility:hidden}" }} />
        <noscript><style>{".reveal{visibility:visible!important}"}</style></noscript>
        {preload.map((f) => (
          <link key={f} rel="preload" as="font" type="font/woff2" href={`/fonts/${f}.woff2`} crossOrigin="anonymous" />
        ))}
      </head>
      <body>
        <CartProvider>
          <SmoothScroll />
          <Nav />
          <CartDrawer />
          <main className="relative z-10 bg-ivory">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
