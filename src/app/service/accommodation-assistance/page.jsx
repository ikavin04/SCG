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
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();

  return (
    <>
      <div className="pt-23">
        {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
        <HorizondalDashed />
      </div>

      <div className="px-7 xl:px-10 max-w-325 md:px-10 mx-auto">

        {/* ================= HERO SECTION ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-325">

            {/* Page name — mobile only */}
            <p className="text-[16px] font-medium -mt-5 mb-3 block xl:hidden">Accommodation</p>

            {/* Breadcrumb — desktop only */}
            <div className="hidden xl:flex mb-10">
              <BreadCrumd />
            </div>

            {/* HERO CARD — single responsive block */}
            <div className="w-full bg-[#ECECF2] rounded-[20px] px-7 pt-7 pb-0 xl:px-10 xl:py-10 flex flex-col xl:flex-row items-start xl:items-center justify-between overflow-hidden">

              {/* LEFT CONTENT */}
              <div className="w-full xl:w-1/2 flex flex-col">
                <h1 className="font-space text-[18px] xl:text-[36px] font-semibold leading-6.5 xl:leading-13.5 text-[#1F1753] xl:max-w-126 xl:pt-2">
                  Comfortable Living Solutions with Indian Food
                </h1>

                <p className="mt-7 xl:mt-8 font-poppins text-[14px] xl:text-[20px] leading-5 xl:leading-7 text-[#1F1753] xl:max-w-75">
                  We help you stay in safe hands
                </p>

                <div className="mt-7 xl:mt-10">
                  <SecondaryButton
                    text="Find Accommodation"
                    size="small"
                    className="w-37.5 h-10 text-[12px] md:w-55 xl:text-[16px] xl:w-67.5 xl:h-15 xl:px-5 xl:py-4.5"
                  />
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative w-full xl:w-174.75 h-55 xl:h-100 mt-7 xl:mt-0 overflow-hidden rounded-b-[20px] xl:rounded-none xl:flex xl:justify-end">
                <Image
                  src="/service/hero.png"
                  alt="Accommodation Building"
                  fill
                  className="object-cover object-top xl:object-contain"
                  priority
                />
              </div>

            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-312.5 overflow-hidden">

            <h2 className="font-space text-[20px] xl:text-[28px] font-semibold text-[#1F1753]">
              How it Works?
            </h2>

            <div className="mt-7 xl:mt-10">
              <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                1. Browse
              </h3>
              <p className="mt-7 xl:mt-10 font-poppins text-[14px] xl:text-[18px] leading-5.5 xl:leading-6.75 text-black w-full xl:max-w-155">
                Discover hostels, dormitories and apartments in your dream destination
                from our large pool of fantastic options.
              </p>
            </div>

            <div className="mt-7 xl:mt-10">
              <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                2. Choose
              </h3>
              <p className="mt-7 xl:mt-10 font-poppins text-[14px] xl:text-[18px] leading-5.5 xl:leading-6.75 text-black w-full xl:max-w-155">
                Narrow down your options using convenient filters and pick your ideal
                accommodation in minutes.
              </p>
            </div>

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
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-325">

            <h2 className="text-center font-space text-[20px] xl:text-[36px] font-semibold text-[#1F1753] leading-7 xl:leading-10">
              Hear From Our Students
            </h2>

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
      <YellowCTA />
    </>
  );
}