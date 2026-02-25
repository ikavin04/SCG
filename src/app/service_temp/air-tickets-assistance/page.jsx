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

const services = [
    {
        title: "Ticket booking assistance",
        description:
            "We can assist you during the purchase of your ticket, whether you prefer to buy one or more tickets for yourself and/or your companions.",
    },
    {
        title: "Travel advisory",
        description:
            "We will ensure that you are well prepared for your journey, especially if there are any travel restrictions or concerns.",
    },
    {
        title: "Travel rescheduling",
        description:
            "We provide relief in the event of flight cancellation, rescheduling or any other travel disruptions.",
    },
    {
        title: "Evacuation & repatriation",
        description:
            "Should you encounter a medical emergency during your travel, we will provide the necessary assistance to ensure your safety and security.",
    },
    {
        title: "Airport transfers",
        description:
            "We will ensure that you have a smooth journey from the airport to your destination campus.",
    },
    {
        title: "Pre-Departure Orientation",
        description:
            "Group sessions on what to pack, local culture, safety, part-time jobs norms, and document checklist.",
    },
];

export default function AirTicketsPage() {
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
                    <div className="w-full min-h-[502px] bg-[#ECECF2] border border-[#D9D9D9] rounded-[10px] relative overflow-hidden flex flex-col lg:flex-row">

                        {/* Content Container */}
                        <div className="px-6 lg:pl-[36px] lg:pr-4 py-10 lg:py-12 w-full lg:w-[600px] relative z-10">
                            <h1
                                className="text-[18px] lg:text-[36px] font-semibold text-[#1F1753] leading-[26px] lg:leading-[48px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Book Air Tickets and Fly with Confidence
                            </h1>

                            <p
                                className="mt-4 lg:mt-6 text-[16px] lg:text-[20px] text-[#1F1753] leading-[22px] lg:leading-[26px] font-semibold max-w-[480px]"
                                style={{ fontFamily: "Space Grotesk, sans-serif" }}
                            >
                                Get the best deals on your flights to Russia, Georgia, Vietnam, Uzbekistan, Kyrgyzstan.
                            </p>

                            <div className="mt-6 lg:mt-10 hidden lg:block">
                                <SecondaryButton
                                    text="Get Your Tickets"
                                    className="w-[270px] h-[60px]"
                                />
                            </div>
                            <div className="mt-6 lg:hidden">
                                <SecondaryButton
                                    text="Get Your Tickets"
                                    size="medium"
                                    className="w-full"
                                />
                            </div>
                        </div>

                        {/* Image - mobile */}
                        <div className="relative w-full h-[260px] lg:hidden">
                            <Image
                                src="/service/airticketservice.png"
                                alt="Air Ticket"
                                fill
                                className="object-contain"
                            />
                        </div>

                        {/* Image - desktop */}
                        <div className="hidden lg:block absolute top-[26px] bottom-[26px] right-0 left-[650px]">
                            <Image
                                src="/service/airticketservice.png"
                                alt="Air Ticket"
                                fill
                                className="object-contain object-center"
                            />
                        </div>
                    </div>
                </div>

                {/* --- OUR SERVICES SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 mt-[60px] lg:mt-[80px]">
                    <h2
                        className="text-[#1F1753] text-[20px] lg:text-[24px] font-bold leading-normal mb-[32px] lg:mb-[40px]"
                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                        Our Services
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px]">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-start gap-[14px] lg:gap-[16px] w-full p-6 lg:pt-[32px] lg:pr-[24px] lg:pb-[32px] lg:pl-[24px] rounded-[10px] bg-[#C2C3DB]"
                            >
                                <h3
                                    className="text-[#1F1753] text-[17px] lg:text-[20px] font-bold leading-normal m-0"
                                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                                >
                                    {service.title}
                                </h3>
                                <p className={`${poppins.className} text-black text-[14px] lg:text-[16px] font-normal leading-normal m-0`}>
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- HEAR FROM OUR STUDENTS SECTION --- */}
                <div className="w-full max-w-[1200px] px-[28px] lg:px-0 mt-[80px] lg:mt-[120px] pb-20">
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
