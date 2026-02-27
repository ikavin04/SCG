"use client";
import IndiaAbroadToggle from "./IndiaAbroadToggle";
import SecondaryButton from "./SecondaryButton";
import { poppins } from "@/app/font";
import areoplane from "@/assets/plane.gif";
import Image from "next/image";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function TimeLine() {
  const [location, setLocation] = useState("india");

  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const planeRef = useRef(null);
  const lineWrapperRef = useRef(null);
  const dotWrapperRef = useRef(null);
  const dotsRef = useRef([]);
  dotsRef.current = [];

  const addToDotsRef = (el) => {
    if (el && !dotsRef.current.includes(el)) {
      dotsRef.current.push(el);
    }
  };
useEffect(() => {
  const PROXIMITY_THRESHOLD = 120;

  const checkPlaneNearDots = () => {
    if (!planeRef.current) return;

    const planeRect = planeRef.current.getBoundingClientRect();
    const planeCenterY = planeRect.top + planeRect.height / 2;

    dotsRef.current.forEach((dot) => {
      if (!dot) return;
      const dotRect = dot.getBoundingClientRect();
      const dotCenterY = dotRect.top + dotRect.height / 2;
      const distance = Math.abs(planeCenterY - dotCenterY);

      const dotIsAboveOrAtPlane =
        dotCenterY <= planeCenterY + PROXIMITY_THRESHOLD;

      if (dotIsAboveOrAtPlane) {
        if (distance < PROXIMITY_THRESHOLD) {
          const progress = 1.5 - distance / PROXIMITY_THRESHOLD;
          gsap.to(dot, {
            scale: progress,
            opacity: progress,
            duration: 0.1,
            overwrite: "auto",
          });
        } else {
          gsap.to(dot, {
            scale: 1,
            opacity: 1,
            duration: 0.1,
            overwrite: "auto",
          });
        }
      } else {
        gsap.to(dot, {
          scale: 0,
          opacity: 0,
          duration: 0.1,
          overwrite: "auto",
        });
      }
    });
  };

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
        end: () => `+=${containerRef.current.offsetHeight}`,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: () => checkPlaneNearDots(),
      },
    });

    tl.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top center",
        ease: "none",
      },
    );

    tl.to(
      planeRef.current,
      {
        y: () =>
          lineWrapperRef.current.offsetHeight -
          planeRef.current.offsetHeight / 2,
        ease: "none",
      },
      0,
    );

    // ❌ REMOVED the individual dot fromTo scroll animations
    // They were conflicting with checkPlaneNearDots causing the blink

  }, containerRef);

  return () => ctx.revert();
}, [location]);
  const india = [
    {
      steps: "Discussion",
      title: "Get 1-on-1 Counselling from our experts",
      discription:
        "Let’s discuss about your vision on your Course & University",
      btnTxt: "Let’s discuss",
    },
    {
      steps: "Matchmaking",
      title: "Find your ideal university and course",
      discription:
        "Share your academic profile to receive tailored university and course recommendations.",
      btnTxt: "Get Your Matches",
    },
    {
      steps: "Expert Guidance & Application Support",
      title: "Personalized counseling and seamless application process",
      discription:
        "Connect with mentors for advice on university selection and application strategies. They'll assist in organizing and submitting required documents.",
      btnTxt: "Talk to an expert",
    },
    {
      steps: "Admission Process",
      title: "Personalized counseling and seamless application process",
      discription:
        "From entrance guidance and document preparation to counselling rounds and seat confirmation, receive end‑to‑end help to join the best‑fit college.",
      btnTxt: "Talk to an expert",
    },
  ];
  const abroad = [
    {
      steps: "Discussion",
      title: "Discuss about your idea on Courses & University",
      discription:
        "Let’s discuss about your vision on your Course & University",
      btnTxt: "Let’s discuss",
    },
    {
      steps: "Matchmaking",
      title: "Find your ideal university and course",
      discription:
        "Share your academic profile to receive tailored university and course recommendations.",
      btnTxt: "Get Your Matches",
    },
    {
      steps: "Expert Guidance & Application Support",
      title: "Personalized counseling and seamless application process",
      discription:
        "Connect with mentors for advice on university selection and application strategies. They'll assist in organizing and submitting required documents.",
      btnTxt: "Talk to an expert",
    },
    {
      steps: "Visa, Accommodation & Travel Arrangements",
      title: "Navigate visas, secure housing, and plan your journey",
      discription:
        "Apply for your student visa, arrange accommodation, and book your flights to align with your program's start date.",
      btnTxt: "Get Visa Assistance",
    },
    {
      steps: "Pre-Departure Preparation & Orientation",
      title: "Prepare for your new academic journey",
      discription:
        "Attend pre-departure orientations to familiarize yourself with your destination's cultural and academic environment. Participate in university orientation programs upon arrival.",
      btnTxt: "Begin Your Journey",
    },
    {
      steps: "Complete Settlement Assistance",
      title: "Settle with guided support",
      discription:
        "Land & get full support with guided university registration, hostel allotment, SIM and bank setup, plus we help buying all essential accessories for student life.",
      btnTxt: "Get Settlement Support",
    },
  ];

  const newLocation = location === "india" ? india : abroad;

  return (
    <>
      <section className="w-full py-10 md:pt-15 md:pb-30 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        {/* heading  */}
        <div className="text-center px-1.5 md:px-0">
          <h1 className="text-[24px]  leading-normal md:text-[36px] font-bold text-[#1F1753] md:leading-21">
            Step-by-Step guide to select your Course & University
          </h1>
          {/* button toggle */}
          <IndiaAbroadToggle value={location} onChange={setLocation} />
        </div>
        <div className="mx-6 md:mx-46.5">
          <h1 className="text-[18px] text-center md:text-start md:text-[22px] text-[#1F1753] font-medium mt-7.5 md:mt-16">
            From university selection to admission procss
          </h1>

          {/* wrapper bar component */}
          <div ref={containerRef} className="relative mt-9 md:mt-15">
            {/* vertical line */}
            {/* areoplane gif */}

            <Image
              ref={planeRef}
              src={areoplane}
              alt="loading"
              className="absolute -rotate-223 size-7 md:size-15 left-11  md:left-15.5 z-10 md:top-3"
            />
            <div
              ref={lineWrapperRef}
              className={`absolute md:left-22.5 top-3 left-14.25
  ${location === "india" ? "h-[77%]" : "h-[85%]"}
  md:top-2
  ${location === "india" ? "md:h-[82%]" : "md:h-[88.5%]"}
  w-0.5 z-0`}
            >
              {/* Gray base line */}
              <div className="absolute inset-0 bg-gray-200 " />

              {/* Blue animated progress */}
              <div
                ref={lineRef}
                className="absolute inset-0 bg-[#7899CF] origin-top scale-y-0"
              />
            </div>
            <div className="space-y-16  md:space-y-36">
              {newLocation.map((value, i) => (
                <div key={i} className="flex items-start gap-5.5">
                  {/* Step label */}
                  <div className="text-[10px] md:w-20 md:text-[20px] text-[#737373]">
                    Step {i + 1}
                  </div>

                  {/* Dot */}
                  <div
                    className={`relative z-0 mt-2 w-2.5 h-2.5 md:h-4 md:w-4 md:-left-5 rounded-full bg-[#7899CF] ${i === 0 ? "left-0.25" : ""}`}
                    ref={dotWrapperRef}
                  >
                    {/* Gray base Dot */}
                    <div className="absolute inset-0 bg-gray-200 rounded-full " />

                    {/* Blue animated Dot */}
                    <div
                      ref={addToDotsRef}
                      className="absolute inset-0 bg-[#7899CF] rounded-full scale-0"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h1 className="text-[16px] md:text-[20px] text-[#7899CF] font-semibold mt-2.5">
                      {value.steps}
                    </h1>

                    <h1 className="text-[16px] md:text-[24px] text-[#1F1753] font-semibold mt-3 md:mt-10">
                      {value.title}
                    </h1>

                    <p
                      className={`text-[13px] md:text-[18px] text-[#9C9C9C] mt-1 md:mt-4 ${poppins.className} font-light`}
                    >
                      {value.discription}
                    </p>

                    <SecondaryButton
                      text={value.btnTxt}
                      className={`mt-5 w-30 h-10 text-[12px] md:text-[16px]  md:w-55 md:h-15 font-semibold ${poppins.className}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TimeLine;
