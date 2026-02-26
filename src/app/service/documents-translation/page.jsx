"use client";

import React from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";
import SecondaryButton from "@/components/SecondaryButton";
import HorizondalDashed from "@/components/HorizondalDashed";
import BreadCrumd from "@/components/BreadCrumd";
import YellowCTA from "@/components/YellowCTA";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "700"],
    style: ["normal"],
});

const howItWorksPoints = [
    "Document translation into foreign languages is an essential step before applying to any abroad medical university.",
    "At Students Choice Global, all necessary student documents — including academic certificates, mark sheets, and passports — are translated into the destination country's native language for easy acceptance.",
    <>Translation of mark sheets and certificates is required by all countries<br />to verify that the student meets the eligibility criteria.</>,
    "Passport translation ensures that personal details such as initials, address, and place of birth are correctly recorded in the destination country's language.",
];

export default function DocumentTranslationPage() {
    const isToggle = useSelector((state)=>state.model)
    const dispatch = useDispatch()
    return (
        <div className="min-h-screen pt-23">
            {isToggle.value && <InputCard onClose={()=> dispatch(toggleModel())}/> }
            <HorizondalDashed />
              <div className="px-0 w-full max-w-325 md:px-10 mx-auto">

                {/* --- BREADCRUMB --- */}
                <div className=" hidden md:block w-full max-w-[1200px] mt-[38px] px-[28px] lg:px-0">
                    <BreadCrumd />
                </div>
 <p className="text-[16px] font-medium mt-2.5  px-7 block md:hidden">
          Documents Translation
        </p>
                {/* --- HERO SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 mt-[9px] md:mt-[24px]">
                    <div className="w-full min-h-[502px] bg-[#ECECF2] border border-[#D9D9D9] rounded-[10px] relative overflow-hidden flex flex-col lg:flex-row">

                        {/* Content Container */}
                        <div className="p-5 lg:pl-[36px] lg:pr-4 py-10 lg:py-12 w-full lg:w-[600px] relative z-10">
                            <h1
                                className="text-[18px] lg:text-[36px] font-semibold text-[#1F1753] leading-[26px] lg:leading-[48px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Documents Translation
                            </h1>

                            <p
                                className="mt-4 lg:mt-6 text-[16px] lg:text-[20px] text-[#1F1753] leading-[22px] lg:leading-[26px] font-semibold max-w-[480px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                We offer free document translation (mark sheets, certificates, passports) into foreign languages like Russian, Kyrgyz, Uzbek,.. as part of their MBBS abroad admission services.
                            </p>

                            <div className="mt-6 lg:mt-10 hidden lg:block">
                                <SecondaryButton
                                    text="Get Document Services"
                                    className="w-[270px] h-[60px]"
                                />
                            </div>
                            <div className="mt-6 lg:hidden">
                                <SecondaryButton
                                                 text="Check Your Eligibility"
                                                 size="small"
                                                 className={`xl:text-[16px] xl:h-15 xl:px-5 xl:py-4.5 md:w-55 w-37.5 h-10 text-[12px] ${poppins.className}`}
                                               />
                            </div>
                        </div>

                        {/* Image - mobile */}
                        <div className="relative w-full h-[260px] lg:hidden">
                            <Image
                                src="/service/documentservice.png"
                                alt="Document Translation"
                                fill
                                className="object-contain"
                            />
                        </div>

                        {/* Image - desktop */}
                        <div className="hidden lg:block absolute top-[51px] right-[92px] w-[380px] h-[400px]">
                            <Image
                                src="/service/documentservice.png"
                                alt="Document Translation"
                                fill
                                className="object-contain object-center"
                            />
                        </div>
                    </div>
                </div>

                {/* --- HOW IT WORKS SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 mt-[60px] lg:mt-[80px]">
                    <h2
                        className="text-[#1F1753] text-[20px] lg:text-[24px] font-bold leading-none mb-[32px] lg:mb-[40px]"
                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                        How it Works?
                    </h2>

                    <ul className={`${poppins.className} list-disc pl-[24px] text-[#000000] text-[15px] lg:text-[18px] font-normal leading-normal w-full lg:max-w-[675px] space-y-3`}>
                        {howItWorksPoints.map((point, index) => (
                            <li key={index}><>{point}</></li>
                        ))}
                    </ul>
                </div>

                {/* --- HEAR FROM OUR STUDENTS SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 mt-[80px] lg:mt-[120px] pb-20">
                    <h2
                        className="text-center text-[#1F1753] text-[24px] lg:text-[36px] font-bold leading-normal mb-20 lg:mb-[56px]"
                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                        Hear From Our Students
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[32px]">
                        {[1, 2, 3].map((num) => (
                            <div
                                key={num}
                                className="relative w-full h-[240px] md:h-[296px] rounded-[16px] overflow-hidden"
                            >
                                <img
                                    src={`/students/video${num}.jpg`}
                                    alt={`Student ${num}`}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-[60px] h-[60px] lg:w-[70px] lg:h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                                        <div className="w-0 h-0 border-l-[14px] lg:border-l-[16px] border-l-[#1F1753] border-y-[9px] lg:border-y-[10px] border-y-transparent ml-1"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ===== YELLOW CTA ===== */}
            <div className="w-full">
                <YellowCTA />
            </div>
        </div>
    );
}
