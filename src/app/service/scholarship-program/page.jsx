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

const steps = [
    {
        title: "Profile Assessment",
        content:
            "Submit the most fundamental details such as your full name, contact number(s) and email address. Our counsellors will assess your profile and help you with the further application process.",
    },
    {
        title: "Application Process",
        content:
            "Complete the application form for Scholarship and submit it to us. You will also be required to submit a short essay where you will substantiate your candidature for the scholarship.",
    },
    {
        title: "Document Submission",
        content:
            "Candidates selected at this stage will be scheduled for an interview with our scholarship committee, who will take the final decision about awarding the scholarship to you.",
    },
    {
        title: "Scholarship Offering",
        content:
            "Scholarship winners will be informed about the amount of scholarship they are awarded along with the name of the program and institution.",
    },
];

const eligibilityCriteria = [
    "Be an Indian citizen",
    "Have attained a High School Diploma or have a GED Certificate",
    "Have family income (From all sources) of less than INR 6 lakh per year",
    "Have applied to a full-time program of at least one year",
];

export default function ScholarshipPage() {
    const isToggle = useSelector((state)=>state.model)
    const dispatch = useDispatch()
    return (
        <div className="min-h-screen pt-23">
            {isToggle.value && <InputCard onClose={()=> dispatch(toggleModel())}/> }
            <HorizondalDashed />
            <div className="w-full flex flex-col items-center">

                {/* --- BREADCRUMB --- */}
                <div className="w-full max-w-[1200px] mt-[38px] px-[28px] lg:px-0">
                    <BreadCrumd />
                </div>

                {/* --- HERO SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 mt-[24px]">
                    <div className="w-full max-w-[1300px] min-h-[502px] bg-[#ECECF2] border border-[#D9D9D9] rounded-[10px] relative overflow-hidden flex flex-col lg:flex-row">

                        {/* Content Container */}
                        <div className="px-6 lg:pl-[36px] lg:pr-4 py-10 lg:py-12 w-full lg:w-[600px] relative z-10">
                            <h1
                                className="text-[18px] lg:text-[36px] font-semibold text-[#1F1753] leading-[26px] lg:leading-[48px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Scholarship Program for Excellence
                            </h1>

                            <p
                                className="mt-4 lg:mt-6 text-[16px] lg:text-[20px] text-[#1F1753] leading-[22px] lg:leading-[26px] font-semibold max-w-[480px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Make the most of scholarship opportunities to further your education in a country abroad
                            </p>

                            <div className="mt-6 lg:mt-10 hidden lg:block">
                                <SecondaryButton
                                    text="Check Your Eligibility"
                                    className="w-[270px] h-[60px]"
                                />
                            </div>
                            <div className="mt-6 lg:hidden">
                                <SecondaryButton
                                    text="Check Your Eligibility"
                                    size="medium"
                                    className="w-full"
                                />
                            </div>
                        </div>

                        {/* Image - mobile */}
                        <div className="relative w-full h-[260px] lg:hidden">
                            <Image
                                src="/service/scholarship_hand.png"
                                alt="Scholarship Hand with Graduation Cap"
                                fill
                                className="object-contain object-right-bottom"
                            />
                        </div>

                        {/* Image - desktop */}
                        <div className="hidden lg:block absolute right-0 bottom-0 w-[500px] h-[460px]">
                            <Image
                                src="/service/scholarship_hand.png"
                                alt="Scholarship Hand with Graduation Cap"
                                fill
                                className="object-contain object-right-bottom"
                                priority
                            />
                        </div>
                    </div>
                </div>

                {/* --- HOW IT WORKS SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 mt-[60px] lg:mt-[80px] pb-10 lg:pb-20">
                    <h2
                        className="font-bold text-[#1F1753] text-[20px] lg:text-[24px] leading-none mb-[32px] lg:mb-[40px]"
                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                        How it Works?
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="border border-[#EDEDED] rounded-[10px] bg-white w-full lg:w-[590px]"
                            >
                                <div className="w-full flex flex-col justify-start items-start gap-[16px] lg:gap-[24px] p-6 lg:pt-[40px] lg:pr-[40px] lg:pb-[40px] lg:pl-[24px]">
                                    <h3
                                        className="font-bold text-[#1F1753] text-[18px] lg:text-[20px] leading-none m-0"
                                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                                    >
                                        {step.title}
                                    </h3>
                                    <p className={`${poppins.className} font-normal text-black text-[14px] lg:text-[16px] leading-[150%] m-0`}>
                                        {step.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- STUDENTS CHOICE GLOBAL SCHOLARSHIP PROGRAM SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 mt-[60px] lg:mt-[80px]">
                    <div className="flex flex-col lg:flex-row gap-[20px]">

                        {/* Image Container */}
                        <div className="w-full lg:w-[590px] h-[300px] lg:h-[831px] rounded-[10px] overflow-hidden shrink-0">
                            <Image
                                src="/service/scholarshipeligibility.png"
                                alt="Student in Graduation Gown"
                                width={590}
                                height={831}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Content Container */}
                        <div className="flex flex-col flex-1">
                            <h2
                                className="text-[#1F1753] text-[22px] lg:text-[36px] font-semibold leading-snug lg:leading-normal mb-4 lg:mb-[24px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Students Choice Global Scholarship Program
                            </h2>

                            <p
                                className="text-[#1F1753] text-[16px] lg:text-[22px] font-medium leading-normal mb-4 lg:mb-[20px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Students Choice Global is privileged and honored to sponsor the Scholarship program.
                            </p>

                            <p className={`${poppins.className} text-black text-[14px] lg:text-[16px] font-normal leading-normal mb-6 lg:mb-[32px]`}>
                                Our Scholarship program offers genuine opportunities to deserving study abroad aspirants to not only cover a substantial part of their tuition fee for their respective programs at reputed Universities and Colleges, and also takes care of the expenses related to accommodation for the duration of the studies.
                            </p>

                            <h3
                                className="text-[#1F1753] text-[18px] lg:text-[24px] font-bold leading-normal mb-4 lg:mb-[20px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                To be eligible, the candidate should
                            </h3>

                            <ul className={`${poppins.className} w-full max-w-[600px] mb-6 lg:mb-[32px] pl-[20px] text-black text-[14px] lg:text-[16px] font-normal leading-normal list-disc`}>
                                {eligibilityCriteria.map((criteria, index) => (
                                    <li key={index}>{criteria}</li>
                                ))}
                            </ul>

                            <div className="mt-6 lg:mt-10 hidden lg:block">
                                <SecondaryButton
                                    text="Check Your Eligibility"
                                    className="w-[270px] h-[60px]"
                                />
                            </div>
                            <div className="mt-6 lg:hidden">
                                <SecondaryButton
                                    text="Check Your Eligibility"
                                    size="medium"
                                    className="w-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- HEAR FROM OUR STUDENTS SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 pb-20 mt-[80px] lg:mt-[120px]">
                    <h2
                        className="text-center text-[#1F1753] text-[24px] lg:text-[36px] font-bold leading-normal mb-10 lg:mb-[56px]"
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
