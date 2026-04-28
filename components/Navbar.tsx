import React from "react";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="w-full sticky top-0 z-50 border-b border-white/10 bg-gradient-to-b from-[#0b0f17] to-[#070a12] backdrop-blur-md">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">

        <Link href="/" className="inline-block">

          <h1 className="text-base sm:text-lg font-semibold text-white tracking-tight hover:opacity-80 transition">
            Catalog
          </h1>

        </Link>

      </div>

    </div>
  );
}