"use client";

import Image from "next/image";
import SecondaryButton from "./SecondaryButton";

export default function CourseInfoCard({
  title,
  items = [],
  buttonText,
}) {
  return (
    <div className="w-full flex justify-center px-4">
      <div
        className="
          w-full
          max-w-[319px]                 
          lg:max-w-[1198px]             
          bg-[#ECECF2]
          rounded-[12px]
          px-[20px] py-[32px]           
          lg:px-[60px] lg:py-[50px]     
        "
      >
        {/* ================= TITLE ================= */}
        {title && (
          <>
            <h2 className="font-space text-[20px] lg:text-[24px] font-bold text-[#1F1753] leading-normal">
              {title}
            </h2>

            <div className="border-b border-[#D9D9D9] mt-[24px] mb-[32px]" />
          </>
        )}

        {/* ================= INFO GRID ================= */}
        <div
          className="
            grid
            grid-cols-1                 
            lg:grid-cols-2              
            gap-y-[24px]
            lg:gap-y-[40px]
            lg:gap-x-[140px]
          "
        >
          {items?.map((item, index) => (
            <div key={index} className="flex items-start gap-[16px]">

              {/* Icon */}
              <div className="relative w-[40px] h-[40px] lg:w-[36px] lg:h-[36px]">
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
                <p className="mt-[6px] font-space text-[20px] font-bold text-black leading-normal">
                  {item.value}
                  {item.note && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </p>

                {/* Optional Note (Subject to change) */}
                {item.note && (
                  <p className="mt-[4px] text-[14px] text-black font-normal">
                    * ({item.note})
                  </p>
                )}

              </div>
            </div>
          ))}
        </div>

        {/* ================= BUTTON ================= */}
        {buttonText && (
          <div className="mt-[32px] flex justify-center lg:justify-start">
            <SecondaryButton
              text={buttonText}
              size="medium"
            />
          </div>
        )}
      </div>
    </div>
  );
}
