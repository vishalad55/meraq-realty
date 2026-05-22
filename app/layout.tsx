import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import LoadingScreen from "@/components/ui/LoadingScreen";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased grain">
        <LoadingScreen />
        <ScrollProgress />
        <CustomCursor />
        <WhatsAppButton />
        {children}
      </body>
    </html>
  );
}
