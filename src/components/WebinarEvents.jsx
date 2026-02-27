"use client";
import React, { useEffect, useRef, useState } from "react";
import EventsCard from "./EventsCard";
import img from "@/assets/events/evnt.png";
import img2 from "@/assets/blog/blogImg.png";
import img3 from "@/assets/blog/Img.jpg";
import HeadingComponent from "./HeadingComponent";

function WebinarEvents() {
  const arr = [
    {
      source: img,
      tittle: "Students Choice Global Visa Fair",
      discription:
        "Join our exclusive Study Visa Fair to explore global universities, visa guidance, scholarships, education loans, and career counseling.",
      timings: "Feb 10, 2026 | 11am - 2pm | Coimbatore",
    },
    {
      source: img2,
      tittle: "Students Choice Global Visa Fair",
      discription:
        "Join our exclusive Study Visa Fair to explore global universities, visa guidance, scholarships, education loans, and career counseling.",
      timings: "Feb 10, 2026 | 11am - 2pm | Coimbatore",
    },
    {
      source: img3,
      tittle: "Students Choice Global Visa Fair",
      discription:
        "Join our exclusive Study Visa Fair to explore global universities, visa guidance, scholarships, education loans, and career counseling.",
      timings: "Feb 10, 2026 | 11am - 2pm | Coimbatore",
    },
  ];

  const [current, setCurrent] = useState(0);

  const intervalRef = useRef(null);

  const startSlider = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev >= arr.length - 1 ? 0 : prev + 1));
    }, 5000);
  };

  const stopSlider = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startSlider();
    return () => stopSlider(); // cleanup on unmount
  }, []);
  return (
    <section className="w-full py-6 md:pt-30 md:pb-16 max-w-360 2xl:mx-auto md:px-10 px-2.75">
      <div className="md:pb-0 pb-10">
        <HeadingComponent text="Events" className="w-60 md:w-69.25" />
      </div>
      {/* VIEWPORT */}
      <div
        className="relative overflow-hidden md:mx-20 mx-4"
        onMouseEnter={stopSlider}
        onMouseLeave={startSlider}
      >
        {/* SLIDER TRACK */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {arr.map((value, index) => (
            <div key={index} className="w-full shrink-0">
              <EventsCard
                source={value.source}
                tittle={value.tittle}
                discription={value.discription}
                timings={value.timings}
              />
            </div>
          ))}
        </div>
      </div>

      {/* CONTROLS */}
      <div className="flex justify-center gap-1 md:mx-20 mx-4 ">
        {arr?.map((value, index) => (
          <div
            onClick={() => {
              setCurrent(index);
            }}
            key={index}
            className={` cursor-pointer  ${
              index === current
                ? "bg-[#1F1753]  w-5.5 h-2 rounded-2xl "
                : "bg-[#BBBBBB] w-2 h-2 rounded-full"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
}

export default WebinarEvents;
