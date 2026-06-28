import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "MC 红石攻略 - 掌握红石科技，从入门到生电",
    template: "%s | MC 红石攻略",
  },
  description:
    "最全面的 Minecraft 红石科技攻略网站，从基础红石元件到进阶机械，再到社区神仙建筑，一站式掌握红石科技。",
  keywords: ["Minecraft", "红石", "红石科技", "红石攻略", "MC", "我的世界"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="relative z-[1] flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}