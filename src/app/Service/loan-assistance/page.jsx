"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import LoanCard from "../../../components/LoanCard";
import HorizondalDashed from "../../../components/HorizondalDashed";
import YellowCTA from "../../../components/YellowCTA";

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
    // Horizontal padding: 28px mobile → 40px desktop
    <div className="px-7 xl:px-10">

      <div className="pt-23">
        <HorizondalDashed />
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="w-full flex justify-center py-7 xl:py-10">
        <div className="
          w-full max-w-325
          min-h-65 xl:min-h-125.5
          bg-[#ECECF2]
          border border-[#D9D9D9]
          rounded-[10px]
          relative overflow-hidden
          flex flex-col xl:flex-row
        ">

          {/* LEFT CONTENT */}
          <div className="p-7 xl:pl-15 xl:pr-4 xl:py-15 w-full xl:w-162.5 relative z-10">

            {/* Heading: 18px mobile → 42px desktop */}
            <h1 className="
              text-[18px] xl:text-[42px]
              font-semibold
              text-[#1F1753]
              leading-6.5 xl:leading-13.5
            ">
              Never Run Out of Funds While You Study Overseas
            </h1>

            {/* Paragraph: 28px gap mobile → 40px desktop */}
            <p className="
              mt-7 xl:mt-10
              text-[14px] xl:text-[20px]
              text-[#1F1753]
              leading-5 xl:leading-7.5
              font-semibold
              max-w-120
            ">
              Our loans are designed with no credit check or credit score
              requirement, offering students a stress-free financing solution
              for education.
            </p>

            {/* Bullet list: 20px gap mobile → 40px desktop */}
            <ul className="
              mt-5 xl:mt-10
              space-y-2 xl:space-y-4
              text-[13px] xl:text-[18px]
              text-[#333333]
            ">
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

            {/* Button: 40px gap mobile → 40px desktop */}
            <div className="mt-10 xl:mt-10">
              <SecondaryButton
                text="Check Your Eligibility"
                size="small"
                className="xl:text-[16px] xl:h-14 xl:px-10"
              />
            </div>
          </div>

          {/* RIGHT IMAGE — Mobile (stacked below, flush to edges) */}
          <div className="relative w-full h-60 xl:hidden overflow-hidden">
            <Image
              src="/service/loan-hero.png"
              alt="Loan Illustration"
              fill
              className="object-cover object-top"
            />
          </div>

          {/* RIGHT IMAGE — Desktop (absolute positioned, flush to right & bottom) */}
          <div className="hidden xl:block absolute right-0 bottom-0 w-155 h-135">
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
      <section className="w-full py-7 xl:py-10">
        <div className="w-full max-w-325 mx-auto">
          <div className="max-w-155">

            <h2 className="text-[20px] xl:text-[28px] font-bold leading-7 xl:leading-9 text-[#1F1753]">
              Why Education Loan with Students Choice Global?
            </h2>

            <p className="mt-7 xl:mt-10 text-[14px] xl:text-[18px] leading-5.5 xl:leading-6.75 text-black">
              Are you dreaming of pursuing an international education, but
              financial constraints stand in your way? We would be your
              trusted partner on this educational journey.
            </p>

            <div className="mt-7 xl:mt-10">
              <h3 className="text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                1. Trusted Expertise
              </h3>
              <p className="mt-2 xl:mt-4 text-[14px] xl:text-[18px] leading-5.5 xl:leading-6.75 text-black">
                Students Choice Global has fulfilled the global education dreams
                of over 10,000 students.
              </p>
            </div>

            <div className="mt-7 xl:mt-10">
              <h3 className="text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                2. Strong Financing Partners
              </h3>
              <p className="mt-2 xl:mt-4 text-[14px] xl:text-[18px] leading-5.5 xl:leading-6.75 text-black">
                Our financing partners have sanctioned over 100 Crore INR in education loans.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PARTNERS GRID ================= */}
      <section className="w-full py-7 xl:py-10 flex justify-center">
        <div className="w-full max-w-325">
          <div className="
            grid
            grid-cols-2
            md:grid-cols-3
            xl:grid-cols-3
            gap-7
            xl:gap-10
            place-items-center
          ">
            {partners.map((partner, index) => (
              <LoanCard
                key={index}
                logo={partner.logo}
                alt={partner.alt}
              />
            ))}
          </div>
        </div>
      </section>

           {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full  flex justify-center pb-30 px-4 py-30">
        <div className="w-full max-w-325">

          <h2 className="text-center font-space text-[20px] md:text-[36px] font-semibold text-[#1F1753] leading-7 md:leading-10">
            Hear From Our Students
          </h2>

          {/* VIDEO GRID */}
          <div className="mt-8 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 place-items-center md:place-items-start">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="relative w-full max-w-75 md:max-w-none md:w-[320px] lg:w-93.25 rounded-2xl overflow-hidden"
                style={{ aspectRatio: "300 / 238.06" }}
              >
                <img
                  src={`/students/video${num}.jpg`}
                  alt={`Student ${num}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-15 h-15 md:w-17.5 md:h-17.5 bg-white rounded-full flex items-center justify-center shadow-md">
                    <div className="w-0 h-0 border-l-14 md:border-l-16 border-l-[#1F1753] border-y-[9px] md:border-y-10 border-y-transparent ml-1" />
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
  );
}