"use client";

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
    title: "Bachelor of Medicine and Bachelor of Science (MBBS)",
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
    title: "Bachelor of Ayurvedic Medicine & Surgery (BAMS)",
    duration: "5.5 Years + 1 Year (Internship)",
    tuition: "2–8 lakh/yr",
    buttonText: "Book Free BAMS Counselling",
  },
  {
    title: "Bachelor in Pharmacy (BPharm)",
    duration: "4 Years",
    tuition: "80,000 – 2 lakh/yr",
    buttonText: "Book Free BPharm Counselling",
  },
  {
    title: "Bachelor of Homeopathy Medicine & Surgery (BHMS)",
    duration: "4.5 Years + 1 Year (Internship)",
    tuition: "7–25 lakh/yr",
    buttonText: "Book Free BHMS Counselling",
  },
  {
    title: "Bachelor of Vocational Training (MLT)",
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
    title: "Bachelor of Veterinary Sciences & Animal Husbandry (B.V.sc., & AH)",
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
    title: "Bachelor of Nursing",
    duration: "4 Years + 6 Months (Internship)",
    tuition: "1–2.5 lakh/yr",
    buttonText: "Book Free B.Nursing Counselling",
  },
];

export default function MedicalCoursesPage() {
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();
  return (
    <div className="pt-23">
      {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
      <HorizondalDashed />

      {/* ================= TOP SECTION ================= */}
      <div className="pt-10 flex justify-center">
        <div className="w-full max-w-325">
          <div className="px-3 lg:px-0">
            <SearchBar placeholder="Search your Medical Course" />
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
      <div className="pb-[40px] lg:pb-[80px] px-[12px] lg:px-0 flex justify-center">
        <div className="w-full max-w-[1300px] flex flex-col gap-[12px] lg:gap-[60px]">
          {medicalCourses.map((course, index) => (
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
          ))}
        </div>
      </div>

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full  flex justify-center pt-[60px] lg:pt-[90px] pb-[80px] lg:pb-[120px]">
        <div className="w-full max-w-[1300px] px-[12px] lg:px-0">
          <h2
            className="
              text-center
              text-[20px]
              md:text-[24px]
              lg:text-[36px]
              font-semibold
              text-[#1F1753]
              leading-[28px]
              md:leading-[32px]
              text-center 
              text-[20px] 
              md:text-[24px] 
              lg:text-[36px] 
              font-semibold 
              text-[#1F1753] 
              leading-[28px] 
              md:leading-[32px] 
              lg:leading-[40px]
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
              gap-[24px] lg:gap-[32px]
            "
          >
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="
                  relative
                  w-full
                  h-[220px]
                  sm:h-[240px]
                  md:h-[260px]
                  lg:h-[296px]
                  rounded-[16px]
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
