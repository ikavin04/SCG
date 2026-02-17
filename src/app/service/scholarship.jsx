"use client";

import React from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";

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

const ScholarshipProgram = () => {
    return (
        <div className="w-full flex flex-col items-center" style={{ overflowX: "clip" }}>
            {/* --- BREADCRUMB SECTION --- */}
            <div 
                className="w-full max-w-[1200px] flex items-center"
                style={{
                    marginLeft: "auto",
                    marginRight: "auto",
                    paddingTop: "40px",
                    paddingBottom: "24px",
                    gap: "12px",
                }}
            >
                {/* TODO: Add Link to redirect to Home page */}
                <span
                    className={`${poppins.className}`}
                    style={{ 
                        color: "#9A9A9A",
                        fontSize: "18px",
                        fontWeight: "400",
                        lineHeight: "100%",
                        cursor: "pointer",
                    }}
                >
                    Home
                </span>

                <Image
                    src="/Vector.png"
                    alt="separator"
                    width={6}
                    height={10}
                />

                <span
                    className={`${poppins.className}`}
                    style={{ 
                        color: "#1F1753",
                        fontSize: "18px",
                        fontWeight: "700",
                        lineHeight: "100%",
                    }}
                >
                    Scholarship Program
                </span>
            </div>

            {/* --- HERO SECTION --- */}
            <div
                className="relative mx-auto"
                style={{
                    width: "1200px",
                    height: "502px",
                    borderRadius: "10px",
                    background: "var(--Primary-P-50, #E7E7F0)",
                    marginTop: "24px",
                    overflow: "hidden",
                }}
            >

                {/* Content Container */}
                <div className="absolute z-10" style={{ top: "60px", left: "40px" }}>
                    {/* Heading */}
                    <h1
                        style={{
                            color: "var(--Primary-P-900-Base, #1F1753)",
                            fontFamily: "Space Grotesk",
                            fontSize: "36px",
                            fontStyle: "normal",
                            fontWeight: 700,
                            lineHeight: "normal",
                            marginBottom: "20px",
                        }}
                    >
                        Scholarship Program for Excellence
                    </h1>

                    {/* Description Text */}
                    <p
                        style={{
                            color: "var(--Primary-P-900-Base, #1F1753)",
                            fontFamily: "Space Grotesk",
                            fontSize: "20px",
                            fontStyle: "normal",
                            fontWeight: 500,
                            lineHeight: "normal",
                            maxWidth: "465px",
                            marginBottom: "44px",
                        }}
                    >
                        Make the most of scholarship opportunities to further your education in a country abroad
                    </p>

                    {/* Button - On click: Open overlay → Input card */}
                    <button
                        className={`transition-colors duration-300 ${poppins.className}`}
                        style={{
                            width: "224px",
                            height: "60px",
                            display: "inline-flex",
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundColor: "#FFFFFF",
                            borderRadius: "5px",
                            borderWidth: "2px",
                            borderStyle: "solid",
                            borderColor: "var(--Secondary-S-300-BASE, #7C9FD4)",
                            color: "var(--Secondary-S-300-BASE, #7C9FD4)",
                            fontSize: "16px",
                            fontWeight: "700",
                            fontStyle: "normal",
                            lineHeight: "normal",
                            cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "var(--Primary-P-900-Base, #1F1753)";
                            e.currentTarget.style.color = "#FFFFFF";
                            e.currentTarget.style.borderColor = "var(--Primary-P-900-Base, #1F1753)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "#FFFFFF";
                            e.currentTarget.style.color = "var(--Secondary-S-300-BASE, #7C9FD4)";
                            e.currentTarget.style.borderColor = "var(--Secondary-S-300-BASE, #7C9FD4)";
                        }}
                    >
                        Check Your Eligibility
                    </button>
                </div>

                {/* Image Container */}
                <div 
                    className="absolute" 
                    style={{ 
                        left: "637px", 
                        bottom: "13px", 
                        width: "653px", 
                        height: "475px",
                    }}
                >
                    <Image
                        src="/scholarship_hand.png"
                        alt="Scholarship Hand with Graduation Cap"
                        width={653}
                        height={475}
                        style={{ width: "653px", height: "475px", objectFit: "contain" }}
                    />
                </div>
            </div>

            {/* --- HOW IT WORKS SECTION --- */}
            <div className="w-full flex flex-col items-center pb-20 mt-[80px]">
                <div className="w-full max-w-[1200px] pl-4 md:pl-0">
                    {/* Section Heading */}
                    <h2
                        className="font-bold text-[#1F1753]"
                        style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            fontSize: "24px",
                            fontWeight: 700,
                            lineHeight: "100%",
                            width: "164px",
                            height: "31px",
                            marginBottom: "40px",
                        }}
                    >
                        How it Works?
                    </h2>

                    {/* Grid Container */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px]">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="border border-[#EDEDED] rounded-[10px] bg-white relative"
                                style={{
                                    width: "590px",
                                    height: "250px",
                                }}
                            >
                                <div
                                    className="w-full h-full flex flex-col"
                                    style={{
                                        padding: "40px 184px 40px 24px",
                                        justifyContent: "flex-start",
                                        alignItems: "flex-start",
                                        gap: "24px",
                                    }}
                                >
                                    {/* Step Heading */}
                                    <h3
                                        className="font-bold text-[#1F1753]"
                                        style={{
                                            fontFamily: "Space Grotesk, sans-serif",
                                            fontSize: "20px",
                                            fontWeight: 700,
                                            lineHeight: "100%",
                                            margin: 0,
                                        }}
                                    >
                                        {step.title}
                                    </h3>

                                    {/* Step Content */}
                                    <p
                                        className={`font-normal text-black ${poppins.className}`}
                                        style={{
                                            fontSize: "16px",
                                            fontWeight: 400,
                                            lineHeight: "150%",
                                            margin: 0,
                                        }}
                                    >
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
                    <div
                        style={{
                            width: "590px",
                            height: "831px",
                            borderRadius: "10px",
                            overflow: "hidden",
                            flexShrink: 0,
                        }}
                    >
                        <Image
                            src="/Frame 362.png"
                            alt="Student in Graduation Gown"
                            width={590}
                            height={831}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Content Container */}
                    <div className="flex flex-col" style={{ flex: 1 }}>
                        {/* Main Heading */}
                        <h2
                            style={{
                                color: "var(--Primary-P-900-Base, #1F1753)",
                                fontFamily: "Space Grotesk",
                                fontSize: "36px",
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "normal",
                                marginBottom: "24px",
                            }}
                        >
                            Students Choice Global Scholarship Program
                        </h2>

                        {/* Subtitle */}
                        <p
                            style={{
                                color: "var(--Primary-P-900-Base, #1F1753)",
                                fontFamily: "Space Grotesk",
                                fontSize: "22px",
                                fontStyle: "normal",
                                fontWeight: 500,
                                lineHeight: "normal",
                                marginBottom: "20px",
                            }}
                        >
                            Students Choice Global is privileged and honored to sponsor the Scholarship program.
                        </p>

                        {/* Description */}
                        <p
                            className={poppins.className}
                            style={{
                                color: "#000000",
                                fontFamily: "Poppins",
                                fontSize: "16px",
                                fontStyle: "normal",
                                fontWeight: 400,
                                lineHeight: "normal",
                                marginBottom: "32px",
                            }}
                        >
                            Our Scholarship program offers genuine opportunities to deserving study abroad aspirants to not only cover a substantial part of their tuition fee for their respective programs at reputed Universities and Colleges, and also takes care of the expenses related to accommodation for the duration of the studies.
                        </p>

                        {/* Eligibility Section */}
                        <h3
                            style={{
                                color: "var(--Primary-P-900-Base, #1F1753)",
                                fontFamily: "Space Grotesk",
                                fontSize: "24px",
                                fontStyle: "normal",
                                fontWeight: 700,
                                lineHeight: "normal",
                                marginBottom: "20px",
                            }}
                        >
                            To be eligible, the candidate should
                        </h3>

                        {/* Eligibility List */}
                        <ul
                            className={poppins.className}
                            style={{
                                width: "600px",
                                marginBottom: "32px",
                                paddingLeft: "20px",
                                color: "#000000",
                                fontFamily: "Poppins",
                                fontSize: "16px",
                                fontStyle: "normal",
                                fontWeight: 400,
                                lineHeight: "normal",
                            }}
                        >
                            {eligibilityCriteria.map((criteria, index) => (
                                <li
                                    key={index}
                                    style={{
                                        listStyleType: "disc",
                                    }}
                                >
                                    {criteria}
                                </li>
                            ))}
                        </ul>

                        {/* Button - On click: Open overlay → Input card */}
                        <button
                            className={`transition-colors duration-300 ${poppins.className}`}
                            style={{
                                width: "220px",
                                height: "60px",
                                display: "inline-flex",
                                justifyContent: "center",
                                alignItems: "center",
                                backgroundColor: "#FFFFFF",
                                borderRadius: "5px",
                                borderWidth: "2px",
                                borderStyle: "solid",
                                borderColor: "var(--Secondary-S-300-BASE, #7C9FD4)",
                                color: "var(--Secondary-S-300-BASE, #7C9FD4)",
                                fontSize: "16px",
                                fontWeight: "700",
                                fontStyle: "normal",
                                lineHeight: "normal",
                                cursor: "pointer",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "var(--Primary-P-900-Base, #1F1753)";
                                e.currentTarget.style.color = "#FFFFFF";
                                e.currentTarget.style.borderColor = "var(--Primary-P-900-Base, #1F1753)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "#FFFFFF";
                                e.currentTarget.style.color = "var(--Secondary-S-300-BASE, #7C9FD4)";
                                e.currentTarget.style.borderColor = "var(--Secondary-S-300-BASE, #7C9FD4)";
                            }}
                        >
                            Check Your Eligibility
                        </button>
                    </div>
                </div>
            </div>

            {/* --- HEAR FROM OUR STUDENTS SECTION --- */}
            <div className="w-full flex flex-col items-center pb-20 mt-[120px]">
                <div className="w-full max-w-[1200px]">
                    {/* Section Heading */}
                    <h2
                        style={{
                            color: "var(--Primary-P-900-Base, #1F1753)",
                            fontFamily: "Space Grotesk, sans-serif",
                            fontSize: "36px",
                            fontStyle: "normal",
                            fontWeight: 700,
                            lineHeight: "normal",
                            textAlign: "center",
                            marginBottom: "40px",
                        }}
                    >
                        Hear From Our Students
                    </h2>

                    {/* Video Cards Container */}
                    <div
                        style={{
                            display: "flex",
                            width: "100%",
                            padding: "80px 0",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                gap: "20px",
                                justifyContent: "center",
                                paddingLeft: "40px",
                                paddingRight: "40px",
                            }}
                        >
                            {/* Video Card 1 */}
                            <div
                                style={{
                                    display: "flex",
                                    width: "373px",
                                    height: "296px",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    borderRadius: "10px",
                                    background: "linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), url('/Frame 315.png') lightgray 50% / cover no-repeat",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    cursor: "pointer",
                                }}
                            >
                                {/* Play Button */}
                                <Image
                                    src="/play_circle.png"
                                    alt="Play"
                                    width={60}
                                    height={60}
                                    style={{
                                        cursor: "pointer",
                                    }}
                                />
                            </div>

                            {/* Video Card 2 */}
                            <div
                                style={{
                                    display: "flex",
                                    width: "373px",
                                    height: "296px",
                                    borderRadius: "10px",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    background: "linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), url('/Frame 317.png') lightgray 50% / cover no-repeat",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            >
                                {/* Play Button */}
                                <Image
                                    src="/play_circle.png"
                                    alt="Play"
                                    width={60}
                                    height={60}
                                    style={{
                                        cursor: "pointer",
                                    }}
                                />
                            </div>

                            {/* Video Card 3 */}
                            <div
                                style={{
                                    display: "flex",
                                    width: "373px",
                                    height: "296px",
                                    borderRadius: "10px",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    background: "linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), url('/Frame 318.png') lightgray 50% / cover no-repeat",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            >
                                {/* Play Button */}
                                <Image
                                    src="/play_circle.png"
                                    alt="Play"
                                    width={60}
                                    height={60}
                                    style={{
                                        cursor: "pointer",
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScholarshipProgram;


