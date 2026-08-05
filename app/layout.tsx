import type { Metadata } from "next";
import "./globals.css";
import {
  hind,
  hindGuntur,
  notoNastaliqUrdu,
  notoSansArabic,
  fraunces,
  instrumentSans,
} from "./fonts";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Telangana State Portal — POC",
  description: "Homepage redesign proof-of-concept",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${hind.variable} ${hindGuntur.variable} ${notoNastaliqUrdu.variable} ${notoSansArabic.variable} ${fraunces.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <head>
        {/* Runs synchronously during HTML parsing, before the browser gets to
            restore scroll position on reload — a client-side effect (even
            useLayoutEffect) fires too late, after hydration, by which point
            the browser has already restored scroll and painted it (confirmed
            live: a post-mount scrollTo(0,0) was silently overridden). Setting
            scrollRestoration to "manual" here stops the browser from
            performing that restoration at all, so refresh always lands
            wherever the HTML naturally starts: the top, i.e. Hero. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if ("scrollRestoration" in history) { history.scrollRestoration = "manual"; }`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
