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

const medicalCourses = [
  {
    title: "Bachelor of Medicine and Bachelor of Surgery (MBBS)",
    duration: "4.5 Years + 1 Year (Internship)",
    tuition: "7–25 lakh/yr",
    buttonText: "Book Free MBBS Counselling",
  },
  {
    title: "Bachelor of Dental Surgery (BDS)",
    duration: "4 Years + 1 Year (Internship)",
    tuition: "2–10 lakh/yr",
    buttonText: "Book Free BDS Counselling",
  },
  {
    title: "Bachelor of Ayurvedic Medicine and Surgery (BAMS)",
    duration: "5.5 Years + 1 Year (Internship)",
    tuition: "2–8 lakh/yr",
    buttonText: "Book Free BAMS Counselling",
  },
  {
    title: "Bachelor of Pharmacy (B.Pharm)",
    duration: "4 Years",
    tuition: "80,000 – 2 lakh/yr",
    buttonText: "Book Free BPharm Counselling",
  },
  {
    title: "Bachelor of Homeopathic Medicine and Surgery (BHMS)",
    duration: "4.5 Years + 1 Year (Internship)",
    tuition: "7–25 lakh/yr",
    buttonText: "Book Free BHMS Counselling",
  },
  {
    title: "Bachelor of Medical Laboratory Technology (BMLT)",
    duration: "3 Years",
    tuition: "40,000–1.5 lakh/yr",
    buttonText: "Book Free MLT Counselling",
  },
  {
    title: "Bachelor of Physiotherapy (BPT)",
    duration: "4 Years + 6 Months (Internship)",
    tuition: "50,000–2.5 lakh/yr",
    buttonText: "Book Free BPT Counselling",
  },
  {
    title: "Bachelor of Veterinary Science & Animal Husbandry (B.V.Sc & A.H)",
    duration: "4.5 Years + 1 Year (Internship)",
    tuition: "30,000–2.5 lakh/yr",
    buttonText: "Book Free B.V.sc.&AH Counselling",
  },
  {
    title: "Bachelor of Optometry (B.Optom)",
    duration: "3 Years + 1 Year (Internship)",
    tuition: "1–2.5 lakh/yr",
    buttonText: "Book Free B.Optom Counselling",
  },
  {
    title: "Bachelor of Nursing (B.Sc Nursing)",
    duration: "4 Years + 6 Months (Internship)",
    tuition: "1–2.5 lakh/yr",
    buttonText: "Book Free B.Nursing Counselling",
  },
];

export default function MedicalCoursesPage() {
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();

  // ─── Search state ────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const coursesSectionRef = useRef(null);

  // Filter courses based on the active search query
  const filteredCourses = searchQuery.trim()
    ? medicalCourses.filter((c) =>
        c.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : medicalCourses;

  // When user submits a search, update state and scroll to results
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
        <div className="w-full max-w-325">
          <div className="px-3 lg:px-0">
            <SearchBar
              placeholder="Search your Medical Course"
              onSearch={handleSearch}
              suggestions={medicalCourses.map((c) => c.title)}
            />
          </div>

          <div className="hidden md:block mt-10 px-3 lg:px-12">
            <BreadCrumd />
          </div>

          <div className="px-7 lg:px-12">
            <h1
              className="
                mt-6 md:mt-8
                mb-5 md:mb-8
                text-[20px] md:text-[24px] lg:text-[36px]
                font-semibold text-[#1F1753]
                leading-7 md:leading-8 lg:leading-11
              "
            >
              Medical Courses
            </h1>
          </div>
        </div>
      </div>

      {/* ================= COURSE CARDS ================= */}
      <div
        ref={coursesSectionRef}
        className="pb-10 lg:pb-20 px-3 lg:px-0 flex justify-center"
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
                  {
                    icon: "/icons/calendar.png",
                    label: "Application Deadline",
                    value: "Rolling",
                  },
                  {
                    icon: "/icons/degree.png",
                    label: "Degree",
                    value: "Under Graduate",
                  },
                  {
                    icon: "/icons/duration.png",
                    label: "Duration",
                    value: course.duration,
                  },
                  {
                    icon: "/icons/tuition.png",
                    label: "Tuition Fee",
                    value: course.tuition,
                    note: "Subject to change",
                  },
                ]}
                buttonText={course.buttonText}
                mobileButtonText="Let's Discuss"
              />
            ))
          ) : (
            // Empty state
            <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
              <p className="text-[18px] font-semibold text-[#1F1753]">No courses found</p>
              <p className="text-[14px] text-[#8C8C8C]">
                Try searching with different keywords like "MBBS", "Nursing", or "Pharmacy".
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full flex justify-center pt-15 lg:pt-22.5 pb-20 lg:pb-30">
        <div className="w-full max-w-325 px-3 lg:px-0">

          <h2
            className="
              text-center
              text-[20px]
              md:text-[24px]
              lg:text-[36px]
              font-semibold
              text-[#1F1753]
              leading-7
              md:leading-8 
              lg:leading-10
            "
          >
            Hear From Our Students
          </h2>

          <div
            className="
              mt-10 lg:mt-14
              grid
              mx-4 md:mx-0
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-6 lg:gap-8
            "
          >
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="
                  relative
                  w-full
                  h-55
                  sm:h-60
                  md:h-65
                  lg:h-74
                  rounded-2xl
                  overflow-hidden
                "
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
      <div className="w-full">
        <YellowCTA />
      </div>
    </div>
  );
}