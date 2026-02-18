"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import PartnerCard from "../../../components/PartnerCard";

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
          <div className="pl-[40px] pr-4 py-12 w-full lg:w-[600px] flex-shrink-0 font-space">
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
<section className="w-full bg-white py-6">
  <div className="w-full max-w-[1300px] mx-auto px-6">

    {/* LEFT CONTENT BLOCK */}
    <div className="max-w-[620px]">

      {/* Heading */}
      <h2
        className="
          font-space
          text-[24px]
          font-bold
          leading-[31px]
          text-[#1F1753]
        "
      >
        Why Education Loan with Students Choice Global?
      </h2>

      {/* Intro Paragraph */}
      <p
        className="
          mt-6
          font-poppins
          text-[18px]
          font-normal
          leading-[27px]
          text-black
        "
      >
        Are you dreaming of pursuing an international education, but
        financial constraints stand in your way? We would be your
        trusted partner on this educational journey. Here’s why you
        should consider an education loan with us
      </p>

      {/* Point 1 */}
      <div className="mt-10">
        <h3
          className="
            font-space
            text-[18px]
            font-semibold
            text-[#1F1753]
          "
        >
          1. Trusted Expertise
        </h3>

        <p
          className="
            mt-4
            font-poppins
            text-[18px]
            leading-[27px]
            text-black
          "
        >
          Students Choice Global, an established study abroad consultancy
          in India, has fulfilled the global education dreams of over
          10,000 students.
        </p>
      </div>

      {/* Point 2 */}
      <div className="mt-10">
        <h3
          className="
            font-space
            text-[18px]
            font-semibold
            text-[#1F1753]
          "
        >
          2. Strong Financing Partners
        </h3>

        <p
          className="
            mt-4
            font-poppins
            text-[18px]
            leading-[27px]
            text-black
          "
        >
          Our financing partners have sanctioned over 100 Crore INR in
          education loans, ensuring financial support for your aspirations.
        </p>
      </div>

    </div>
  </div>
</section>

      {/* ================= PARTNERS GRID ================= */}
      <section className="w-full bg-white py-14 flex justify-center">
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

      {/* ================= TESTIMONIAL VIDEO SECTION ================= */}
<section className="w-full bg-white pb-[120px]">
  <div className="w-full max-w-[1300px] mx-auto px-6">

    {/* Heading */}
    <h2
      className="
        text-center
        font-space
        text-[36px]
        font-bold
        text-[#1F1753]
        leading-[44px]
      "
    >
      Hear From Our Students
    </h2>

    {/* Video Grid */}
    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

      {/* Card 1 */}
      <div className="relative rounded-[16px] overflow-hidden">
        <img
          src="/students/video1.jpg"
          alt="Student Video 1"
          className="w-full h-[420px] object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[80px] h-[80px] bg-white rounded-full flex items-center justify-center shadow-lg">
            <div className="w-0 h-0 border-l-[18px] border-l-[#1F1753] border-y-[12px] border-y-transparent ml-2"></div>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="relative rounded-[16px] overflow-hidden">
        <img
          src="/students/video2.jpg"
          alt="Student Video 2"
          className="w-full h-[420px] object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[80px] h-[80px] bg-white rounded-full flex items-center justify-center shadow-lg">
            <div className="w-0 h-0 border-l-[18px] border-l-[#1F1753] border-y-[12px] border-y-transparent ml-2"></div>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="relative rounded-[16px] overflow-hidden">
        <img
          src="/students/video3.jpg"
          alt="Student Video 3"
          className="w-full h-[420px] object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[80px] h-[80px] bg-white rounded-full flex items-center justify-center shadow-lg">
            <div className="w-0 h-0 border-l-[18px] border-l-[#1F1753] border-y-[12px] border-y-transparent ml-2"></div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

    </>
  );
}
