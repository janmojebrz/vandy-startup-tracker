import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vanderbilt Startup & Innovation Tracker",
  description:
    "Analytical commercialization tracker mapping Vanderbilt University & VUMC research grants, faculty labs, patents, and 2025–2026 spinout startups.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0B0E14] text-[#F5F7FA] selection:bg-[#CFAE70]/30 selection:text-[#F5F7FA]">
        {children}
      </body>
    </html>
  );
}
