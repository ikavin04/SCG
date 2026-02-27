"use client";

import BreadCrumd from "@/components/BreadCrumd";
import HorizondalDashed from "@/components/HorizondalDashed";
import VideoComponent from "@/components/Video";
import YellowCTA from "@/components/YellowCTA";
import countImg from "@/assets/about.png";
import Image from "next/image";
import smImg from "@/assets/about/about2.png";
import hero from "@/assets/about/aboutImg.png";
import { poppins } from "../font";
import SecondaryButton from "@/components/SecondaryButton";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";

function page() {
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();
  return (
    <>
      {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
      <div className="pt-23">
        {" "}
        <HorizondalDashed />
      </div>

      <section className="w-full md:pb-23.75 max-w-360 2xl:mx-auto md:px-10 px-2.75 pt-10">
        <div className="hidden md:block mt-6 mb-10 mx-4 md:mx-19.5">
          <BreadCrumd />
        </div>
        <p className="text-[16px] px-5 md:hidden -mt-5 mb-3">About us</p>
        <div className="mx-4 md:mx-19.5 mb-8 md:mb-20 h-149 md:h-117.25 bg-[#E7E7F0] rounded-[10px] flex flex-col md:flex-row justify-between md:pl-10 p-5 md:pt-15 md:pr-19">
          <div>
            <h1 className="text-[#1F1753] text-[18px] md:text-[36px] font-bold md:leading-11 max-w-md">
              Empowering Global Education Excellence
            </h1>
            <p className="text-[#1F1753] text-[16px] md:text-[20px] leading-6 mt-5 max-w-md">
              Committed to leading in higher education support, with trusted
              services and tailored solutions for student success worldwide.
            </p>

            <ul className="text-[14px] md:hidden list-disc text-black font-normal px-4 mt-10">
              <li>Affordable Rates</li>
              <li>Quick Disbursal</li>
              <li>Your Own Loan Advisor</li>
            </ul>
            <SecondaryButton
              text="Check Your Eligibility"
              className="p-2 h-10 font-bold text-[12px] mt-8 md:hidden"
            />
          </div>
          <div className="">
            <Image
              src={hero}
              alt="loading.. "
              className=" w-72.25 h-94.5 md:w-95.25 md:h-120 object-contain mt-3.75 md:mt-5"
            />
          </div>
        </div>
      </section>

      {/* vision section */}
      <section className="w-full pb-20 max-w-360 2xl:mx-auto md:px-10 px-2.75 pt-46 md:pt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 md:gap-y-10 mx-4 md:mx-19.5 mb-8 md:mb-20">
          <div>
            <h2 className="text-[22px] md:text-[36px] font-bold  text-[#1F1753]">
              Our Vision
            </h2>
            <p
              className={`text-[18px] font-light text-black mt-5 max-w-md ${poppins.className}`}
            >
              A truly global leader as a higher education partner for students
              and educational institutions.
            </p>
          </div>
          <div >
            <h2 className="text-[22px] md:text-[36px]  text-[#1F1753] font-bold">
              Our Mission
            </h2>
            <p
              className={`text-[18px] font-light text-black mt-5 ${poppins.className} max-w-lg`}
            >
              Support student at every point in their study abroad journey with
              reliable services, products and solutions.
            </p>
          </div>
        </div>

        <h1 className=" text-[22px] md:text-[36px] text-[#1F1753] mx-4 md:mx-19 mb-10 font-bold">
          Our Values
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 md:gap-y-10 mx-4 md:mx-19.5">
          <div>
            <h2 className="text-[20px] font-bold md:text-black  text-[#1F1753]">
              Trust
            </h2>
            <p
              className={`text-[18px] font-light text-black mt-5 max-w-sm ${poppins.className}`}
            >
              Treat client"s aspirations with utmost responsibility
            </p>
          </div>
          <div>
            <h2 className="text-[20px] md:text-black  text-[#1F1753] font-bold">
              Quality
            </h2>
            <p
              className={`text-[18px] font-light text-black mt-5 ${poppins.className} max-w-sm`}
            >
              Well-executed ideas
            </p>
          </div>

          <div>
            <h2 className="text-[20px] md:text-black  text-[#1F1753] font-bold">
              Honesty
            </h2>
            <p
              className={`text-[18px] font-light text-black mt-5 max-w-sm ${poppins.className}`}
            >
              Be fair and transparent in all our dealings with our clients
            </p>
          </div>
          <div>
            <h2 className="text-[20px] md:text-black  text-[#1F1753] font-bold">
              Leadership
            </h2>
            <p
              className={`text-[18px] font-light text-black mt-5 ${poppins.className} max-w-sm`}
            >
              Feel and deliver as the industry leader
            </p>
          </div>
        </div>
      </section>
      <section className="w-full pt-15 pb-10 md:pt-25 md:p-10  max-w-360 2xl:mx-auto md:px-10 px-2.75 ">
        <div className=" mx-4 md:mx-19.5">
          <Image
            src={countImg}
            alt="image.."
            className="object-contain hidden md:block"
          />
          <Image
            src={smImg}
            alt="image.."
            className="object-contain block md:hidden w-50 mx-auto"
          />
        </div>
      </section>
      <VideoComponent />
      <HorizondalDashed />
      <YellowCTA />
    </>
  );
}

export default page;
