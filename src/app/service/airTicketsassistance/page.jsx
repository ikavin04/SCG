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
                            Book Air Tickets and Fly with Confidence
                        </h1>

                        <p
                            className="text-[#1F1753] text-[20px] font-medium leading-normal max-w-[375px] mb-[44px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            Get the best deals on your flights to Russia, Georgia, Vietnam, Uzbekistan, Kyrgyzstan.
                        </p>

                        <SecondaryButton text="Get Your Tickets" size="large" />
                    </div>

                    {/* Image Container */}
                    <div className="absolute top-[26px] bottom-[26px] right-0 left-[650px]">
                        <Image
                            src="/service/airticketservice.png"
                            alt="Air Ticket"
                            fill
                            className="object-contain object-center"
                        />
                    </div>
                </div>

                {/* --- OUR SERVICES SECTION --- */}
                <div className="w-full flex flex-col items-center mt-[80px]">
                    <div className="w-full max-w-[1200px]">
                        <h2
                            className="text-[#1F1753] text-[24px] font-bold leading-normal mb-[40px]"
                            style={{ fontFamily: "Space Grotesk, sans-serif" }}
                        >
                            Our Services
                        </h2>

                        <div className="flex flex-wrap gap-[20px]">
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    className="inline-flex flex-col items-start gap-[16px] w-[380px] h-[250px] pt-[32px] pr-[24px] pb-[32px] pl-[24px] box-border rounded-[10px] bg-[#C2C3DB]"
                                >
                                    <h3
                                        className="text-[#1F1753] text-[20px] font-bold leading-normal m-0"
                                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                                    >
                                        {service.title}
                                    </h3>
                                    <p className={`${poppins.className} text-black text-[16px] font-normal leading-normal m-0`}>
                                        {service.description}
                                    </p>
                                </div>
                            ))}
                        </div>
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
