"use client";

import "./globals.css";
import Navbar from "@/components/Navbar";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const hideNavbar = pathname === "/";

  return (
    <html lang="en">
      <body className="bg-[#0b0f17] text-white">

        {!hideNavbar && <Navbar />}

        {children}

      </body>
    </html>
  );
}