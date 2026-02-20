"use client";

import React from "react";
import Image from "next/image";
import { Poppins, Space_Grotesk } from "next/font/google";
import DashedLayout from "@/components/DashedLayout";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    style: ["normal"],
});

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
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
        mobileIconWidth: 22.2,
        mobileIconHeight: 24,
        hasNote: false,
    },
    {
        icon: "/icons/degree.png",
        label: "Degree",
        value: "Under Graduate",
        iconWidth: 41.667,
        iconHeight: 40,
        mobileIconWidth: 25,
        mobileIconHeight: 24,
        hasNote: false,
    },
    {
        icon: "/icons/duration.png",
        label: "Duration",
        value: "3 Years",
        iconWidth: 40,
        iconHeight: 40,
        mobileIconWidth: 24,
        mobileIconHeight: 24,
        hasNote: false,
    },
    {
        icon: "/icons/tuition.png",
        label: "Tuition Fee",
        value: "-",
        iconWidth: 40,
        iconHeight: 40,
        mobileIconWidth: 24,
        mobileIconHeight: 24,
        hasNote: false,
    },
];

const AsteriskRed = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="10.092" height="10.5" viewBox="0 0 14 14" fill="none" className="inline-block mb-[13.75px] shrink-0">
        <mask id="mask0_asterisk_arts" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0" width="14" height="14">
            <rect width="14" height="14" fill="#FF0000" />
        </mask>
        <g mask="url(#mask0_asterisk_arts)">
            <path d="M5.9791 12.25V8.77917L2.97493 10.5146L1.9541 8.75L4.95827 7L1.9541 5.2645L2.97493 3.48542L5.9791 5.22083V1.75H8.0209V5.22083L11.0251 3.48542L12.0459 5.2645L9.04173 7L12.0459 8.75L11.0251 10.5146L8.0209 8.77917V12.25H5.9791Z" fill="#FF0000" />
        </g>
    </svg>
);

const AsteriskSmallRed = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="7.208" height="7.5" viewBox="0 0 8 8" fill="none" className="inline-block mb-[9.25px] shrink-0">
        <path d="M2.875 7.5V5.02083L0.729167 6.26042L0 5L2.14583 3.75L0 2.51042L0.729167 1.25L2.875 2.47917V0H4.125V2.47917L6.27083 1.25L7 2.51042L4.85417 3.75L7 5L6.27083 6.26042L4.125 5.02083V7.5H2.875Z" fill="#FF0000" />
    </svg>
);

export default function ArtsCoursesPage() {
    return (
        <DashedLayout>
            <div className="w-full flex flex-col items-start lg:overflow-x-clip lg:pl-[20px] lg:pr-[22px]">

                {/* Page Title */}
                <div className="ml-[-72px] w-[calc(100%+72px)] lg:ml-0 lg:w-full mt-[24px] mb-[20px] lg:mt-[40px] lg:mb-[40px]">
                    <h1
                        className={`${spaceGrotesk.className} text-black text-[20px] lg:text-[36px] font-bold leading-normal text-left`}
                    >
                        Arts & Science
                    </h1>
                </div>

                {/* Course Cards */}
                <div className="w-full flex flex-col gap-[18px] lg:gap-[60px]">
                    {courses.map((courseTitle, index) => (
                        <div key={index} className="ml-[-72px] w-[calc(100%+144px)] lg:ml-0 lg:w-full">
                            <div className="w-full rounded-[10px] bg-[#E7E7F0] flex flex-col items-start gap-[32px] lg:gap-0 px-[20px] pt-[32px] pb-[32px] lg:px-[40px] lg:pt-[40px] lg:pb-[50px] lg:h-[504px]">

                                {/* Course Title */}
                                <h2
                                    className={`${spaceGrotesk.className} text-black text-[20px] lg:text-[24px] font-bold leading-normal lg:mb-[35px]`}
                                >
                                    {courseTitle}
                                </h2>

                                {/* Divider - desktop only */}
                                <div className="hidden lg:block w-full h-[1px] min-h-[1px] shrink-0 bg-[#BBB] lg:mb-[60px]" />

                                {/* Details */}
                                <div className="flex flex-col gap-[32px] lg:grid lg:grid-cols-[433px_233px] lg:gap-x-[135px] lg:gap-y-[60px] lg:mb-[60px]">
                                    {courseDetails.map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-[24px]">

                                            {/* Icon */}
                                            {/* Icon - mobile uses mobileIconWidth/Height, desktop uses iconWidth/Height */}
                                            <div
                                                className="shrink-0 flex items-center justify-center lg:hidden"
                                                style={{ width: item.mobileIconWidth, height: item.mobileIconHeight }}
                                            >
                                                <Image
                                                    src={item.icon}
                                                    alt={item.label}
                                                    width={item.mobileIconWidth}
                                                    height={item.mobileIconHeight}
                                                    className="object-contain"
                                                    style={{ width: item.mobileIconWidth, height: item.mobileIconHeight }}
                                                />
                                            </div>
                                            <div
                                                className="shrink-0 items-center justify-center hidden lg:flex"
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

                                            {/* Text */}
                                            <div className="flex flex-col gap-[4px]">
                                                <span className={`${poppins.className} text-black text-[14px] lg:text-[16px] font-normal leading-normal self-stretch`}>
                                                    {item.label}
                                                </span>
                                                <span
                                                    className={`${spaceGrotesk.className} self-stretch flex items-center gap-[2px] text-black text-[18px] lg:text-[20px] font-bold leading-normal`}
                                                >
                                                    {item.value}
                                                    {item.hasNote && <AsteriskRed />}
                                                </span>
                                                {item.hasNote && (
                                                    <span className={`${poppins.className} flex items-center gap-[1.4px] text-black text-[12px] font-normal leading-normal`}>
                                                        <AsteriskSmallRed />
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
                                        className={`${poppins.className} w-full lg:w-auto h-10 px-[20px] rounded-[5px] flex items-center justify-center text-[14px] lg:text-[16px] font-medium bg-white text-[#7899CF] border-2 border-[#7899CF] transition-all duration-200 hover:bg-[#1F1753] hover:text-white hover:border-[#1F1753] whitespace-nowrap`}
                                    >
                                        Book Free Arts & Science Counselling
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Hear From Our Students Section */}
                <div className="w-full flex flex-col items-center pb-20 mt-[58px] lg:mt-[170px]">
                    <div className="w-full max-w-[1200px]">
                        <h2
                            className={`${spaceGrotesk.className} text-[#1F1753] text-[24px] lg:text-[36px] font-bold leading-normal text-center ml-[-84px] w-[calc(100%+168px)] lg:ml-0 lg:w-full mb-[40px] lg:mb-[80px] whitespace-nowrap lg:whitespace-normal`}
                        >
                            Hear From Our Students
                        </h2>

                        <div className="ml-[-62px] w-[calc(100%+125px)] lg:ml-0 lg:w-full flex flex-col lg:flex-row lg:flex-nowrap gap-[32px] lg:gap-[20px] lg:justify-center lg:px-[40px]">
                            <div className="flex w-full lg:w-[373px] h-[238px] lg:h-[296px] justify-center items-center rounded-[8px] cursor-pointer bg-[url('/students/video1.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat">
                                <Image src="/service/play_circle.png" alt="Play" width={60} height={60} className="cursor-pointer" />
                            </div>
                            <div className="flex w-full lg:w-[373px] h-[238px] lg:h-[296px] justify-center items-center rounded-[8px] cursor-pointer bg-[url('/students/video2.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat">
                                <Image src="/service/play_circle.png" alt="Play" width={60} height={60} className="cursor-pointer" />
                            </div>
                            <div className="flex w-full lg:w-[373px] h-[238px] lg:h-[296px] justify-center items-center rounded-[8px] cursor-pointer bg-[url('/students/video3.png')] bg-[lightgray] bg-center bg-cover bg-no-repeat">
                                <Image src="/service/play_circle.png" alt="Play" width={60} height={60} className="cursor-pointer" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashedLayout>
    );
}
