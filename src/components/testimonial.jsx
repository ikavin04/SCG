"use client";

import { useState } from "react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    quote:
      "Students Choice Global helped me get scholarships I never imagined I could. The clear guidance and step-by-step support made the whole process feel easy and effortless.",
    name: "Abiskar",
    program: "B.Tech in Information Technology",
    university: "SRM",
    universityLogo: "/srm-logo.png", // replace with actual logo path
    image: "/abiskar.jpg", // replace with actual image path
  },
  {
    id: 2,
    quote:
      "The team at Students Choice Global was incredibly supportive throughout my application journey. I couldn't have done it without them.",
    name: "Priya",
    program: "MBA in Finance",
    university: "SRM",
    universityLogo: "/srm-logo.png",
    image: "/priya.jpg",
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="w-full bg-[#1a4fba] py-16 px-4 flex items-center justify-center min-h-[340px]">
      <div className="relative w-full max-w-3xl">
        {/* Decorative dashed border lines */}
        <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-dashed border-white/30 rounded-tl-2xl pointer-events-none" />
        <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-dashed border-white/30 rounded-br-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row gap-4 items-stretch">
          {/* Quote Card */}
          <div className="relative flex-1 bg-[#dde6f5] rounded-3xl p-8 pb-16 shadow-lg overflow-hidden">
            {/* Large decorative quotation marks */}
            <div className="absolute -bottom-4 left-6 flex gap-2 select-none pointer-events-none">
              <span
                className="text-[120px] leading-none text-white font-serif"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <span
                className="text-[120px] leading-none text-white font-serif"
                aria-hidden="true"
              >
                &ldquo;
              </span>
            </div>

            {/* Quote text */}
            <p className="text-[#1a1a1a] text-lg md:text-xl font-medium leading-relaxed mb-10">
              {t.quote}
            </p>

            {/* Author info */}
            <div className="absolute bottom-5 left-8 right-8 flex items-center justify-between">
              <div>
                <p className="font-bold text-[#1a1a1a] text-sm">{t.name}</p>
                <p className="text-[#555] text-xs">{t.program}</p>
              </div>
              {/* University logo placeholder */}
              <div className="flex items-center gap-1">
                {/* Replace with actual <Image> when logo is available */}
                <div className="w-8 h-8 rounded-full bg-[#1a4fba] flex items-center justify-center">
                  <span className="text-white text-[8px] font-bold">SRM</span>
                </div>
                <span className="font-bold text-[#1a4fba] text-lg tracking-tight">
                  {t.university}
                </span>
              </div>
            </div>
          </div>

          {/* Right panel: photo + navigation */}
          <div className="flex flex-col items-center justify-between gap-4 md:w-44">
            {/* Student photo */}
            <div className="w-36 h-36 md:w-40 md:h-44 rounded-2xl overflow-hidden bg-gray-200 shadow-lg flex-shrink-0">
              {/* Replace src with actual image */}
              <div className="w-full h-full bg-gradient-to-br from-orange-200 to-amber-100 flex items-center justify-center text-gray-400 text-sm">
                Photo
              </div>
              {/*
                Uncomment when you have actual images:
                <Image
                  src={t.image}
                  alt={t.name}
                  width={160}
                  height={176}
                  className="object-cover w-full h-full"
                />
              */}
            </div>

            {/* Navigation arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-full border-2 border-white/60 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-full border-2 border-white/60 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}