"use client";

import React from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";
import SecondaryButton from "@/components/SecondaryButton";
import DashedLayout from "@/components/DashedLayout";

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
    return (
        <DashedLayout>
            <div className="w-full flex flex-col items-center overflow-x-clip">

                {/* --- HERO SECTION --- */}
                <div className="relative mx-auto w-[1200px] h-[502px] rounded-[10px] bg-[#E7E7F0] mt-[24px] overflow-hidden">

                    {/* Content Container */}
                    <div className="absolute z-10 top-[60px] left-[40px]">
                        <h1
                            className="text-[#1F1753] text-[36px] font-bold leading-normal mb-[20px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            Scholarship Program for Excellence
                        </h1>

                        <p
                            className="text-[#1F1753] text-[20px] font-medium leading-normal max-w-[465px] mb-[44px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            Make the most of scholarship opportunities to further your education in a country abroad
                        </p>

                        <SecondaryButton text="Check Your Eligibility" size="large" />
                    </div>

                    {/* Image Container */}
                    <div className="absolute left-[592.3px] bottom-[13px] w-[653px] h-[475px]">
                        <Image
                            src="/service/scholarship_hand.png"
                            alt="Scholarship Hand with Graduation Cap"
                            width={653}
                            height={475}
                            className="w-[653px] h-[475px] object-contain"
                        />
                    </div>
                </div>

                {/* --- HOW IT WORKS SECTION --- */}
                <div className="w-full flex flex-col items-center pb-20 mt-[80px]">
                    <div className="w-full max-w-[1200px] pl-4 md:pl-0">
                        <h2
                            className="font-bold text-[#1F1753] text-[24px] leading-none w-[164px] h-[31px] mb-[40px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            How it Works?
                        </h2>

                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px]">
                            {steps.map((step, index) => (
                                <div
                                    key={index}
                                    className="border border-[#EDEDED] rounded-[10px] bg-white w-[590px] h-[250px]"
                                >
                                    <div className="w-full h-full flex flex-col justify-start items-start gap-[24px] pt-[40px] pr-[184px] pb-[40px] pl-[24px]">
                                        <h3
                                            className="font-bold text-[#1F1753] text-[20px] leading-none m-0"
                                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                                        >
                                            {step.title}
                                        </h3>
                                        <p className={`${poppins.className} font-normal text-black text-[16px] leading-[150%] m-0`}>
                                            {step.content}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- STUDENTS CHOICE GLOBAL SCHOLARSHIP PROGRAM SECTION --- */}
                <div className="w-full flex flex-col items-center mt-[80px]">
                    <div className="w-full max-w-[1200px] flex gap-[20px]">

                        {/* Image Container */}
                        <div className="w-[590px] h-[831px] rounded-[10px] overflow-hidden shrink-0">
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
                                className="text-[#1F1753] text-[36px] font-semibold leading-normal mb-[24px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Students Choice Global Scholarship Program
                            </h2>

                            <p
                                className="text-[#1F1753] text-[22px] font-medium leading-normal mb-[20px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Students Choice Global is privileged and honored to sponsor the Scholarship program.
                            </p>

                            <p className={`${poppins.className} text-black text-[16px] font-normal leading-normal mb-[32px]`}>
                                Our Scholarship program offers genuine opportunities to deserving study abroad aspirants to not only cover a substantial part of their tuition fee for their respective programs at reputed Universities and Colleges, and also takes care of the expenses related to accommodation for the duration of the studies.
                            </p>

                            <h3
                                className="text-[#1F1753] text-[24px] font-bold leading-normal mb-[20px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                To be eligible, the candidate should
                            </h3>

                            <ul className={`${poppins.className} w-[600px] mb-[32px] pl-[20px] text-black text-[16px] font-normal leading-normal list-disc`}>
                                {eligibilityCriteria.map((criteria, index) => (
                                    <li key={index}>{criteria}</li>
                                ))}
                            </ul>

                            <SecondaryButton text="Check Your Eligibility" size="large" />
                        </div>
                    </div>
                </div>

                {/* --- HEAR FROM OUR STUDENTS SECTION --- */}
                <div className="w-full flex flex-col items-center pb-20 mt-[120px]">
                    <div className="w-full max-w-[1200px]">
                        <h2
                            className="text-[#1F1753] text-[36px] font-bold leading-normal text-center mb-[80px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            Hear From Our Students
                        </h2>

                        <div className="flex w-full">
                            <div className="flex gap-[20px] justify-center px-[40px]">

                                {/* Video Card 1 */}
                                <div
                                    className="flex w-[373px] h-[296px] justify-center items-center rounded-[10px] cursor-pointer bg-[url('/students/video1.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat"
                                >
                                    <Image src="/service/play_circle.png" alt="Play" width={60} height={60} className="cursor-pointer" />
                                </div>

                                {/* Video Card 2 */}
                                <div
                                    className="flex w-[373px] h-[296px] justify-center items-center rounded-[10px] cursor-pointer bg-[url('/students/video2.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat"
                                >
                                    <Image src="/service/play_circle.png" alt="Play" width={60} height={60} className="cursor-pointer" />
                                </div>

                                {/* Video Card 3 */}
                                <div
                                    className="flex w-[373px] h-[296px] justify-center items-center rounded-[10px] cursor-pointer bg-[url('/students/video3.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat"
                                >
                                    <Image src="/service/play_circle.png" alt="Play" width={60} height={60} className="cursor-pointer" />
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashedLayout>
    );
}
