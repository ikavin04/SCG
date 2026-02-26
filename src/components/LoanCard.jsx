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
        h-10.25
        sm:h-15
        md:h-20
        bg-[#F2F2F2]
        rounded-[2.67px]
        md:rounded-[10px]
        flex
        items-center
        justify-center
        border
        border-[#E5E5E5]
        transition
        duration-300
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
            w-10 h-10
            sm:w-27.5 sm:h-8
            md:w-30 md:h-10
            max-w-full
          "
        />
      )}
    </div>
  );
}