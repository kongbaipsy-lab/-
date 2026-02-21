import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 心理健康新闻 Dashboard",
  description: "追踪人工智能在心理健康领域的最新动态与研究成果",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
