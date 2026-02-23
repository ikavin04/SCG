"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import PartnerCard from "../../../components/PartnerCard";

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
      <section className="w-full bg-white flex justify-center py-10 lg:py-16 px-4">
        <div className="w-full max-w-[1300px] min-h-[502px] bg-[#ECECF2] border border-[#D9D9D9] rounded-[10px] relative overflow-hidden flex flex-col lg:flex-row">

          {/* LEFT CONTENT */}
          <div className="px-6 lg:pl-[36px] lg:pr-4 py-10 lg:py-12 w-full lg:w-[600px] relative z-10">

            {/* Heading */}
            <h1 className="text-[18px] lg:text-[36px] font-semibold text-[#1F1753] leading-[26px] lg:leading-[48px]">
              Never Run Out of Funds While You Study Overseas
            </h1>

            {/* Paragraph */}
            <p className="mt-4 lg:mt-6 text-[16px] lg:text-[20px] text-[#1F1753] leading-[22px] lg:leading-[26px] font-semibold max-w-[480px]">
              Our loans are designed with no credit check or credit score
              requirement, offering students a stress-free financing solution
              for education.
            </p>

            {/* Bullet Points */}
            <ul className="mt-4 lg:mt-6 space-y-2 lg:space-y-3 text-[14px] lg:text-[16px] text-[#333333]">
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

            {/* Button */}
            <div className="mt-6 lg:mt-10">
              <SecondaryButton
                text="Check Your Eligibility"
                size="small"   // Mobile size
                className="lg:text-[16px] lg:h-[50px] lg:px-[32px]"
              />
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full h-[260px] lg:hidden">
            <Image
            
              src="/service/loan-hero.png"
              alt="Loan Illustration"
              fill
              className="object-contain"
            />
          </div>

          <div className="hidden lg:block absolute right-0 bottom-0 w-[500px] h-[460px]">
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
      <section className="w-full bg-white py-10 lg:py-6">
        <div className="w-full max-w-[1300px] mx-auto px-6">
          <div className="max-w-[620px]">

            <h2 className="text-[20px] lg:text-[24px] font-bold leading-[28px] lg:leading-[31px] text-[#1F1753]">
              Why Education Loan with Students Choice Global?
            </h2>

            <p className="mt-4 lg:mt-6 text-[16px] lg:text-[18px] leading-[22px] lg:leading-[27px] text-black">
              Are you dreaming of pursuing an international education, but
              financial constraints stand in your way? We would be your
              trusted partner on this educational journey.
            </p>

            <div className="mt-6 lg:mt-10">
              <h3 className="text-[16px] lg:text-[18px] font-semibold text-[#1F1753]">
                1. Trusted Expertise
              </h3>
              <p className="mt-2 lg:mt-4 text-[16px] lg:text-[18px] leading-[22px] lg:leading-[27px] text-black">
                Students Choice Global has fulfilled the global education dreams
                of over 10,000 students.
              </p>
            </div>

            <div className="mt-6 lg:mt-10">
              <h3 className="text-[16px] lg:text-[18px] font-semibold text-[#1F1753]">
                2. Strong Financing Partners
              </h3>
              <p className="mt-2 lg:mt-4 text-[16px] lg:text-[18px] leading-[22px] lg:leading-[27px] text-black">
                Our financing partners have sanctioned over 100 Crore INR in education loans.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PARTNERS GRID ================= */}
      <section className="w-full bg-white py-10 lg:py-14 flex justify-center">
        <div className="w-full max-w-[1300px] px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 lg:gap-12">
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
      <section className="w-full bg-white pb-[80px] lg:pb-[120px]">
        <div className="w-full max-w-[1300px] mx-auto px-6">

          <h2 className="text-center text-[20px] lg:text-[36px] font-bold text-[#1F1753] leading-[28px] lg:leading-[44px]">
            Hear From Our Students
          </h2>

          <div className="mt-8 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-[40px]">
            {[1, 2, 3].map((num) => (
              <div key={num} className="relative w-full h-[220px] lg:w-[373px] lg:h-[296px] rounded-[16px] overflow-hidden mx-auto">
                <img
                  src={`/students/video${num}.jpg`}
                  alt={`Student Video ${num}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[60px] h-[60px] lg:w-[80px] lg:h-[80px] bg-white rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-0 h-0 border-l-[14px] lg:border-l-[18px] border-l-[#1F1753] border-y-[10px] lg:border-y-[12px] border-y-transparent ml-2"></div>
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
