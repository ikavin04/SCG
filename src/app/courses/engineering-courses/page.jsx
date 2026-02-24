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

const engineeringCourses = [
  { title: "B.E. Mechanical Engineering",                          buttonText: "Book Free B.E.(Mech) Counselling" },
  { title: "B.E. Electronics and Communication Engineering",       buttonText: "Book Free B.E.(ECE) Counselling" },
  { title: "B.E. Computer Science and Engineering",                buttonText: "Book Free B.E.(CSE) Counselling" },
  { title: "B.E. Petro Chemical Engineering",                      buttonText: "Book Free B.E.(PCE) Counselling" },
  { title: "B.E. Bio Medical Engineering",                         buttonText: "Book Free B.E.(BME) Counselling" },
  { title: "B.E. Electrical & Electronics Engineering",            buttonText: "Book Free B.E.(EEE) Counselling" },
  { title: "B.E. Civil Engineering",                               buttonText: "Book Free B.E.(Civil) Counselling" },
  { title: "B.E. Automobile Engineering",                          buttonText: "Book Free B.E.(Automobile) Counselling" },
  { title: "B.E. Mechatronics Engineering",                        buttonText: "Book Free B.E.(Mechatronics) Counselling" },
  { title: "B.Tech Artificial Intelligence and Data Science",      buttonText: "Book Free B.Tech(AI & DS) Counselling" },
  { title: "B.Tech Artificial Intelligence and Machine Learning",  buttonText: "Book Free B.Tech(AI & ML) Counselling" },
  { title: "B.Tech Information Technology",                        buttonText: "Book Free B.Tech(IT) Counselling" },
  { title: "B.Tech Food Technology",                               buttonText: "Book Free B.Tech(Food Tech) Counselling" },
  { title: "B.Tech Computer Science and Business Systems",         buttonText: "Book Free B.Tech(CS & BS) Counselling" },
];

export default function EngineeringCoursesPage() {
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();
  return (
    <div className="pt-23">
      {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
      <HorizondalDashed />

      {/* ================= TOP SECTION ================= */}
<<<<<<< HEAD
      <div className="pt-10 flex justify-center">
        <div className="w-full max-w-325">

          <div className="px-3 lg:px-0">
=======
      <div className="pt-[40px] flex justify-center">
        <div className="w-full max-w-[1300px]">
          <div className="px-[12px] lg:px-0">
>>>>>>> main
            <SearchBar placeholder="Search your Engineering Course" />
          </div>

          {/* BreadCrumb — hidden on mobile */}
<<<<<<< HEAD
          <div className="hidden md:block mt-10 px-3 lg:px-0">
=======
          <div className="hidden md:block mt-[40px] px-[12px] lg:px-12">
>>>>>>> main
            <BreadCrumd />
          </div>

          {/* Heading — own div with 12px padding on mobile */}
<<<<<<< HEAD
          <div className="px-7 lg:px-0">
=======
          <div className="px-[28px] lg:px-12">
>>>>>>> main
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
              Engineering Courses
            </h1>
          </div>
        </div>
      </div>

      {/* ================= COURSE CARDS ================= */}
<<<<<<< HEAD
      <div className="pb-10 lg:pb-30 px-3 lg:px-0 flex justify-center">
        <div className="w-full max-w-325 flex flex-col gap-3 lg:gap-15">

          {engineeringCourses.map((course, index) => (
            <CourseInfoCard
              key={index}
              title={course.title}
              items={[
                { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
                { icon: "/icons/degree.png",   label: "Degree",               value: "Under Graduate" },
                { icon: "/icons/duration.png", label: "Duration",             value: "4 Years" },
                { icon: "/icons/tuition.png",  label: "Tuition Fee",          value: "-" },
              ]}
              buttonText={course.buttonText}
            />
          ))}

=======
      <div className="pb-[40px] lg:pb-[120px] px-[12px] lg:px-0 flex justify-center">
        <div className="w-full max-w-[1300px] flex flex-col gap-[12px] lg:gap-[60px]">
          <CourseInfoCard
            title="B.E. Mechanical Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(Mech) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.E. Electronics and Communication Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(ECE) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.E. Computer Science and Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(CSE) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.E. Petro Chemical Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(PCE) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.E. Bio Medical Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(BME) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.E. Electrical & Electronics Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(EEE) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.E. Civil Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(Civil) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.E. Automobile Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(Automobile) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.E. Mechatronics Engineering"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(Mechatronics) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Tech Artificial Intelligence and Data Science"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(AI & DS) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Tech Artificial Intelligence and Machine Learning"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(AI & ML) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Tech Information Technology"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(IT) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Tech Food Technology"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(Food Tech) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Tech Computer Science and Business Systems"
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
                value: "4 Years",
              },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(CS & BS) Counselling"
            mobileButtonText="Let's Discuss"
          />
>>>>>>> main
        </div>
      </div>

      {/* ================= TESTIMONIAL SECTION ================= */}
<<<<<<< HEAD
      <section className="w-full flex justify-center pt-15 lg:pt-22.5 pb-20 lg:pb-30">
        <div className="w-full max-w-325 px-3 lg:px-0">

=======
      <section className="w-full flex justify-center pt-[60px] lg:pt-[90px] pb-[80px] lg:pb-[120px]">
        <div className="w-full max-w-[1300px] px-[12px] lg:px-0">
>>>>>>> main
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
