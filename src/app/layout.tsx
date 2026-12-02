import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anyla Sầm Sơn Hotels",
  description: "Anyla Sầm Sơn Hotels",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Display:wght@400;500;600;700&display=swap" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/site.css" />
      </head>
      {children}
    </html>
  );
}
