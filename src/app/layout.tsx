import type { Metadata } from "next";
import MouseLight from "../components/MouseLight";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rat Lungmas (Sun) | Full Stack Developer",
  description:
    "Portfolio of Rat Lungmas (Sun), a full stack developer building thoughtful digital experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className="scroll-smooth" lang="en">
      <body className="relative min-h-screen overflow-x-hidden bg-space-950 font-sans text-slate-100 antialiased selection:bg-cyan-200 selection:text-slate-950">
        <MouseLight />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
