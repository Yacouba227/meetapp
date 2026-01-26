import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthInitializer from "@/components/AuthInitializer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "meetAPP",
  description:
    "Next-generation video meetings powered by Zegocloud. Fast, secure, and professional.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b", // zinc-950
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`
          ${inter.variable}
          font-sans
          antialiased
          bg-zinc-950
          text-zinc-200
          selection:bg-blue-500/30
          selection:text-blue-200
        `}
      >
        {/* Layout global prêt pour navbar/footer persistants */}
        <div className="min-h-screen flex flex-col">
          <AuthInitializer>
            {children}
          </AuthInitializer>
        </div>
      </body>
    </html>
  );
}
