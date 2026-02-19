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

const howItWorksPoints = [
    "Document translation into foreign languages is an essential step before applying to any abroad medical university.",
    "At Students Choice Global, all necessary student documents — including academic certificates, mark sheets, and passports — are translated into the destination country's native language for easy acceptance.",
    <>Translation of mark sheets and certificates is required by all countries<br />to verify that the student meets the eligibility criteria.</>,
    "Passport translation ensures that personal details such as initials, address, and place of birth are correctly recorded in the destination country's language.",
];

export default function DocumentTranslationPage() {
    return (
        <DashedLayout>
            <div className="w-full flex flex-col items-center overflow-x-clip">

                {/* --- HERO SECTION --- */}
                <div className="relative mx-auto w-[1200px] h-[502px] rounded-[10px] bg-[#E7E7F0] mt-[24px] overflow-hidden">

                    {/* Content Container */}
                    <div className="absolute z-10 top-[60px] left-[40px]">
                        <h1
                            className="text-[#1F1753] text-[36px] font-bold leading-normal mb-[20px] max-w-[430px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            Documents Translation
                        </h1>

                        <p
                            className="text-[#1F1753] text-[20px] font-medium leading-normal max-w-[571px] mb-[44px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            We offer free document translation (mark sheets, certificates, passports) into foreign languages like Russian, Kyrgyz, Uzbek,.. as part of their MBBS abroad admission services.
                        </p>

                        <SecondaryButton text="Get Visa Services" size="large" />
                    </div>

                    {/* Image Container */}
                    <div className="absolute top-[51px] right-[92px] w-[380px] h-[400px]">
                        <Image
                            src="/service/documentservice.png"
                            alt="Document Translation"
                            fill
                            className="object-contain object-center"
                        />
                    </div>
                </div>

                {/* --- HOW IT WORKS SECTION --- */}
                <div className="w-full flex flex-col items-center mt-[80px]">
                    <div className="w-full max-w-[1200px]">
                        <h2
                            className="text-[#1F1753] text-[24px] font-bold leading-none mb-[40px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            How it Works?
                        </h2>

                        <ul className={`${poppins.className} list-disc pl-[24px] text-[#000000] text-[18px] font-normal leading-normal max-w-[675px] space-y-0`}>
                            {howItWorksPoints.map((point, index) => (
                                <li key={index}><>{point}</></li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* --- HEAR FROM OUR STUDENTS SECTION --- */}
                <div className="w-full flex flex-col items-center mt-[120px] pb-20">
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
