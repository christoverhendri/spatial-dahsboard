import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LEGACY Dashboard",
  description: "Local-data Empowered Geospatial Allocation Child-risk sYstem",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.className} h-full antialiased bg-background text-foreground`}
    >
      <body className="min-h-full flex overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col h-screen overflow-y-auto bg-gray-50/50">
          {children}
        </div>
      </body>
    </html>
  );
}
