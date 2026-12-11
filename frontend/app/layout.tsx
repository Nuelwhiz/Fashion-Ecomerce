import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import SiteChrome from "@/components/layout/SiteChrome";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
