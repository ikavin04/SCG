"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import PartnerCard from "../../../components/PartnerCard";
import BreadCrumd from "../../../components/BreadCrumd";

export default function LoansHero() {
  const partners = [
    { logo: "/banks/icici.png", alt: "ICICI Bank" },
    { logo: "/banks/axis.png", alt: "Axis Bank" },
    { logo: "/banks/credila.png", alt: "Credila" },
    { logo: "/banks/union.png", alt: "Union Bank" },
    { logo: "/banks/idfc.png", alt: "IDFC First Bank" },
    { logo: "/banks/yesbank.png", alt: "Yes Bank" },
    { logo: "/banks/avanse.png", alt: "Avanse" },
    { logo: "/banks/auxilo.png", alt: "Auxilo" },
    { logo: "/banks/prodigy.png", alt: "Prodigy Finance" },
  ];

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      {/*
        FIX 1: pt-[150px] → increases gap between navbar and breadcrumb
        mb-[60px]         → gap between breadcrumb and hero card
      */}
      <section className="w-full bg-white flex flex-col items-center pt-[150px] pb-10 lg:pb-16 px-[12px] lg:px-4">

        {/* BREADCRUMB — hidden on mobile, visible on desktop */}
        <div className="hidden lg:block w-full max-w-325 mb-[60px]">
          <BreadCrumd />
        </div>

        {/* HERO CARD
            Mobile:  319×596px, stacks vertically
            Desktop: full width up to max-w-325, side-by-side
        */}
        <div className="
          w-full max-w-[319px] min-h-[596px]
          lg:max-w-325 lg:min-h-125.5
          bg-[#ECECF2] border border-[#D9D9D9] rounded-[10px]
          relative overflow-hidden
          flex flex-col lg:flex-row
        ">

          {/* LEFT CONTENT */}
          <div className="px-[16px] lg:pl-9 lg:pr-4 pt-[20px] pb-[20px] lg:py-12 w-full lg:w-150 relative z-10 flex flex-col">

            {/* Heading — mobile: 18px, desktop: 36px */}
            <h1 className="text-[18px] lg:text-[36px] font-semibold text-[#1F1753] leading-[26px] lg:leading-[48px]">
              Never Run Out of Funds While You Study Overseas
            </h1>

            {/* Paragraph — mobile: 14px normal, desktop: 20px semibold */}
            <p className="mt-[12px] lg:mt-6 text-[14px] lg:text-[20px] text-[#1F1753] leading-[20px] lg:leading-[26px] font-normal lg:font-semibold max-w-120">
              Our loans are designed with no credit check or credit score
              requirement, offering students a stress-free financing solution
              for education.
            </p>

            {/* Bullet Points — mobile: 13px, desktop: 16px */}
            <ul className="mt-[12px] lg:mt-6 space-y-[6px] lg:space-y-3 text-[13px] lg:text-[16px] text-[#333333]">
              <li className="flex items-center gap-2">
                <span className="font-bold">•</span> Affordable Rates
              </li>
              <li className="flex items-center gap-2">
                <span className="font-bold">•</span> Quick Disbursal
              </li>
              <li className="flex items-center gap-2">
                <span className="font-bold">•</span> Your Own Loan Advisor
              </li>
            </ul>

            {/* Button — full width on mobile, auto on desktop */}
            <div className="mt-[16px] lg:mt-10 w-full lg:w-auto">
              <SecondaryButton
                text="Check Your Eligibility"
                size="small"
                className="w-full lg:w-auto lg:text-[16px] lg:h-12.5 lg:px-8"
              />
            </div>

            {/* IMAGE — mobile only, below button */}
            <div className="relative w-full h-[240px] mt-[20px] lg:hidden">
              <Image
                src="/service/loan-hero.png"
                alt="Loan Illustration"
                fill
                className="object-contain object-center"
              />
            </div>
          </div>

          {/* IMAGE — desktop only, absolute bottom-right */}
          <div className="hidden lg:block absolute right-0 bottom-0 w-125 h-115">
            <Image
              src="/service/loan-hero.png"
              alt="Loan Illustration"
              fill
              className="object-contain object-bottom-right"
              priority
            />
          </div>
        </div>
      </section>

      {/* ================= WHY SECTION ================= */}
      <section className="w-full bg-white py-[24px] lg:py-6">
        <div className="w-full max-w-325 mx-auto px-[28px] lg:px-6">

          <h2 className="text-[20px] lg:text-[24px] font-bold leading-[28px] lg:leading-[31px] text-[#1F1753]">
            Why Education Loan with Students Choice Global?
          </h2>

          <p className="mt-[12px] lg:mt-6 text-[16px] lg:text-[18px] leading-[22px] lg:leading-[27px] text-black">
            Are you dreaming of pursuing an international education, but
            financial constraints stand in your way? We would be your
            trusted partner on this educational journey.
          </p>

          <div className="mt-[20px] lg:mt-10">
            <h3 className="text-[18px] font-semibold text-[#1F1753]">
              1. Trusted Expertise
            </h3>
            <p className="mt-[8px] lg:mt-4 text-[16px] lg:text-[18px] leading-[22px] lg:leading-[27px] text-black">
              Students Choice Global has fulfilled the global education dreams
              of over 10,000 students.
            </p>
          </div>

          <div className="mt-[20px] lg:mt-10">
            <h3 className="text-[18px] font-semibold text-[#1F1753]">
              2. Strong Financing Partners
            </h3>
            <p className="mt-[8px] lg:mt-4 text-[16px] lg:text-[18px] leading-[22px] lg:leading-[27px] text-black">
              Our financing partners have sanctioned over 100 Crore INR in education loans.
            </p>
          </div>

        </div>
      </section>

      {/* ================= PARTNERS GRID ================= */}
      <section className="w-full bg-white py-[24px] lg:py-14 flex justify-center">
        <div className="w-full max-w-325 px-[12px] lg:px-6">
          <div className="grid grid-cols-3 gap-[8px] lg:gap-12">
            {partners.map((partner, index) => (
              <PartnerCard
                key={index}
                logo={partner.logo}
                alt={partner.alt}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL VIDEO SECTION ================= */}
      <section className="w-full bg-white pb-[60px] lg:pb-30">
        <div className="w-full max-w-325 mx-auto px-[12px] lg:px-6">

          <h2 className="text-center text-[20px] lg:text-[36px] font-bold text-[#1F1753] leading-[28px] lg:leading-[44px]">
            Hear From Our Students
          </h2>

          <div className="mt-[32px] lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] lg:gap-10">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="relative mx-auto w-full max-w-[300px] md:max-w-full rounded-[16px] overflow-hidden"
                style={{ aspectRatio: "300 / 238.06" }}
              >
                <Image
                  src={`/students/video${num}.jpg`}
                  alt={`Student Video ${num}`}
                  fill
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[60px] h-[60px] lg:w-[70px] lg:h-[70px] bg-white rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-0 h-0 border-l-[14px] lg:border-l-[16px] border-l-[#1F1753] border-y-[9px] lg:border-y-[10px] border-y-transparent ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}