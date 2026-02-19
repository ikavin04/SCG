"use client";

import React from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";
import DashedLayout from "@/components/DashedLayout";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "700"],
    style: ["normal"],
});

const courses = [
    "B.A. Defence",
    "B.A. Criminology",
    "B.A. Political Science",
    "B.A. English Literature",
    "B.Sc. Psychology",
    "B.Sc. Computer Science with AI & DS",
    "B.Sc. Computer Science (Graphic and Creative Design)",
    "B.Sc. Computer Science",
    "B.Sc. Information Technology",
    "B.Sc. Computer Technology",
    "B.Sc. Catering Science and Hotel Management",
    "B.Sc. Costume Design and Fashion",
    "B.Sc. Mathematics (CA)",
    "B.Sc. Physics",
    "B.Sc. Chemistry",
    "B.Sc. Forensic Science",
    "B.Com. Digital Marketing and Data Mining",
    "B.Com. E-Commerce and Data Science",
    "B.Com. Corporate Secretaryship",
    "B.Com / B.Com. Finance / B.Com. PA",
    "B.Com. CA / B.Com. IT",
    "BCA / BBA / BBA (CA)",
];

const courseDetails = [
    {
        icon: "/icons/calendar.png",
        label: "Application Deadline",
        value: "Rolling",
        iconWidth: 37,
        iconHeight: 40,
    },
    {
        icon: "/icons/degree.png",
        label: "Degree",
        value: "Under Graduate",
        iconWidth: 41.667,
        iconHeight: 40,
    },
    {
        icon: "/icons/duration.png",
        label: "Duration",
        value: "3 Years",
        iconWidth: 40,
        iconHeight: 40,
    },
    {
        icon: "/icons/tuition.png",
        label: "Tuition Fee",
        value: "-",
        note: "*(Subject to change)",
        hasNote: false, // No note needed for "-"
        iconWidth: 40,
        iconHeight: 40,
    },
];

export default function ArtsCoursesPage() {
    return (
        <DashedLayout>
            <div className="w-full flex flex-col items-start overflow-x-clip lg:pl-[20px] lg:pr-[22px]">

                {/* Page Title */}
                <div className="w-full px-[28px] lg:px-0 mt-[24px] mb-[20px] lg:mt-[40px] lg:mb-[40px]">
                    <h1
                        className="text-black text-[24px] lg:text-[36px] font-bold leading-normal text-left"
                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                        Arts & Science
                    </h1>
                </div>

                {/* Course Card Wrapper Map */}
                <div className="w-full flex flex-col gap-[18px] lg:gap-[60px]">
                    {courses.map((courseTitle, index) => (
                        <div key={index} className="w-full px-[28px] lg:px-0">
                            <div className="w-full h-auto lg:h-[504px] rounded-[10px] bg-[#E7E7F0] flex flex-col items-start gap-[32px] lg:gap-0 px-[20px] pt-[32px] pb-[32px] lg:px-[40px] lg:pt-[40px] lg:pb-[50px]">

                                {/* Course Title */}
                                <h2
                                    className="text-black text-[18px] lg:text-[24px] font-bold leading-normal lg:mb-[35px]"
                                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                                >
                                    {courseTitle}
                                </h2>

                                {/* Divider */}
                                <div className="hidden lg:block w-full h-[1px] min-h-[1px] shrink-0 bg-[#BBB] lg:mb-[60px]" />

                                {/* Details Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-[433px_233px] gap-x-[135px] gap-y-[32px] lg:gap-y-[60px] lg:mb-[60px]">
                                    {courseDetails.map((item, idx) => (
                                        <div key={idx} className="group flex items-start gap-[24px]">

                                            {/* Icon Frame */}
                                            <div
                                                className="shrink-0 flex items-center justify-center"
                                                style={{ width: item.iconWidth, height: item.iconHeight }}
                                            >
                                                <Image
                                                    src={item.icon}
                                                    alt={item.label}
                                                    width={item.iconWidth}
                                                    height={item.iconHeight}
                                                    className="object-contain"
                                                    style={{ width: item.iconWidth, height: item.iconHeight }}
                                                />
                                            </div>

                                            {/* Text Frame */}
                                            <div className="flex flex-col gap-[4px]">
                                                <span
                                                    className={`${poppins.className} text-black text-[14px] lg:text-[16px] font-normal leading-normal self-stretch`}
                                                >
                                                    {item.label}
                                                </span>
                                                <span
                                                    className="flex items-center gap-[2px] text-black text-[16px] lg:text-[20px] font-bold leading-normal"
                                                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                                                >
                                                    {item.value}
                                                    {item.hasNote && (
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="10.092"
                                                            height="10.5"
                                                            viewBox="0 0 14 14"
                                                            fill="none"
                                                            className="inline-block mb-[13.75px] shrink-0"
                                                        >
                                                            <mask id={`mask0_asterisk_${index}_${idx}`} style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0" width="14" height="14">
                                                                <rect width="14" height="14" fill="#FF0000" />
                                                            </mask>
                                                            <g mask={`url(#mask0_asterisk_${index}_${idx})`}>
                                                                <path
                                                                    d="M5.9791 12.25V8.77917L2.97493 10.5146L1.9541 8.75L4.95827 7L1.9541 5.2645L2.97493 3.48542L5.9791 5.22083V1.75H8.0209V5.22083L11.0251 3.48542L12.0459 5.2645L9.04173 7L12.0459 8.75L11.0251 10.5146L8.0209 8.77917V12.25H5.9791Z"
                                                                    fill="#FF0000"
                                                                />
                                                            </g>
                                                        </svg>
                                                    )}
                                                </span>
                                                {item.hasNote && (
                                                    <span
                                                        className={`${poppins.className} flex items-center gap-[1.4px] text-black text-[12px] font-normal leading-normal`}
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="7.208"
                                                            height="7.5"
                                                            viewBox="0 0 8 8"
                                                            fill="none"
                                                            className="inline-block mb-[9.25px] shrink-0"
                                                        >
                                                            <path
                                                                d="M2.875 7.5V5.02083L0.729167 6.26042L0 5L2.14583 3.75L0 2.51042L0.729167 1.25L2.875 2.47917V0H4.125V2.47917L6.27083 1.25L7 2.51042L4.85417 3.75L7 5L6.27083 6.26042L4.125 5.02083V7.5H2.875Z"
                                                                fill="#FF0000"
                                                            />
                                                        </svg>
                                                        (Subject to change)
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA Button */}
                                <div className="w-full lg:w-auto">
                                    <button
                                        className={`${poppins.className} w-full lg:w-auto h-10 px-[20px] rounded-[5px] flex items-center justify-center text-[16px] font-medium bg-white text-[#7899CF] border-2 border-[#7899CF] transition-all duration-200 hover:bg-[#1F1753] hover:text-white hover:border-[#1F1753] whitespace-nowrap`}
                                    >
                                        Book Free Arts & Science Counselling
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom spacing */}
                {/* --- HEAR FROM OUR STUDENTS SECTION --- */}
                <div className="w-full flex flex-col items-center pb-20 mt-[170px]">
                    <div className="w-full max-w-[1200px]">
                        <h2
                            className="text-[#1F1753] text-[36px] font-bold leading-normal text-center mb-[80px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            Hear From Our Students
                        </h2>

                        <div className="flex w-full justify-center">
                            <div className="flex flex-wrap lg:flex-nowrap gap-[20px] justify-center px-[40px]">
                                {/* Video Card 1 */}
                                <div className="flex w-[373px] h-[296px] justify-center items-center rounded-[10px] cursor-pointer bg-[url('/students/video1.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat shrink-0">
                                    <Image src="/service/play_circle.png" alt="Play" width={60} height={60} className="cursor-pointer" />
                                </div>
                                {/* Video Card 2 */}
                                <div className="flex w-[373px] h-[296px] justify-center items-center rounded-[10px] cursor-pointer bg-[url('/students/video2.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat shrink-0">
                                    <Image src="/service/play_circle.png" alt="Play" width={60} height={60} className="cursor-pointer" />
                                </div>
                                {/* Video Card 3 */}
                                <div className="flex w-[373px] h-[296px] justify-center items-center rounded-[10px] cursor-pointer bg-[url('/students/video3.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat shrink-0">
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
