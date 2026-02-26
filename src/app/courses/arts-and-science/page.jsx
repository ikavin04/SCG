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

const artsAndScienceCourses = [
  { title: "B.A. Defence" },
  { title: "B.A. Criminology" },
  { title: "B.A. Political Science" },
  { title: "B.A. English Literature" },
  { title: "B.Sc. Psychology" },
  { title: "B.Sc. Computer Science with AI & DS" },
  { title: "B.Sc. Computer Science (Graphic and Creative Design)" },
  { title: "B.Sc. Computer Science" },
  { title: "B.Sc. Information Technology" },
  { title: "B.Sc. Computer Technology" },
  { title: "B.Sc. Catering Science and Hotel Management" },
  { title: "B.Sc. Costume Design and Fashion" },
  { title: "B.Sc. Mathematics (CA)" },
  { title: "B.Sc. Physics" },
  { title: "B.Sc. Chemistry" },
  { title: "B.Sc. Forensic Science" },
  { title: "B.Com. Digital Marketing and Data Mining" },
  { title: "B.Com. E-Commerce and Data Science" },
  { title: "B.Com. Corporate Secretaryship" },
  { title: "B.Com / B.Com. Finance / B.Com. PA" },
  { title: "B.Com. CA / B.Com. IT" },
  { title: "BCA / BBA / BBA (CA)" },
];

// Map titles to their button text
const buttonTextMap = {
  "B.A. Defence":                                          "Book Free B.A.(Defence) Counselling",
  "B.A. Criminology":                                      "Book Free B.A.(Criminology) Counselling",
  "B.A. Political Science":                                "Book Free B.A.(Pol. Sci.) Counselling",
  "B.A. English Literature":                               "Book Free B.A.(English Lit.) Counselling",
  "B.Sc. Psychology":                                      "Book Free B.Sc.(Psychology) Counselling",
  "B.Sc. Computer Science with AI & DS":                   "Book Free B.Sc.(CS AI & DS) Counselling",
  "B.Sc. Computer Science (Graphic and Creative Design)":  "Book Free B.Sc.(CS GCD) Counselling",
  "B.Sc. Computer Science":                                "Book Free B.Sc.(CS) Counselling",
  "B.Sc. Information Technology":                          "Book Free B.Sc.(IT) Counselling",
  "B.Sc. Computer Technology":                             "Book Free B.Sc.(CT) Counselling",
  "B.Sc. Catering Science and Hotel Management":           "Book Free B.Sc.(CSHM) Counselling",
  "B.Sc. Costume Design and Fashion":                      "Book Free B.Sc.(CDF) Counselling",
  "B.Sc. Mathematics (CA)":                                "Book Free B.Sc.(Maths CA) Counselling",
  "B.Sc. Physics":                                         "Book Free B.Sc.(Physics) Counselling",
  "B.Sc. Chemistry":                                       "Book Free B.Sc.(Chemistry) Counselling",
  "B.Sc. Forensic Science":                                "Book Free B.Sc.(Forensic Sci.) Counselling",
  "B.Com. Digital Marketing and Data Mining":              "Book Free B.Com.(DMDM) Counselling",
  "B.Com. E-Commerce and Data Science":                    "Book Free B.Com.(E-Commerce) Counselling",
  "B.Com. Corporate Secretaryship":                        "Book Free B.Com.(Corp. Sec.) Counselling",
  "B.Com / B.Com. Finance / B.Com. PA":                    "Book Free B.Com. Counselling",
  "B.Com. CA / B.Com. IT":                                 "Book Free B.Com.(CA/IT) Counselling",
  "BCA / BBA / BBA (CA)":                                  "Book Free BCA/BBA Counselling",
};

export default function ArtsAndSciencePage() {
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();

  // ─── Search state ────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const coursesSectionRef = useRef(null);

  const filteredCourses = searchQuery.trim()
    ? artsAndScienceCourses.filter((c) =>
        c.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : artsAndScienceCourses;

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
              placeholder="Search your Arts & Science Course"
              onSearch={handleSearch}
              suggestions={artsAndScienceCourses.map((c) => c.title)}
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
              Arts &amp; Science Courses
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
                  { icon: "/icons/degree.png",   label: "Degree",               value: "Under Graduate" },
                  { icon: "/icons/duration.png", label: "Duration",             value: "3 Years" },
                  { icon: "/icons/tuition.png",  label: "Tuition Fee",          value: "-" },
                ]}
                buttonText={buttonTextMap[course.title]}
                mobileButtonText="Let's Discuss"
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
              <p className="text-[18px] font-semibold text-[#1F1753]">No courses found</p>
              <p className="text-[14px] text-[#8C8C8C]">
                Try searching with different keywords like "B.Sc", "B.Com", or "BCA".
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