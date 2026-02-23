"use client";
import Image from "next/image";

const PartnerCard = ({ logo, alt = "Partner Logo" }) => {
  return (
    <div
      className="
        relative
        w-[93px] lg:w-[350px]
        h-[27px] lg:h-[100px]
        bg-[#FAFAFA]
        border border-gray-300
        rounded
        flex items-center justify-center
        mx-auto
        transition duration-200
      "
    >
      <div className="relative w-[60px] lg:w-[200px] h-[18px] lg:h-[60px]">
        <Image
          src={logo}
          alt={alt}
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 60px, 200px"
        />
      </div>
    </div>
  );
};

export default PartnerCard;