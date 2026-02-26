"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import ExpertCounsellingCard from "@/components/ExpertCounsellingCard";
import seuImg from "@/assets/university/Russia/Kazan State Medical University.png";
import HorizondalDashed from "@/components/HorizondalDashed";
import BreadCrumd from "@/components/BreadCrumd";
import YellowCTA from "@/components/YellowCTA";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";

const whyFirstLine =
  "NMC (India) & WHO Recognized: Graduates can take FMGE/NExT to practice in India.";

const whyPoints = [
  "English-Medium MBBS Program: Tailored for international students with support for learning Russian for clinical practice.",
  "Affordable Medical Education: One of the cost-effective options among Russian medical universities.",
  "Large Student Community: Thousands of students from many countries, fostering global exposure.",
  "Modern Infrastructure & Clinical Exposure: Extensive training across multiple hospitals and healthcare centers in Tatarstan.",
];

export default function kazanUniversityPage() {
  const leftColRef = useRef(null);
  const cardRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const leftCol = leftColRef.current;
    const rightCol = rightColRef.current;

    if (!card || !leftCol || !rightCol) return;

    const handleScroll = () => {
      if (!card || !leftCol || !rightCol) return;

      const cardHeight = card.offsetHeight;
      const leftColHeight = leftCol.offsetHeight;
      const maxTravel = leftColHeight - cardHeight;
      const rightColTop = rightCol.getBoundingClientRect().top;
      const stickyOffset = 140;

      let travel = -(rightColTop - stickyOffset);
      travel = Math.max(0, Math.min(travel, maxTravel));

      card.style.transform = `translateY(${travel}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();
  return (
    <>
      {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
      <div className="min-h-screen pt-23">
        <HorizondalDashed />

        {/* BREADCRUMB - hidden on mobile */}
        <div className="hidden md:block px-4 pt-[60px] md:mx-8 max-w-360 2xl:mx-auto">
          <div className="max-w-[1320px] mx-20 ">
            <BreadCrumd />
          </div>
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <div className="px-4 md:mx-8 max-w-360 2xl:mx-auto">
          <div className="max-w-[1320px] mx-auto md:mx-20 pt-5 md:pt-[40px] grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-4">
            {/* ================= LEFT SECTION ================= */}
            <div className="px-[12px] md:px-0" ref={leftColRef}>
              {/* RESPONSIVE IMAGE */}
              <div className="relative w-[320px] h-[239px] md:w-full md:h-[350px] lg:h-[400px] rounded-[12px] overflow-hidden mx-auto md:mx-0">
                <Image
                  src={seuImg}
                  alt="N.P. Ogarev Mordovia State University"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* MAIN TITLE */}
              <h1 className="mt-[20px] text-[18px] md:text-[28px] lg:text-[36px] font-bold text-[#1F1753] leading-[26px] md:leading-[36px] lg:leading-[44px]">
                Kazan State Medical University
              </h1>

              {/* WHY SECTION */}
              <h2 className="mt-[24px] text-[16px] md:text-[20px] lg:text-[22px] font-semibold text-black leading-[24px] md:leading-[28px]">
                Why Choose This University?
              </h2>

              {/* FIRST LINE — no bullet */}
              <p className="mt-[12px] text-[14px] md:text-[16px] lg:text-[18px] text-[#6B6B6B] leading-[22px] md:leading-[26px] lg:leading-[30px]">
                {whyFirstLine}
              </p>

              {/* BULLET POINTS */}
              <ul className="mt-[4px] space-y-[4px]">
                {whyPoints.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-[6px] text-[14px] md:text-[16px] lg:text-[18px] text-[#6B6B6B] leading-[22px] md:leading-[26px] lg:leading-[30px]"
                  >
                    <span className="flex-shrink-0">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* COURSE DETAILS */}
              <div className="mt-[30px] space-y-[24px]">
                {[
                  {
                    title: "Course Duration",
                    text: "6 years (5 years academic + 1 year clinical internship)",
                  },
                  {
                    title: "Medium of Instruction",
                    text: "English (with optional Russian language training).",
                  },
                  {
                    title: "Intake",
                    text: "September intake usually starts every year",
                  },
                  {
                    title: "NEET Requirement",
                    text: "Indian students must qualify NEET to be eligible for Indian recognition and FMGE/NExT later",
                  },
                  {
                    title: "Hostel & Facilities",
                    text: "On-campus hostel accommodation available for international students",
                  },
                  {
                    title: "Food",
                    text: "Indian food options provided in campus mess canteen",
                  },
                ].map((item, index) => (
                  <div key={index}>
                    <h3 className="text-[16px] md:text-[20px] lg:text-[22px] font-semibold text-black leading-[24px] md:leading-[28px]">
                      {item.title}
                    </h3>
                    <p className="mt-[6px] text-[14px] md:text-[16px] lg:text-[18px] text-[#6B6B6B] leading-[22px] md:leading-[26px] lg:leading-[30px]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= RIGHT SECTION ================= */}
            <div ref={rightColRef} className="hidden lg:block relative">
              <div
                ref={cardRef}
                className="flex justify-end will-change-transform"
                style={{ transform: "translateY(0px)" }}
              >
                <ExpertCounsellingCard />
              </div>
            </div>
          </div>
        </div>

        {/* ================= TESTIMONIAL SECTION ================= */}
        <section className="w-full flex justify-center pt-[60px] lg:pt-[90px] pb-[80px] lg:pb-[120px] ">
          <div className="w-full max-w-[1300px] px-4">
            <h2 className="text-center text-[20px] md:text-[24px] lg:text-[36px] font-semibold text-[#1F1753] leading-[28px] md:leading-[32px] lg:leading-[40px]">
              Hear From Our Students
            </h2>

            <div className="mt-10 md:mx-8 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px] lg:gap-[32px] place-items-center sm:place-items-stretch">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className="relative w-[300px] h-[238px] sm:w-full sm:h-[240px] md:h-[260px] lg:w-full lg:h-[296px] rounded-[16px] overflow-hidden"
                >
                  <img
                    src={`/students/video${num}.jpg`}
                    alt={`Student ${num}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[60px] h-[60px] lg:w-[70px] lg:h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                      <div className="w-0 h-0 border-l-[14px] lg:border-l-[16px] border-l-[#1F1753] border-y-[9px] lg:border-y-[10px] border-y-transparent ml-1"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= HORIZONTAL DIVIDER ================= */}
        <HorizondalDashed />

        {/* ================= YELLOW CTA SECTION ================= */}
        <div className="px-full">
          <YellowCTA />
        </div>
      </div>
    </>
  );
}
