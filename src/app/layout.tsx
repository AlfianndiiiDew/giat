import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AOSInit } from "@/components/ui/scroll";
import ChatWidget from "@/components/ChatWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const Background = () => (
  <div className="fixed inset-0 z-[-1] bg-white overflow-hidden">
    <div className="absolute top-[10%] -right-[10%] w-[70vw] h-[70vw] bg-gray-100 rounded-full blur-[100px]" />
    <div className="absolute -bottom-[10%] left-[20%] w-[50vw] h-[50vw] bg-black/5 rounded-full blur-[120px]" />
    <div 
      className="absolute -top-[10%] -left-[10%] w-[35vw] h-[35vw] bg-red-500/15 rounded-full blur-[90px] animate-pulse" 
      style={{ animationDuration: '8s' }} 
    />
    <div className="absolute bottom-[5%] -right-[5%] w-[25vw] h-[25vw] bg-red-600/10 rounded-full blur-[80px]" />
  </div>
);
export const metadata: Metadata = {
  title: "Metic Ai",
  description: "Platform Ai yang berguna untuk membantu dalam mengembangkan bisnis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

        <Background />
        <AOSInit />
        <ChatWidget />
        {children}
      </body>
    </html>
  );
}
