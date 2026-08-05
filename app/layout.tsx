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
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
