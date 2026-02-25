"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import BreadCrumd from "../../../components/BreadCrumd";
import HorizondalDashed from "../../../components/HorizondalDashed";
import YellowCTA from "@/components/YellowCTA";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";

export default function AccommodationPage() {
    const isToggle = useSelector((state)=>state.model)
    const dispatch = useDispatch()
  return (
   
    
    <>
      <div className="pt-23">
        {isToggle.value && <InputCard onClose={()=> dispatch(toggleModel())}/> }
        <HorizondalDashed />
      </div>

      <div className="px-7 xl:px-10 max-w-325 md:px-[40px] mx-auto">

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
                <h1 className="font-space text-[36px] font-semibold leading-13.5 text-[#1F1753] max-w-126 pt-2">
                  Comfortable Living Solutions with Indian Food
                </h1>
                {/* Gap: 40px desktop */}
                <p className="mt-8 font-poppins text-[20px] leading-7 text-[#1F1753] max-w-75">
                  We help you stay in safe hands
                </p>
                {/* Gap: 40px desktop */}
                <div className="mt-10">
                  <SecondaryButton text="Find Accommodation"
                  className="w-[270px] h-[60px]" />
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="w-full xl:w-1/2 flex justify-end mt-10 xl:mt-0">
                <div className="relative w-174.75 h-100">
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
            <h1 className="font-space text-[18px] font-semibold leading-6.5 text-[#1F1753]">
              Comfortable Living Solutions with Indian Food
            </h1>
            {/* Gap: 28px mobile */}
            <p className="mt-7 font-poppins text-[14px] leading-5 text-[#1F1753]">
              We help you stay in safe hands
            </p>
            {/* Gap: 28px mobile */}
            <div className="mt-7 w-full">
              <SecondaryButton text="Find Accommodation" size="medium" className="w-full" />
            </div>
            {/* Image flush to bottom edge */}
            <div className="relative w-full h-55 mt-7 overflow-hidden rounded-b-[20px]">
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
          <div className="w-full max-w-312.5 overflow-hidden">

            <h2 className="font-space text-[20px] xl:text-[28px] font-semibold text-[#1F1753]">
              How it Works?
            </h2>

            {/* STEP 1 — Gap: 28px mobile → 40px desktop */}
            <div className="mt-7 xl:mt-10">
              <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                1. Browse
              </h3>
              {/* Inner gap: same 28px mobile → 40px desktop */}
              <p className="mt-7 xl:mt-10 font-poppins text-[14px] xl:text-[18px] leading-5.5 xl:leading-6.75 text-black w-full xl:max-w-155">
                Discover hostels, dormitories and apartments in your dream destination
                from our large pool of fantastic options.
              </p>
            </div>

            {/* STEP 2 */}
            <div className="mt-7 xl:mt-10">
              <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                2. Choose
              </h3>
              <p className="mt-7 xl:mt-10 font-poppins text-[14px] xl:text-[18px] leading-5.5 xl:leading-6.75 text-black w-full xl:max-w-155">
                Narrow down your options using convenient filters and pick your ideal
                accommodation in minutes.
              </p>
            </div>

            {/* STEP 3 */}
            <div className="mt-7 xl:mt-10">
              <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                3. Book
              </h3>
              <p className="mt-7 xl:mt-10 font-poppins text-[14px] xl:text-[18px] leading-5.5 xl:leading-6.75 text-black w-full xl:max-w-155">
                Select your ideal location and complete the paperwork. Make the payment
                and confirm – it happens all online.
              </p>
            </div>

          </div>
        </section>

        {/* ================= TESTIMONIAL SECTION ================= */}
        {/* Vertical padding: 28px mobile → 40px desktop */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-325">

            <h2 className="text-center font-space text-[20px] xl:text-[36px] font-semibold text-[#1F1753] leading-7 xl:leading-10">
              Hear From Our Students
            </h2>

            {/* VIDEO GRID — gap: 28px mobile → 40px desktop */}
            <div className="mt-7 xl:mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-10 place-items-center xl:place-items-start">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className="relative w-full max-w-75 md:max-w-none md:w-[320px] xl:w-93.25 rounded-2xl overflow-hidden"
                  style={{ aspectRatio: "300 / 238.06" }}
                >
                  <img
                    src={`/students/video${num}.jpg`}
                    alt={`Student ${num}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-15 h-15 xl:w-17.5 xl:h-17.5 bg-white rounded-full flex items-center justify-center shadow-md">
                      <div className="w-0 h-0 border-l-14 xl:border-l-16 border-l-[#1F1753] border-y-[9px] xl:border-y-10 border-y-transparent ml-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      </div>
      <HorizondalDashed />
      <YellowCTA/>
    </>
  );
}