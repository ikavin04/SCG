"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import LoanCard from "../../../components/LoanCard";
import HorizondalDashed from "../../../components/HorizondalDashed";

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
          w-full max-w-[1300px]
          min-h-[260px] xl:min-h-[502px]
          bg-[#ECECF2]
          border border-[#D9D9D9]
          rounded-[10px]
          relative overflow-hidden
          flex flex-col xl:flex-row
        ">

          {/* LEFT CONTENT */}
          <div className="p-7 xl:pl-[60px] xl:pr-4 xl:py-[60px] w-full xl:w-[650px] relative z-10">

            {/* Heading: 18px mobile → 42px desktop */}
            <h1 className="
              text-[18px] xl:text-[42px]
              font-semibold
              text-[#1F1753]
              leading-[26px] xl:leading-[54px]
            ">
              Never Run Out of Funds While You Study Overseas
            </h1>

            {/* Paragraph: 28px gap mobile → 40px desktop */}
            <p className="
              mt-7 xl:mt-10
              text-[14px] xl:text-[20px]
              text-[#1F1753]
              leading-[20px] xl:leading-[30px]
              font-semibold
              max-w-[480px]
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
                className="xl:text-[16px] xl:h-[56px] xl:px-[40px]"
              />
            </div>
          </div>

          {/* RIGHT IMAGE — Mobile (stacked below, flush to edges) */}
          <div className="relative w-full h-[240px] xl:hidden overflow-hidden">
            <Image
              src="/service/loan-hero.png"
              alt="Loan Illustration"
              fill
              className="object-cover object-top"
            />
          </div>

          {/* RIGHT IMAGE — Desktop (absolute positioned, flush to right & bottom) */}
          <div className="hidden xl:block absolute right-0 bottom-0 w-[620px] h-[540px]">
            <Image
              src="/service/loan-hero.png"
              alt="Loan Illustration"
              fill
              className="object-contain object-right-bottom"
              priority
            />
          </div>
        </div>
      </section>

      {/* ================= WHY SECTION ================= */}
      <section className="w-full py-7 xl:py-10">
        <div className="w-full max-w-[1300px] mx-auto">
          <div className="max-w-[620px]">

            <h2 className="text-[20px] xl:text-[28px] font-bold leading-[28px] xl:leading-[36px] text-[#1F1753]">
              Why Education Loan with Students Choice Global?
            </h2>

            <p className="mt-7 xl:mt-10 text-[14px] xl:text-[18px] leading-[22px] xl:leading-[27px] text-black">
              Are you dreaming of pursuing an international education, but
              financial constraints stand in your way? We would be your
              trusted partner on this educational journey.
            </p>

            <div className="mt-7 xl:mt-10">
              <h3 className="text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                1. Trusted Expertise
              </h3>
              <p className="mt-2 xl:mt-4 text-[14px] xl:text-[18px] leading-[22px] xl:leading-[27px] text-black">
                Students Choice Global has fulfilled the global education dreams
                of over 10,000 students.
              </p>
            </div>

            <div className="mt-7 xl:mt-10">
              <h3 className="text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                2. Strong Financing Partners
              </h3>
              <p className="mt-2 xl:mt-4 text-[14px] xl:text-[18px] leading-[22px] xl:leading-[27px] text-black">
                Our financing partners have sanctioned over 100 Crore INR in education loans.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PARTNERS GRID ================= */}
      <section className="w-full py-7 xl:py-10 flex justify-center">
        <div className="w-full max-w-[1300px]">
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
      <section className="w-full  flex justify-center pb-[120px] px-4 py-[120px]">
        <div className="w-full max-w-[1300px]">

          <h2 className="text-center font-space text-[20px] md:text-[36px] font-semibold text-[#1F1753] leading-[28px] md:leading-[40px]">
            Hear From Our Students
          </h2>

          {/* VIDEO GRID */}
          <div className="mt-[32px] md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[32px] place-items-center md:place-items-start">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="relative w-full max-w-[300px] md:max-w-none md:w-[320px] lg:w-[373px] rounded-[16px] overflow-hidden"
                style={{ aspectRatio: "300 / 238.06" }}
              >
                <img
                  src={`/students/video${num}.jpg`}
                  alt={`Student ${num}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[60px] h-[60px] md:w-[70px] md:h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                    <div className="w-0 h-0 border-l-[14px] md:border-l-[16px] border-l-[#1F1753] border-y-[9px] md:border-y-[10px] border-y-transparent ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}