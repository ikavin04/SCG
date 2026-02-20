import Image from "next/image";
import heroImg from "@/assets/hero/hero.png";
import criclrImg from "@/assets/hero/Guidingcircle.png";
import globe from "@/assets/hero/heroGif.gif";
import arrow from "@/assets/hero/Arrow.png";
import PrimaryButton from "./PrimaryButton";
import { poppins, sueEllenFrancisco } from "@/app/font";
import { MdOutlineLocalPhone } from "react-icons/md";
import HorizondalDashed from "./HorizondalDashed";

function Hero() {
  return (
    <div className="pt-23">
      <HorizondalDashed />
      <section className="w-full pt-28 md:pt-36 pb-16 max-w-[1440px] 2xl:mx-auto md:px-10 px-2.75">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-12 mx-4 md:mx-20`}
        >
          <div className="flex flex-col md:gap-5 gap-2.5">
            <div className="relative w-fit">
              {/* Background Circle */}
              <Image
                src={criclrImg}
                alt="design"
                className="absolute top-1 -left-4 -z-10 w-66 hidden md:block "
              />

              {/* Heading */}
              <h1 className="text-[34px] leading-10 md:text-[65px] font-medium text-[#1F1753] md:leading-21 max-w-2xl relative z-10">
                Guiding your Best College choices in India &{" "}
                <span className="inline-flex items-center ">
                  Abr
                  <Image
                    src={globe}
                    alt="globe"
                    className="w-7 h-7 md:w-12 md:h-12 object-cover mt-1 md:mt-2.5"
                  />
                  ad
                </span>
              </h1>
            </div>

            <p className="text-[14px] md:text-[22px] text-[#1F1753] max-w-lg leading-5 md:leading-10 font-light">
              We help you choose right course, admissions in Top Indian
              Colleges, pursue medicine in Leading Global Universities
            </p>
            <div className={`${poppins.className} mt-2 `}>
              <div className="flex gap-6 md:gap-12 items-center h-fit">
                <PrimaryButton className={`${poppins.className}`} />
                <Image
                  src={arrow}
                  alt="loading...."
                  className="object-contain w-9.75 md:w-28 mt-6"
                />
              </div>
              <div className={` flex justify-between md:justify-end md:pr-22`}>
                <p className="md:hidden text-[16px] text-[#1F1753] flex items-center mt-3.5 gap-1 font-semibold">
                  <MdOutlineLocalPhone className="text-[#1F1753]" size={22} />
                  +91 8220542614
                </p>
                <p
                  className={`w-30 md:w-38 text-[16px] md:text-[26px] text-center pl-6 -mt-2 md:mt-0 md:pl-0 text-[#1F1753] ${sueEllenFrancisco.className} `}
                >
                  Your dream college in a click of a button
                </p>
              </div>
            </div>
          </div>
          <div className=" w-fit h-55 md:w-135 md:h-94.5">
            <Image src={heroImg} alt="Hero Image..." />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
