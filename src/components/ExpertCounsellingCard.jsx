"use client";

import Image from "next/image";
import PrimaryButton from "./PrimaryButton";
import classroomImg from "@/assets/ExpertCounsellingCard/classroom.png";

export default function ExpertCounsellingCard({
  title = "Get FREE counselling from Expert",
  description = "Personalized guidance for your study abroad journey",
  buttonText = "Let's talk",
  image = classroomImg,
}) {
  return (
    <div className="relative w-[486px] rounded-[10px] overflow-hidden bg-[#ffffff]">

      {/* Image Section */}
      <div className="relative w-full h-[639px] rounded-[10px] overflow-hidden">
        <Image
          src={image}
          alt="Card Image"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/10 to-transparent rounded-[10px]" />
      </div>

      {/* Content */}
      <div className="absolute top-[50px] left-[40px]">

        <h2 className="w-[406px] text-[24px] font-bold text-[#1F1753]">
          {title}
        </h2>

        <p className="mt-[18px] w-[338px] text-[18px] text-[#1F1753]">
          {description}
        </p>

        <div className="mt-[24px]">
          <PrimaryButton text={buttonText} className="w-[220px] h-[60px]" />
        </div>

      </div>
    </div>
  );
}