"use client";

import React, { useState } from "react";
import Img12 from "@/assets/partners/srm.png";
import Img7 from "@/assets/partners/gu.png";
import student1 from "@/assets/srm-student.jpg";
import student2 from "@/assets/srm-student2.png";
import leftTest from "@/assets/left-test.png";
import Image from "next/image";
import flags from "@/assets/flag.svg";
import { poppins } from "@/app/font";
import HeadingComponent from "./HeadingComponent";

const testimonials = [
  {
    id: 1,
    quote:
      "Students Choice Global helped me get scholarships I never imagined I could. The clear guidance and step-by-step support made the whole process feel easy and effortless.",
    name: "Abiskar",
    course: "B.Tech in Information Technology",
    universityLogo: Img12,
    universityAlt: "SRM Institute of Science & Technology",
    photo: student1,
  },
  {
    id: 2,
    quote:
      "Students Choice Global helped me shortlist universities that matched my profile and budget, and guided me through every step until I got my admission. Truly a stress‑free experience.",
    name: "Preethi",
    course: "2nd year in MBBS",
    universityLogo: Img7,
    universityAlt: "Kazan Federal University",
    photo: student2,
  },
];

function Testimonialssection() {
  const [current, setCurrent] = useState(0);
  const t = testimonials[current];

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <>
    <div className="pt-10 md:pt-30 ">
      <HeadingComponent text="Wall of love" className="px-12.5 text-[20px]"/>
      <p className="text-center text-[18px]  md:text-[56px] md:w-219.75 mx-auto
       text-[#1F1753] font-bold mt-10 mb-6 w-78.5 md:mt-15 md:mb-20">We helped over 10,000 Students select right course & college</p>
    </div>
      <div
        className={`relative bg-[#003D89] h-63 md:h-242 overflow-hidden `}
      >
        {/* Decorative dashed circle — top right (your existing line.png) */}
        <img
          src="/line.png"
          alt=""
          className="absolute pointer-events-none select-none 2xl:left-360"
        />

        {/* ── Main centered layout ── */}
        <div className="relative h-full flex justify-center items-center z-10 ">
          {/* Outer wrapper: card bg + floating photo sit side by side */}
          <div className="flex items-start gap-2 md:gap-10">
            {/* ── Background image card (your existing testmonial-bg.png) ── */}
            <div className="relative h-46.25 w-61.75  md:h-177.25 md:w-237.5">
              {/* Your existing bg image */}
              <img
                className="h-46.25 w-61.75 md:h-full md:w-full absolute inset-0 object-fill"
                src="/testmonial-bg.png"
                alt=""
              />

              {/* Text content overlaid on the bg image */}
              <div className="relative z-10 h-full flex flex-col justify-between pt-3.25 px-1.75 pb-4.75 md:p-5 md:pt-15 md:pb-[70.5px]">
                {/* Quote */}
                <p className="text-[10px] md:text-[36px] font-semibold text-[#1a1a2e]">
                  {t.quote}
                </p>

                {/* Name + university logo row at bottom */}
                <div className="flex justify-between w-[58%] ml-auto">
                  <div>
                    <p className="text-[8px] md:text-[24px] font-bold text-[#1F1753]">
                      {t.name}
                    </p>
                    <p className="text-[4px] md:text-[14px] text-gray-500">
                      {t.course}
                    </p>
                  </div>
                  <Image
                    src={t.universityLogo}
                    alt={t.universityAlt}
                    className="object-contain h-4.25 w-12.5 md:w-48.75 md:h-16.25"
                  />
                </div>
              </div>
            </div>

            {/* ── Student photo + arrows — OUTSIDE the card, floating to the right ── */}
            <div className="flex flex-col items-center gap-2 md:gap-4">
              {/* Rounded photo card */}
              <div className="w-19.5 h-18.25 md:w-75 md:h-70 rounded-lg md:rounded-2xl overflow-hidden shadow-lg shrink-0">
                <Image
                  src={t.photo}
                  alt={t.name}
                  width={300}
                  height={280}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Prev / Next arrows below photo */}
              <div className="ml-auto md:mr-2 flex items-center gap-1">
                <Image
                  onClick={prev}
                  aria-label="Previous"
                  src={leftTest}
                  className="w-3.5 md:w-10"
                  alt="loading..."
                />
                <Image
                  onClick={prev}
                  aria-label="Previous"
                  src={leftTest}
                   alt="loading..."
                  className="w-3.5 md:w-10 rotate-180"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-23.75 mb-6.75 max-w-360 2xl:mx-auto">
        <Image src={flags} alt="image" className="relative w-full" />
      </div>
    </>
  );
}

export default Testimonialssection;
