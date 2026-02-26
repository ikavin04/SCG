"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import CourseInfoCard from "@/components/CourseCard";
import SearchBar from "@/components/SearchBar";
import BreadCrumd from "@/components/BreadCrumd";
import HorizondalDashed from "@/components/HorizondalDashed";
import YellowCTA from "@/components/YellowCTA";
import InputCard from "@/components/InputCard";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";

const pgCourses = [
  { title: "M.E.",     buttonText: "Book Free M.E. Counselling" },
  { title: "M.B.A",   buttonText: "Book Free M.B.A Counselling" },
  { title: "M.Sc.",   buttonText: "Book Free M.Sc. Counselling" },
  { title: "M.Com.",  buttonText: "Book Free M.Com. Counselling" },
  { title: "M.C.A",   buttonText: "Book Free M.C.A Counselling" },
  { title: "M.Phil",  buttonText: "Book Free M.Phil Counselling" },
];

export default function PGCoursesPage() {
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();

  // ─── Search state ────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const coursesSectionRef = useRef(null);

  const filteredCourses = searchQuery.trim()
    ? pgCourses.filter((c) =>
        c.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : pgCourses;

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
      <div className="pt-[40px] flex justify-center">
        <div className="w-full max-w-[1300px]">

          <div className="px-[12px] lg:px-0">
            <SearchBar
              placeholder="Search your PG Course"
              onSearch={handleSearch}
              suggestions={pgCourses.map((c) => c.title)}
            />
          </div>

          {/* BreadCrumb — hidden on mobile */}
          <div className="hidden md:block mt-[40px] px-[12px] lg:px-12">
            <BreadCrumd />
          </div>

          {/* Heading */}
          <div className="px-[28px] lg:px-12">
            <h1
              className="
                mt-[24px] md:mt-[32px]
                mb-[20px] md:mb-[32px]
                text-[20px] md:text-[24px] lg:text-[36px]
                font-semibold
                text-[#1F1753]
                leading-[28px] md:leading-[32px] lg:leading-[44px]
              "
            >
              PG Courses
            </h1>
          </div>

        </div>
      </div>

      {/* ================= COURSE CARDS ================= */}
      <div
        ref={coursesSectionRef}
        className="pb-[40px] lg:pb-[120px] px-[12px] lg:px-0 flex justify-center"
      >
        <div className="w-full max-w-[1300px] flex flex-col gap-[12px] lg:gap-[60px]">

          {/* Search result count */}
          {searchQuery.trim() && (
            <p className="text-[14px] text-[#8C8C8C] px-[28px] lg:px-12">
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
                  { icon: "/icons/degree.png",   label: "Degree",               value: "Post Graduate" },
                  { icon: "/icons/duration.png", label: "Duration",             value: "2 Years" },
                  { icon: "/icons/tuition.png",  label: "Tuition Fee",          value: "-" },
                ]}
                buttonText={course.buttonText}
                mobileButtonText="Let's Discuss"
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
              <p className="text-[18px] font-semibold text-[#1F1753]">No courses found</p>
              <p className="text-[14px] text-[#8C8C8C]">
                Try searching with different keywords like "M.E", "MBA", or "M.Sc".
              </p>
            </div>
          )}

        </div>
      </div>

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full flex justify-center pt-[60px] lg:pt-[90px] pb-[80px] lg:pb-[120px]">
        <div className="w-full max-w-[1300px] px-[12px] lg:px-0">

          <h2
            className="
              text-center
              text-[20px] md:text-[24px] lg:text-[36px]
              font-semibold
              text-[#1F1753]
              leading-[28px] md:leading-[32px] lg:leading-[40px]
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
              gap-[12px] lg:gap-[32px]
            "
          >
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="relative mx-auto w-full max-w-[300px] sm:max-w-full rounded-[16px] overflow-hidden"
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
                  <div className="w-[60px] h-[60px] lg:w-[70px] lg:h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                    <div className="w-0 h-0 border-l-[14px] lg:border-l-[16px] border-l-[#1F1753] border-y-[9px] lg:border-y-[10px] border-y-transparent ml-1" />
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