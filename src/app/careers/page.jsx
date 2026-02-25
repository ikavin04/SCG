"use client";

import Image from "next/image";
import { Poppins, Rubik } from "next/font/google";
import HorizondalDashed from "@/components/HorizondalDashed";
import BreadCrumd from "@/components/BreadCrumd";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    style: ["normal"],
});

const rubik = Rubik({
    subsets: ["latin"],
    weight: ["300"],
    style: ["normal"],
});

// ─── DATA ────────────────────────────────────────────────────────────────────

const benefits = [
    {
        icon: "/careers/careerteamwork.png",
        title: "Team work",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.",
        bgClass: "bg-[#E7F2FF]",
        paddingClass: "p-[18px]",
        w: 38,
        h: 38,
    },
    {
        icon: "/careers/careerfuture.png",
        title: "Secured Future",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.",
        bgClass: "bg-[#F1F7E8]",
        paddingClass: "p-[18px]",
        w: 38,
        h: 38,
    },
    {
        icon: "/careers/careerlearning.png",
        title: "Learning Opportunity",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.",
        bgClass: "bg-[#EFF2F5]",
        paddingClass: "py-[14px] px-[8px]",
        w: 58,
        h: 46,
    },
    {
        icon: "/careers/careerskills.png",
        title: "Upgrade Skills",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.",
        bgClass: "bg-[#FFEEED]",
        paddingClass: "pt-[19px] pr-[21px] pb-[19px] pl-[15px]",
        w: 38,
        h: 35,
    },
];

const openings = [
    { role: "Wordpress Developer", experience: "2 Years", deadline: "2026-02-15" },
    { role: "Javascript", experience: "1 Years", deadline: "2026-01-03" },
    { role: "Apps Developer", experience: "3 Years", deadline: "2025-12-10" },
    { role: "iOS Developer", experience: "2 Years", deadline: "2025-05-08" },
    { role: "Node JS Developer", experience: "3 Years", deadline: "2021-05-25" },
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function CareerPage() {
    return (
        <div className="w-full  min-h-screen pt-23">
            <HorizondalDashed />

            {/* ════════════════════════ BREADCRUMB ════════════════════════ */}
            <div className="w-full px-4 sm:px-[56px] md:px-[120px] pt-[24px] pb-[8px]">
                <BreadCrumd />
            </div>

            {/* ════════════════════════ BENEFITS SECTION ════════════════════════ */}
            <section className="w-full  pt-[40px] pb-0">
                <div className="w-full px-4 sm:px-[56px] md:px-[120px]">

                    <div className="flex flex-col lg:flex-row lg:gap-[133px] gap-10 items-start">

                        {/* LEFT – text block */}
                        <div className="w-full lg:w-[38%] flex-shrink-0">
                            <p className="font-space text-[18px] sm:text-[20px] font-bold text-[#001833] leading-normal mb-[12px]">
                                Benefits
                            </p>
                            <h2 className="font-space text-[28px] sm:text-[36px] font-bold text-[#001833] leading-normal">
                                Why you Should Join Our{" "}
                                <span className="block sm:inline">Awesome Team</span>
                            </h2>
                            <p className={`${poppins.className} mt-[20px] text-[15px] sm:text-[16px] font-normal leading-[26px] text-[#001833]`}>
                                we want to feel like home when you are working at
                                JMC(Japan Marketing &amp; Consultancy Limited) &amp; for
                                that we have curated a great set of benefits for you. It
                                all starts with the free lunch!
                            </p>
                        </div>

                        {/* RIGHT – 2×2 grid of benefit cards */}
                        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-y-[40px] gap-x-[40px]">
                            {benefits.map((b, i) => (
                                <div key={i} className="flex flex-col">
                                    {/* Icon box */}
                                    <div className={`w-[74px] h-[74px] rounded-[4px] flex-shrink-0 ${b.bgClass} ${b.paddingClass}`}>
                                        <Image
                                            src={b.icon}
                                            alt={b.title}
                                            width={b.w}
                                            height={b.h}
                                            className="object-contain"
                                        />
                                    </div>
                                    {/* Title */}
                                    <h3 className="font-space mt-[30px] text-[18px] sm:text-[20px] font-bold text-[#001833] leading-normal">
                                        {b.title}
                                    </h3>
                                    {/* Description */}
                                    <p className={`${rubik.className} mt-[9px] text-[14px] font-light leading-[24px] text-[#001833]`}>
                                        {b.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* ════════════════════════ CAREER OPENINGS SECTION ════════════════════════ */}
            <section id="openings" className="w-full  pt-[60px] sm:pt-[121px] pb-[60px] sm:pb-[120px]">

                {/* Headings – centered on full page width */}
                <div className="text-center mb-[32px] sm:mb-[40px] w-full px-4">
                    <p className="font-space text-[18px] sm:text-[20px] font-bold text-[#001833] leading-[25px] mb-[12px]">
                        Come join us
                    </p>
                    <h2 className="font-space text-[28px] sm:text-[36px] font-bold text-[#001833] leading-[44px]">
                        Career Openings
                    </h2>
                    <p className={`${poppins.className} mt-[16px] sm:mt-[22px] text-[14px] font-normal leading-[21px] text-black max-w-[580px] mx-auto text-center`}>
                        We&apos;re always looking for creative, talented self-starters to join the JMC family.
                        Check out our open roles below and fill out an application.
                    </p>
                </div>

                {/* Job rows */}
                <div className="w-full px-4 sm:px-[56px] md:px-[120px]">
                    <div className="flex flex-col gap-[16px] sm:gap-[24px] max-w-[897px] mx-auto">
                        {openings.map((job, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-[10px] w-full px-4 sm:px-[32px] py-4 sm:py-0 sm:h-[100px] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 cursor-pointer group shadow-[0_0_8px_2px_rgba(0,0,0,0.06)]"
                            >
                                {/* Role */}
                                <h3 className="font-space text-[18px] sm:text-[24px] font-bold text-[#001833] leading-normal sm:flex-1">
                                    {job.role}
                                </h3>

                                {/* Experience + Deadline – side by side on mobile, spaced on desktop */}
                                <div className="flex flex-row gap-6 sm:gap-0 sm:contents">
                                    {/* Experience */}
                                    <div className="flex flex-col sm:mr-[80px]">
                                        <span className={`${poppins.className} text-[13px] sm:text-[16px] font-bold text-[#D4D4D4] leading-normal`}>
                                            Experience
                                        </span>
                                        <span className="font-space text-[16px] sm:text-[22px] font-medium text-[#001833] leading-normal mt-[2px]">
                                            {job.experience}
                                        </span>
                                    </div>

                                    {/* Deadline */}
                                    <div className="flex flex-col sm:mr-[60px]">
                                        <span className={`${poppins.className} text-[13px] sm:text-[16px] font-bold text-[#D4D4D4] leading-normal`}>
                                            Deadline
                                        </span>
                                        <span className="font-space text-[16px] sm:text-[22px] font-medium text-[#001833] leading-normal mt-[2px]">
                                            {job.deadline}
                                        </span>
                                    </div>
                                </div>

                                {/* Arrow */}
                                <div className="hidden sm:block ml-auto">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="16" viewBox="0 0 25 16" fill="none">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M3.49692e-07 8C3.39389e-07 7.76429 0.0930368 7.53822 0.258643 7.37155C0.424249 7.20487 0.648859 7.11124 0.883061 7.11124L21.7109 7.11124L16.1529 1.51913C15.9871 1.35225 15.894 1.1259 15.894 0.889887C15.894 0.653874 15.9871 0.427528 16.1529 0.260641C16.3188 0.0937551 16.5437 3.57719e-07 16.7782 3.47469e-07C17.0126 3.37219e-07 17.2375 0.0937551 17.4034 0.260641L24.4678 7.37075C24.5501 7.45331 24.6153 7.55139 24.6598 7.65937C24.7044 7.76734 24.7273 7.8831 24.7273 8C24.7273 8.1169 24.7044 8.23266 24.6598 8.34063C24.6153 8.44861 24.5501 8.54669 24.4678 8.62924L17.4034 15.7394C17.2375 15.9062 17.0126 16 16.7782 16C16.5437 16 16.3188 15.9062 16.1529 15.7394C15.9871 15.5725 15.894 15.3461 15.894 15.1101C15.894 14.8741 15.9871 14.6478 16.1529 14.4809L21.7109 8.88876L0.883061 8.88876C0.648859 8.88876 0.424249 8.79513 0.258643 8.62845C0.0930368 8.46177 3.59996e-07 8.23572 3.49692e-07 8Z" fill="#D4D4D4" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </section>

        </div>
    );
}