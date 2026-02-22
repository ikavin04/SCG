import React from "react";
import Image from "next/image";
import person from "@/assets/yellow-cta.png";
import arrow from "@/assets/arrow-cta.svg";
import PrimaryButton from "./PrimaryButton";
import waving from "@/assets/waving.gif";

function YellowCTA() {
  return (
    <div className="relative flex flex-col-reverse md:flex-row my-[40px] md:my-[120px] drop-shadow-2xl ">
      {/* Left: person image */}
      <div className="flex-1">
        <Image src={person} alt="cta" />
      </div>

      {/* Right: yellow section */}
      <div className="flex-1 bg-[#FFC50F] flex flex-col justify-center px-5 md:px-16 py-10 md:gap-6">
        {/* Let's Talk + waving gif */}
        <div className="flex items-center md:gap-3">
          <h2 className="text-[58px] md:text-[96px] font-bold text-white leading-tight">
            Let's Talk
          </h2>
          <Image
            src={waving}
            alt="waving"
            className="h-[60px] w-[60px] md:h-[80px] md:w-[80px]"
          />
        </div>

        {/* CTA Button */}
        <PrimaryButton
          className={
            "md:px-[36.5px] px-[2px] py-[19.5px] w-[160px] text-[10px] md:w-[220px] mt-[20px] rounded-sm"
          }
        />

        {/* Arrow SVG — already contains the arrow + handwritten text inside it */}
        <Image
          src={arrow}
          alt="cta"
          className="ml-20 md:ml-0 h-[80px] md:h-[126px] w-auto "
        />
      </div>
    </div>
  );
}

export default YellowCTA;
