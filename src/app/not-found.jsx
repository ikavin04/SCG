import React from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { poppins } from "@/app/font";

export default function NotFound() {
  return (
    <div
      className={`relative min-h-screen bg-white overflow-hidden flex flex-col ${poppins.className}`}
    >
      {/* ── Decorative blobs ── */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#1F1753] opacity-5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#1F1753] opacity-10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-24 left-10 w-40 h-40 rounded-full border-2 border-dashed border-[#1F1753] opacity-10" />

      {/* ── Navbar strip ── */}
      <nav className="flex items-center px-8 md:px-20 py-5 flex-shrink-0">
        <Link href="/">
          <Image
            src={logo}
            alt="Students Choice Global"
            className="h-14 w-auto"
          />
        </Link>
      </nav>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-8 py-16">
        {/* Giant 404 */}
        <div className="relative select-none">
          <p className="text-[130px] md:text-[200px] font-black leading-none text-[#1F1753] opacity-5 absolute inset-0 flex items-center justify-center translate-y-2 translate-x-2">
            404
          </p>
          <div className="relative flex items-center justify-center gap-2 md:gap-4">
            <span className="text-[120px] md:text-[180px] font-black leading-none text-[#1F1753]">
              4
            </span>
            <span className="text-[120px] md:text-[180px] font-black leading-none text-[#1F1753]">
              0
            </span>
            <span className="text-[120px] md:text-[180px] font-black leading-none text-[#1F1753]">
              4
            </span>
          </div>
        </div>

        {/* Card with message */}
        <div className="bg-white rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.09)] border border-gray-100 px-8 md:px-14 py-8 max-w-lg w-full">
          <h1 className="text-[22px] md:text-[28px] font-bold text-[#1F1753] mb-3">
            Oops! Page not found
          </h1>
          <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's
            get you back on track to finding the right university.
          </p>
        </div>

        {/* Single action */}
        <Link
          href="/"
          className="px-8 py-4 bg-[#1F1753] text-white text-[14px] font-semibold rounded-xl hover:bg-[#2d2a7a] transition-colors duration-200 whitespace-nowrap"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
