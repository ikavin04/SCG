"use client";

import Image from "next/image";
import SecondaryButton from "./SecondaryButton";

export default function CourseInfoCard({
  title,
  items = [],
  buttonText,
  mobileButtonText = "Let's Discuss",
}) {
  return (
    <div className="w-full flex justify-center px-4">
      <div
        className="
          w-full
          max-w-79.75                 
          lg:max-w-299.5             
          bg-[#ECECF2]
          rounded-xl
          px-5 py-8           
          lg:px-15 lg:py-12.5     
        "
      >
        {/* ================= TITLE ================= */}
        {title && (
          <>
            <h2 className="font-space text-[20px] lg:text-[24px] font-bold text-[#1F1753] leading-normal">
              {title}
            </h2>

            <div className="border-b border-[#D9D9D9] mt-6 mb-8" />
          </>
        )}

        {/* ================= INFO GRID ================= */}
        <div
          className="
            grid
            grid-cols-1                 
            lg:grid-cols-2              
            gap-y-6
            lg:gap-y-10
            lg:gap-x-35
          "
        >
          {items?.map((item, index) => (
            <div key={index} className="flex items-start gap-4">

              {/* Icon */}
              <div className="relative w-10 h-10 lg:w-9 lg:h-9">
                <Image
                  src={item.icon}
                  alt={item.label}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Text */}
              <div>

                {/* Label */}
                <p className="font-poppins text-[16px] font-normal text-black leading-normal">
                  {item.label}
                </p>

                {/* Value */}
                <p className="mt-1.5 font-space text-[20px] font-bold text-black leading-normal">
                  {item.value}
                  {item.note && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </p>

                {/* Optional Note (Subject to change) */}
                {item.note && (
                  <p className="mt-1 text-[14px] text-black font-normal">
                    * ({item.note})
                  </p>
                )}

              </div>
            </div>
          ))}
        </div>

        {/* ================= BUTTON ================= */}
        {buttonText && (
          <div className="mt-8 flex justify-center lg:justify-start">
            {/* Mobile: show "Let's Discuss" */}
            <span className="block md:hidden">
              <SecondaryButton
                text={mobileButtonText}
                size="medium"
              />
            </span>
            {/* Desktop: show original buttonText */}
            <span className="hidden md:block">
              <SecondaryButton
                text={buttonText}
                className="md:w-[270px] h-[60px]"
              />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}