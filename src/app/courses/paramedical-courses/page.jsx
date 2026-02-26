"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import CourseInfoCard from "@/components/CourseCard";
import SearchBar from "@/components/SearchBar";
import BreadCrumd from "@/components/BreadCrumd";
import HorizondalDashed from "@/components/HorizondalDashed";
import YellowCTA from "@/components/YellowCTA";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";

const paramedicalCourses = [
  {
    title: "B.Sc. in Operation Theatre and Anaesthesia Technology",
    buttonText: "Book Free B.Sc.OTT Counselling",
  },
  {
    title: "B.Sc. in Cardiopulmonary Perfusion Technology",
    buttonText: "Book Free B.Sc.CPPT Counselling",
  },
  {
    title: "B.Sc. Cardiac Technology",
    buttonText: "Book Free B.Sc.CT Counselling",
  },
  {
    title: "B.Sc. Physician Assistant",
    buttonText: "Book Free B.Sc.PA Counselling",
  },
  {
    title: "B.Sc. Radiography and Imaging Technology",
    buttonText: "Book Free B.Sc.RIT Counselling",
  },
  {
    title: "B.Sc. Optometry",
    buttonText: "Book Free B.Sc.OPTM Counselling",
  },
  {
    title: "B.Sc. Respiratory Therapy",
    buttonText: "Book Free B.Sc.RT Counselling",
  },
  {
    title: "B.Sc. Dialysis Technology",
    buttonText: "Book Free B.Sc.DT Counselling",
  },
];

export default function ParamedicalCoursesPage() {
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();

  // ─── Search state ────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const coursesSectionRef = useRef(null);

  const filteredCourses = searchQuery.trim()
    ? paramedicalCourses.filter((c) =>
        c.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : paramedicalCourses;

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      setTimeout(() => {
        coursesSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  };

  return (
    <div className="pt-23">
      {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
      <HorizondalDashed />

      {/* ================= TOP SECTION ================= */}
      <div className="pt-10 flex justify-center">
        <div className="w-full max-w-325 md:px-12">

          <div className="px-3 lg:px-0">
            <SearchBar
              placeholder="Search your Paramedical Course"
              onSearch={handleSearch}
              suggestions={paramedicalCourses.map((c) => c.title)}
            />
          </div>

          {/* BreadCrumb — hidden on mobile */}
          <div className="hidden md:block mt-10 px-3 lg:px-0">
            <BreadCrumd />
          </div>

          {/* Heading */}
          <div className="px-7 lg:px-0">
            <h1
              className="
                mt-6 md:mt-8
                mb-5 md:mb-8
                text-[20px] md:text-[24px] lg:text-[36px]
                font-semibold
                text-[#1F1753]
                leading-7 md:leading-8 lg:leading-11
              "
            >
              Paramedical Courses
            </h1>
          </div>
        </div>
      </div>

      {/* ================= COURSE CARDS ================= */}
      <div
        ref={coursesSectionRef}
        className="pb-10 lg:pb-30 px-3 lg:px-0 flex justify-center"
      >
        <div className="w-full max-w-325 flex flex-col gap-3 lg:gap-15">

          {/* Search result count */}
          {searchQuery.trim() && (
            <p className="text-[14px] text-[#8C8C8C] px-7 lg:px-0">
              {filteredCourses.length > 0
                ? `${filteredCourses.length} result${filteredCourses.length > 1 ? "s" : ""} for "${searchQuery}"`
                : `No courses found for "${searchQuery}"`}
            </p>
          )}

          {filteredCourses.length > 0 ? (
            filteredCourses.map((course, index) => (
              <CourseInfoCard
                key={index}
                title={course.title}
                items={[
                  { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
                  { icon: "/icons/degree.png",   label: "Degree",               value: "Under Graduate" },
                  { icon: "/icons/duration.png", label: "Duration",             value: "3 Years + 1 Year (Internship)" },
                  { icon: "/icons/tuition.png",  label: "Tuition Fee",          value: "-" },
                ]}
                buttonText={course.buttonText}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
              <p className="text-[18px] font-semibold text-[#1F1753]">No courses found</p>
              <p className="text-[14px] text-[#8C8C8C]">
                Try searching with different keywords like "B.Sc", "Cardiac", or "Dialysis".
              </p>
            </div>
          )}

        </div>
      </div>

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full bg-white flex justify-center pt-15 lg:pt-22.5 pb-20 lg:pb-30">
        <div className="w-full max-w-325 px-3 lg:px-0">

          <h2
            className="
              text-center
              text-[20px] md:text-[24px] lg:text-[36px]
              font-semibold
              text-[#1F1753]
              leading-7 md:leading-8 lg:leading-10
            "
          >
            Hear From Our Students
          </h2>

          <div
            className="
              mt-10 lg:mt-14
              mx-4 md:mx-0
              grid
              grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
              gap-3 lg:gap-8
            "
          >
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="relative mx-auto w-full max-w-75 sm:max-w-full rounded-2xl overflow-hidden"
                style={{ aspectRatio: "300 / 238.06" }}
              >
                <Image
                  src={`/students/video${num}.jpg`}
                  alt={`Student ${num}`}
                  fill
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-15 h-15 lg:w-17.5 lg:h-17.5 bg-white rounded-full flex items-center justify-center shadow-md">
                    <div className="w-0 h-0 border-l-14 lg:border-l-16 border-l-[#1F1753] border-y-[9px] lg:border-y-10 border-y-transparent ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HORIZONTAL DIVIDER ================= */}
      <HorizondalDashed />

      {/* ================= YELLOW CTA SECTION ================= */}
      <div className="px-full">
        <YellowCTA />
      </div>
    </div>
  );
}