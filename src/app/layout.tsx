import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio | ชื่อของคุณ",
  description: "เว็บไซต์แนะนำตัวและรวบรวมผลงานของชื่อของคุณ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
