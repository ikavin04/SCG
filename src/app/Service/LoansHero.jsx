"use client";

import Image from "next/image";
import SecondaryButton from "../../components/SecondaryButton";
import PartnerCard from "../../components/PartnerCard";

export default function LoansHero() {
  const partners = [
  { logo: "/banks/icici.png", alt: "ICICI Bank", height: "35px" },
  { logo: "/banks/axis.png", alt: "Axis Bank", height: "32px" },
  { logo: "/banks/credila.png", alt: "Credila", height: "40px" },
  { logo: "/banks/union.png", alt: "Union Bank", height: "38px" },
  { logo: "/banks/idfc.png", alt: "IDFC First Bank", height: "36px" },
  { logo: "/banks/yesbank.png", alt: "Yes Bank", height: "34px" },
  { logo: "/banks/avanse.png", alt: "Avanse", height: "38px" },
  { logo: "/banks/auxilo.png", alt: "Auxilo", height: "30px" },
  { logo: "/banks/prodigy.png", alt: "Prodigy Finance", height: "42px" },
];



  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="w-full bg-white flex justify-center py-16 px-4">
        <div
          className="
            w-full max-w-[1300px]
            min-h-[502px]
            bg-[#ECECF2]
            border border-[#D9D9D9]
            rounded-[10px]
            flex items-center
            overflow-hidden
            relative
          "
        >
          {/* LEFT CONTENT */}
          <div className="pl-[80px] pr-4 py-12 w-full lg:w-[600px] flex-shrink-0 font-space">
            <h1 className="text-[36px] font-semibold text-[#1F1753] leading-[48px] max-w-[500px]">
              Never Run Out of Funds While You Study Overseas
            </h1>

            <p className="mt-6 text-[16px] text-[#1F1753] leading-[26px] max-w-[480px]">
              Our loans are designed with no credit check or credit score
              requirement, offering students a stress-free financing solution
              for education.
            </p>

            <ul className="mt-6 space-y-3 text-[15px] text-[#333333]">
              <li className="flex items-center gap-2">
                <span className="text-[#1F1753] font-bold">•</span>
                Affordable Rates
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#1F1753] font-bold">•</span>
                Quick Disbursal
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#1F1753] font-bold">•</span>
                Your Own Loan Advisor
              </li>
            </ul>

            <div className="mt-10">
              <SecondaryButton
                text="Check Your Eligibility"
                size="medium"
              />
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hidden lg:block absolute right-0 bottom-0 w-[500px] h-[460px]">
            <Image
              src="/loan-hero.png"
              alt="Loan Illustration"
              fill
              className="object-contain object-right-bottom"
              priority
            />
          </div>
        </div>
      </section>

      {/* ================= WHY SECTION ================= */}
      <section className="w-full bg-white py-14">
        <div className="pl-[35px] pr-6 font-space max-w-[900px]">
          <h2 className="text-[30px] font-semibold text-[#1F1753] leading-[42px]">
            Why Education Loan with Students Choice Global?
          </h2>

          <p className="mt-8 text-[18px] text-[#1F1753] leading-[32px]">
            Are you dreaming of pursuing an international education, but
            financial constraints stand in your way? We would be your
            trusted partner on this educational journey. Here’s why you
            should consider an education loan with us
          </p>

          <div className="mt-14">
            <h3 className="text-[20px] font-semibold text-[#1F1753]">
              1. Trusted Expertise
            </h3>

            <p className="mt-6 text-[18px] text-[#1F1753] leading-[32px]">
              Students Choice Global, an established study abroad consultancy
              in India, has fulfilled the global education dreams of over
              10,000 students.
            </p>
          </div>

          <div className="mt-14">
            <h3 className="text-[20px] font-semibold text-[#1F1753]">
              2. Strong Financing Partners
            </h3>

            <p className="mt-6 text-[18px] text-[#1F1753] leading-[32px]">
              Our financing partners have sanctioned over 100 Crore INR in
              education loans, ensuring financial support for your aspirations.
            </p>
          </div>
        </div>
      </section>

      {/* ================= PARTNERS GRID ================= */}
      <section className="w-full bg-white py-24 flex justify-center">
        <div className="w-full max-w-[1300px] px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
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
    </>
  );
}
