import type { Metadata } from "next";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Divine Bridal Co.",
    template: "%s | Divine Bridal Co.",
  },
  description:
    "A private design sample for Divine Bridal Co. in Richmond, Virginia.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <aside className="preview-ribbon" aria-label="Private preview status">
          Private design preview <span aria-hidden="true">·</span> appointment requests are not sent
        </aside>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
