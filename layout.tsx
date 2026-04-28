import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ShadowBackground } from "@/components/ui/shadow-background";
import { Scene } from "@/components/three/scene";
import { HologramChat } from "@/components/ui/hologram-chat";
import { AdminDashboard } from "@/components/ui/admin-auth";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Solo Leveling Shop",
  description: "Level up your gaming experience with top-tier currency and subscriptions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ShadowBackground />
        <Scene />
        <AdminDashboard />
        {children}
        <HologramChat />
      </body>
    </html>
  );
}
