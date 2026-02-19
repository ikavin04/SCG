"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";


export default function AccommodationPage() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
<section className="w-full bg-white flex justify-center py-16 px-4">
  <div className="w-full max-w-[1300px] bg-[#ECECF2] rounded-[20px] px-8 md:px-16 py-16 flex flex-col lg:flex-row items-center justify-between">

    {/* LEFT CONTENT */}
    <div className="w-full lg:w-1/2 flex flex-col">

      {/* H1 */}
      <h1 className="
        font-space
        text-[36px]
        font-semibold
        leading-[46px]
        text-[#1F1753]
        max-w-[504px]
      ">
        Comfortable Living Solutions with Indian Food
      </h1>

      {/* Subtitle */}
      <p className="
        mt-6
        font-poppins
        text-[16px]
        leading-[26px]
        text-[#1F1753]
        max-w-[300px]
      ">
        We help you stay in safe hands
      </p>

      {/* Button */}
      <div className="mt-8">
        <SecondaryButton
          text="Find Accommodation"
          size="medium"
        />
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
</section>

     
      {/* ================= HOW IT WORKS ================= */}
      <section className="w-full bg-white flex justify-center py-[40px] px-4">
        <div className="w-full max-w-[1250px]">

          <h2 className="font-space text-[24px] md:text-[24px] font-semibold text-[#1F1753]">
            How it Works?
          </h2>

          {/* STEP 1 */}
          <div className="mt-10">
            <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
              1. Browse
            </h3>
            <p className="mt-3 font-poppins text-[18px] leading-[24px] text-black max-w-[620px]">
              Discover hostels, dormitories and apartments in your dream destination
              from our large pool of fantastic options.
            </p>
          </div>

          {/* STEP 2 */}
          <div className="mt-10">
            <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
              2. Choose
            </h3>
            <p className="mt-3 font-poppins text-[18px] leading-[24px] text-black max-w-[620px]">
              Narrow down your options using convenient filters and pick your ideal
              accommodation in minutes.
            </p>
          </div>

          {/* STEP 3 */}
          <div className="mt-10">
            <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
              3. Book
            </h3>
            <p className="mt-3 font-poppins text-[18px] leading-[24px] text-black max-w-[620px]">
              Select your ideal location and complete the paperwork. Make the payment
              and confirm – it happens all online.
            </p>
          </div>

        </div>
      </section>

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full bg-white flex justify-center pb-[120px] px-4 py-[120px]">
        <div className="w-full max-w-[1300px]">

          <h2 className="text-center font-space text-[28px] md:text-[36px] font-semibold text-[#1F1753] leading-[40px]">
            Hear From Our Students
          </h2>

          {/* VIDEO GRID */}
          <div className="mt-14 flex flex-wrap justify-center gap-[32px]">

            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="relative w-full sm:w-[320px] md:w-[373px] h-[240px] md:h-[296px] rounded-[16px] overflow-hidden"
              >
                <img
                  src={`/students/video${num}.jpg`}
                  alt={`Student ${num}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[70px] h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                    <div className="w-0 h-0 border-l-[16px] border-l-[#1F1753] border-y-[10px] border-y-transparent ml-1"></div>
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
