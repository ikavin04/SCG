"use client";

import Image from "next/image";

export default function LoanCard({
  logo,
  alt = "Loan Partner",
  className = "",
}) {
  return (
    <div
      className={`
        w-full
        h-[41px]
        sm:h-[60px]
        md:h-[80px]
        bg-[#F2F2F2]
        rounded-[6px]
        sm:rounded-[8px]
        flex
        items-center
        justify-center
        border
        border-[#E5E5E5]
        transition
        duration-300
        hover:shadow-md
        overflow-hidden
        ${className}
      `}
    >
      {logo && (
        <Image
          src={logo}
          alt={alt}
          width={93}
          height={26}
          className="
            object-contain
            w-[93px] h-[26px]
            sm:w-[110px] sm:h-[32px]
            md:w-[120px] md:h-[40px]
            max-w-full
          "
        />
      )}
    </div>
  );
}