"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import BreadCrumd from "../../../components/BreadCrumd";

export default function AccommodationPage() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="w-full bg-white flex justify-center py-16 px-4 pt-[150px]">

        {/* BREADCRUMB — hidden on mobile, visible on desktop */}
        <div className="hidden lg:flex flex-col w-full max-w-325">
          <div className="mb-[60px]">
            <BreadCrumd />
          </div>

          {/* HERO CARD — desktop */}
          <div className="w-full max-w-325 bg-[#ECECF2] rounded-[20px] px-8 md:px-16 py-16 flex flex-col lg:flex-row items-center justify-between">

            {/* LEFT CONTENT */}
            <div className="w-full lg:w-1/2 flex flex-col">
              <h1 className="font-space text-[36px] font-semibold leading-11.5 text-[#1F1753] max-w-[504px]">
                Comfortable Living Solutions with Indian Food
              </h1>
              <p className="mt-6 font-poppins text-[16px] leading-[26px] text-[#1F1753] max-w-[300px]">
                We help you stay in safe hands
              </p>
              <div className="mt-8">
                <SecondaryButton text="Find Accommodation" size="medium" />
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="w-full lg:w-1/2 flex justify-end mt-12 lg:mt-0">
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
        <div className="lg:hidden w-full max-w-[319px] bg-[#ECECF2] rounded-[20px] px-[16px] pt-[20px] pb-[20px] flex flex-col">
          <h1 className="font-space text-[18px] font-semibold leading-[26px] text-[#1F1753]">
            Comfortable Living Solutions with Indian Food
          </h1>
          <p className="mt-[12px] font-poppins text-[14px] leading-[20px] text-[#1F1753]">
            We help you stay in safe hands
          </p>
          <div className="mt-[16px] w-full">
            <SecondaryButton text="Find Accommodation" size="medium" className="w-full" />
          </div>
          {/* Image below button on mobile */}
          <div className="relative w-full h-[200px] mt-[20px]">
            <Image
              src="/service/hero.png"
              alt="Accommodation Building"
              fill
              className="object-contain object-center"
            />
          </div>
        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="w-full bg-white flex justify-center py-[40px] px-[28px] lg:px-4">
        <div className="w-full max-w-[1250px] overflow-hidden">

          <h2 className="font-space text-[24px] md:text-[24px] font-semibold text-[#1F1753]">
            How it Works?
          </h2>

          {/* STEP 1 */}
          <div className="mt-10">
            <h3 className="font-space text-[18px] lg:text-[20px] font-semibold text-[#1F1753]">
              1. Browse
            </h3>
            <p className="mt-[8px] lg:mt-3 font-poppins text-[16px] lg:text-[18px] leading-[22px] lg:leading-[24px] text-black w-full lg:max-w-[620px]">
              Discover hostels, dormitories and apartments in your dream destination
              from our large pool of fantastic options.
            </p>
          </div>

          {/* STEP 2 */}
          <div className="mt-[20px] lg:mt-10">
            <h3 className="font-space text-[18px] lg:text-[20px] font-semibold text-[#1F1753]">
              2. Choose
            </h3>
            <p className="mt-[8px] lg:mt-3 font-poppins text-[16px] lg:text-[18px] leading-[22px] lg:leading-[24px] text-black w-full lg:max-w-[620px]">
              Narrow down your options using convenient filters and pick your ideal
              accommodation in minutes.
            </p>
          </div>

          {/* STEP 3 */}
          <div className="mt-[20px] lg:mt-10">
            <h3 className="font-space text-[18px] lg:text-[20px] font-semibold text-[#1F1753]">
              3. Book
            </h3>
            <p className="mt-[8px] lg:mt-3 font-poppins text-[16px] lg:text-[18px] leading-[22px] lg:leading-[24px] text-black w-full lg:max-w-[620px]">
              Select your ideal location and complete the paperwork. Make the payment
              and confirm – it happens all online.
            </p>
          </div>

        </div>
      </section>

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full bg-white flex justify-center pb-[120px] px-4 py-[120px]">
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
    </>
  );
}