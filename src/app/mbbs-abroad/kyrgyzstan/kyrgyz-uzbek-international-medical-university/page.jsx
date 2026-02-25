"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import ExpertCounsellingCard from "@/components/ExpertCounsellingCard";
import HorizondalDashed from "@/components/HorizondalDashed";
import BreadCrumd from "@/components/BreadCrumd";
import YellowCTA from "@/components/YellowCTA";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";
import kuimgImg from "@/assets/university/kyrgyzstan/kyrgyzstan.png";

const whyFirstLine = "KUIMU provides undergraduate and postgraduate programs in medicine and related fields, attracting students from India and other countries. The program offers Medicine (MD equivalent to MBBS in India). The university is listed in the World Directory of Medical Schools (WDOMS) and is subject to NMC regulations for Indian students. Graduates are eligible to appear for licensing examinations subject to respective country regulations.";

const whyPoints = [
    "Recognized by WHO, NMC & eligible for FMGE/NExT for Indian graduates.",
    "English-medium MBBS program with no Kyrgyz language barrier.",
    "Multicultural environment with 500+ Indian students on campus.",
    "Affordable tuition fees and cost-effective living in Kyrgyzstan.",
];

export default function KUIMUPage() {
    const isToggle = useSelector((state)=>state.model)
    const dispatch = useDispatch()
    const leftColRef = useRef(null);
    const cardRef = useRef(null);
    const rightColRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;
        const leftCol = leftColRef.current;
        const rightCol = rightColRef.current;

        if (!card || !leftCol || !rightCol) return;

        const handleScroll = () => {
            if (!card || !leftCol || !rightCol) return;

            const cardHeight = card.offsetHeight;
            const leftColHeight = leftCol.offsetHeight;
            const maxTravel = leftColHeight - cardHeight;
            const rightColTop = rightCol.getBoundingClientRect().top;
            const stickyOffset = 140;

            let travel = -(rightColTop - stickyOffset);
            travel = Math.max(0, Math.min(travel, maxTravel));

            card.style.transform = `translateY(${travel}px)`;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="min-h-screen pt-23">
            {isToggle.value && <InputCard onClose={()=> dispatch(toggleModel())}/> }
            <HorizondalDashed />

            {/* BREADCRUMB - hidden on mobile */}
            <div className="hidden md:block px-4 pt-[60px] max-w-325 md:px-[40px] mx-auto">
                <div className="max-w-330 mx-auto">
                    <BreadCrumd />
                </div>
            </div>

            {/* ================= MAIN CONTENT ================= */}
            <div className="px-4 max-w-325 md:px-[40px] mx-auto">
                <div className="max-w-330 mx-auto pt-25 md:pt-10 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10">

                    {/* ================= LEFT SECTION ================= */}
                    <div className="px-3 md:px-0" ref={leftColRef}>

                        {/* RESPONSIVE IMAGE */}
                        <div className="relative w-[320px] h-59.75 md:w-full md:h-87.5 lg:h-100 rounded-xl overflow-hidden mx-auto md:mx-0">
                            <Image
                                src={kuimgImg}
                                alt="Kyrgyz-Uzbek International Medical University Campus"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* MAIN TITLE */}
                        <h1 className="mt-5 text-[18px] md:text-[28px] lg:text-[36px] font-bold text-[#1F1753] leading-6.5 md:leading-9 lg:leading-11">
                            Kyrgyz–Uzbek International Medical University
                        </h1>

                        {/* WHY SECTION */}
                        <h2 className="mt-6 text-[16px] md:text-[20px] lg:text-[22px] font-semibold text-black leading-6 md:leading-7">
                            Why Choose This University?
                        </h2>

                        {/* FIRST LINE — no bullet */}
                        <p className="mt-3 text-[14px] md:text-[16px] lg:text-[18px] text-[#6B6B6B] leading-5.5 md:leading-6.5 lg:leading-7.5">
                            {whyFirstLine}
                        </p>

                        {/* BULLET POINTS */}
                        <ul className="mt-1 space-y-1">
                            {whyPoints.map((point, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-1.5 text-[14px] md:text-[16px] lg:text-[18px] text-[#6B6B6B] leading-5.5 md:leading-6.5 lg:leading-7.5"
                                >
                                    <span className="shrink-0">•</span>
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>

                        {/* COURSE DETAILS */}
                        <div className="mt-7.5 space-y-6">
                            {[
                                { title: "Course Duration", text: "5 years of academic study + 1 year of clinical internship." },
                                { title: "Medium of Instruction", text: "Entirely English." },
                                { title: "Intake", text: "September intake is the primary intake. February/March intake subject to university confirmation." },
                                { title: "NEET Requirement", text: "Applicants must have 50% in 10th Std and +2 (Physics, Chemistry, Biology, English), be at least 17 years old, and qualify for NEET." },
                                { title: "Hostel & Facilities", text: "Modern hostels are available, separated by gender, with amenities like dining, laundry, and internet." },
                                { title: "Food", text: "Indian meal options are available. The university has a multicultural environment with over 500 Indian students." },
                            ].map((item, index) => (
                                <div key={index}>
                                    <h3 className="text-[16px] md:text-[20px] lg:text-[22px] font-semibold text-black leading-6 md:leading-7">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1.5 text-[14px] md:text-[16px] lg:text-[18px] text-[#6B6B6B] leading-5.5 md:leading-6.5 lg:leading-7.5">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* ================= RIGHT SECTION ================= */}
                    <div ref={rightColRef} className="hidden lg:block relative">
                        <div
                            ref={cardRef}
                            className="flex justify-end will-change-transform"
                            style={{ transform: "translateY(0px)" }}
                        >
                            <ExpertCounsellingCard />
                        </div>
                    </div>

                </div>
            </div>

            {/* ================= TESTIMONIAL SECTION ================= */}
            <section className="w-full flex justify-center pt-15 lg:pt-22.5 pb-20 lg:pb-30 max-w-325 md:px-[40px] mx-auto">
                <div className="w-full max-w-325 px-4">

                    <h2 className="text-center text-[20px] md:text-[24px] lg:text-[36px] font-semibold text-[#1F1753] leading-7 md:leading-8 lg:leading-10">
                        Hear From Our Students
                    </h2>

                    <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 place-items-center sm:place-items-stretch">
                        {[1, 2, 3].map((num) => (
                            <div
                                key={num}
                                className="relative w-75 h-59.5 sm:w-full sm:h-60 md:h-65 lg:w-full lg:h-74 rounded-2xl overflow-hidden"
                            >
                                <img src={`/students/video${num}.jpg`} alt={`Student ${num}`} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-15 h-15 lg:w-17.5 lg:h-17.5 bg-white rounded-full flex items-center justify-center shadow-md">
                                        <div className="w-0 h-0 border-l-14 lg:border-l-16 border-l-[#1F1753] border-y-[9px] lg:border-y-10 border-y-transparent ml-1"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ===== YELLOW CTA ===== */}
            <div className="px-full">
                <YellowCTA />
            </div>
        </div>
    );
}
