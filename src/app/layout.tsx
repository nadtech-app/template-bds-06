import type { Metadata } from "next";
import "./globals.css";
import { Footer, Header } from "@/components/sites/anyla/SiteShell";
export const metadata: Metadata = { title: "Anyla Sầm Sơn Hotels", description: "Khách sạn 5 sao tại Sầm Sơn, Thanh Hóa" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet"/></head><body suppressHydrationWarning><Header/>{children}<Footer/></body></html>; }
