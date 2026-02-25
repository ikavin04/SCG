import React from "react";
import img1 from "@/assets/students/students.png";
import img2 from "@/assets/students/studens2.png";
import img3 from "@/assets/students/students3.png";
import Image from "next/image";

function VideoComponent() {
  const data = [img1, img2, img3];
  return (
    <>
      <section className="w-full py-10 md:pt-30 md:pb-32 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        <h1 className="text-[#1F1753] text-center font-bold mb-10 md:mb-20 text-[24px] md:text-[36px]">
          Hear From Our Students
        </h1>

        <div className="flex flex-wrap gap-8 md:gap-10.25 mx-6 md:mx-19.5">
          {data.map((value, i) => (
            <div
              className="w-75 h-59.5 md:w-93.25 md:h-74 bg-amber-950 rounded-2xl"
              key={i}
            >
              <Image src={value} alt="loading..." className="object-center" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default VideoComponent;
