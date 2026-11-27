import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./ds-loading.css";
import Splash from "@/components/Splash";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Dealspot Connect - ಡೀಲ್ ಸ್ಪಾಟ್",
  description: "Rural Marketplace for Karnataka Villages",
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

// Runs before first paint: skip the splash if it already played in this browser session.
const SPLASH_SEEN_SCRIPT = "try{if(sessionStorage.getItem('ds_splash_seen'))document.documentElement.classList.add('ds-seen')}catch(e){}";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="kn" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SPLASH_SEEN_SCRIPT }} />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Splash />
        <Providers>
          {children}
        </Providers>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
