"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import BreadCrumd from "../../../components/BreadCrumd";
import HorizondalDashed from "../../../components/HorizondalDashed";

export default function AccommodationPage() {
  return (
    // ─── PAGE WRAPPER ────────────────────────────────────────────────────────────
    // Horizontal padding: 28px mobile → 40px desktop
    // All sections share this so spacing is always consistent
    <>
      <div className="pt-23">
        <HorizondalDashed />
      </div>

      <div className="px-7 xl:px-10">

        {/* ================= HERO SECTION ================= */}
        {/* Vertical padding: 28px mobile → 40px desktop */}
        <section className="w-full flex justify-center py-7 xl:py-10">

          {/* BREADCRUMB — desktop only */}
          <div className="hidden xl:flex flex-col w-full max-w-325">
            <div className="mb-10">
              <BreadCrumd />
            </div>

            {/* HERO CARD — desktop */}
            <div className="w-full max-w-325 bg-[#ECECF2] rounded-[20px] px-10 py-10 flex flex-col xl:flex-row items-center justify-between">

              {/* LEFT CONTENT */}
              <div className="w-full xl:w-1/2 flex flex-col">
                <h1 className="font-space text-[36px] font-semibold leading-[54px] text-[#1F1753] max-w-[504px] pt-2">
                  Comfortable Living Solutions with Indian Food
                </h1>
                {/* Gap: 40px desktop */}
                <p className="mt-8 font-poppins text-[20px] leading-[28px] text-[#1F1753] max-w-[300px]">
                  We help you stay in safe hands
                </p>
                {/* Gap: 40px desktop */}
                <div className="mt-10">
                  <SecondaryButton text="Find Accommodation" size="medium" />
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="w-full xl:w-1/2 flex justify-end mt-10 xl:mt-0">
                <div className="relative w-[699px] h-[400px]">
                  <Image
                    src="/service/hero.png"
                    alt="Accommodation Building"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* HERO CARD — mobile only */}
          <div className="xl:hidden w-full bg-[#ECECF2] rounded-[20px] px-7 pt-7 pb-0 flex flex-col">
            <h1 className="font-space text-[18px] font-semibold leading-[26px] text-[#1F1753]">
              Comfortable Living Solutions with Indian Food
            </h1>
            {/* Gap: 28px mobile */}
            <p className="mt-7 font-poppins text-[14px] leading-[20px] text-[#1F1753]">
              We help you stay in safe hands
            </p>
            {/* Gap: 28px mobile */}
            <div className="mt-7 w-full">
              <SecondaryButton text="Find Accommodation" size="medium" className="w-full" />
            </div>
            {/* Image flush to bottom edge */}
            <div className="relative w-full h-[220px] mt-7 overflow-hidden rounded-b-[20px]">
              <Image
                src="/service/hero.png"
                alt="Accommodation Building"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>

        </section>

        {/* ================= HOW IT WORKS ================= */}
        {/* Vertical padding: 28px mobile → 40px desktop */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-[1250px] overflow-hidden">

            <h2 className="font-space text-[20px] xl:text-[28px] font-semibold text-[#1F1753]">
              How it Works?
            </h2>

            {/* STEP 1 — Gap: 28px mobile → 40px desktop */}
            <div className="mt-7 xl:mt-10">
              <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                1. Browse
              </h3>
              {/* Inner gap: same 28px mobile → 40px desktop */}
              <p className="mt-7 xl:mt-10 font-poppins text-[14px] xl:text-[18px] leading-[22px] xl:leading-[27px] text-black w-full xl:max-w-[620px]">
                Discover hostels, dormitories and apartments in your dream destination
                from our large pool of fantastic options.
              </p>
            </div>

            {/* STEP 2 */}
            <div className="mt-7 xl:mt-10">
              <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                2. Choose
              </h3>
              <p className="mt-7 xl:mt-10 font-poppins text-[14px] xl:text-[18px] leading-[22px] xl:leading-[27px] text-black w-full xl:max-w-[620px]">
                Narrow down your options using convenient filters and pick your ideal
                accommodation in minutes.
              </p>
            </div>

            {/* STEP 3 */}
            <div className="mt-7 xl:mt-10">
              <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                3. Book
              </h3>
              <p className="mt-7 xl:mt-10 font-poppins text-[14px] xl:text-[18px] leading-[22px] xl:leading-[27px] text-black w-full xl:max-w-[620px]">
                Select your ideal location and complete the paperwork. Make the payment
                and confirm – it happens all online.
              </p>
            </div>

          </div>
        </section>

        {/* ================= TESTIMONIAL SECTION ================= */}
        {/* Vertical padding: 28px mobile → 40px desktop */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-[1300px]">

            <h2 className="text-center font-space text-[20px] xl:text-[36px] font-semibold text-[#1F1753] leading-[28px] xl:leading-[40px]">
              Hear From Our Students
            </h2>

            {/* VIDEO GRID — gap: 28px mobile → 40px desktop */}
            <div className="mt-7 xl:mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-10 place-items-center xl:place-items-start">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className="relative w-full max-w-[300px] md:max-w-none md:w-[320px] xl:w-[373px] rounded-[16px] overflow-hidden"
                  style={{ aspectRatio: "300 / 238.06" }}
                >
                  <img
                    src={`/students/video${num}.jpg`}
                    alt={`Student ${num}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[60px] h-[60px] xl:w-[70px] xl:h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                      <div className="w-0 h-0 border-l-[14px] xl:border-l-[16px] border-l-[#1F1753] border-y-[9px] xl:border-y-[10px] border-y-transparent ml-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    </>
  );
}