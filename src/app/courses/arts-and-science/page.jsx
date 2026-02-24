"use client";

import Image from "next/image";
import CourseInfoCard from "@/components/CourseCard";
import SearchBar from "@/components/SearchBar";
import BreadCrumd from "@/components/BreadCrumd";
import HorizondalDashed from "@/components/HorizondalDashed";
import YellowCTA from "@/components/YellowCTA";
import InputCard from "@/components/InputCard";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";


export default function ArtsAndSciencePage() {
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();
  return (
    <div className="pt-23">
      {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
      <HorizondalDashed />

      {/* ================= TOP SECTION ================= */}
      <div className="pt-[40px] flex justify-center">
        <div className="w-full max-w-[1300px]">

          <div className="px-[12px] lg:px-0">
            <SearchBar placeholder="Search your Arts & Science Course" />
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
      <div className="pb-[40px] lg:pb-[120px] px-[12px] lg:px-0 flex justify-center">
        <div className="w-full max-w-[1300px] flex flex-col gap-[12px] lg:gap-[60px]">

          <CourseInfoCard
            title="B.A. Defence"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.A.(Defence) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.A. Criminology"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.A.(Criminology) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.A. Political Science"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.A.(Pol. Sci.) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.A. English Literature"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.A.(English Lit.) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Psychology"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(Psychology) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Computer Science with AI & DS"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(CS AI & DS) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Computer Science (Graphic and Creative Design)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(CS GCD) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Computer Science"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(CS) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Information Technology"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(IT) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Computer Technology"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(CT) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Catering Science and Hotel Management"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(CSHM) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Costume Design and Fashion"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(CDF) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Mathematics (CA)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(Maths CA) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Physics"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(Physics) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Chemistry"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(Chemistry) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Sc. Forensic Science"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Sc.(Forensic Sci.) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Com. Digital Marketing and Data Mining"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Com.(DMDM) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Com. E-Commerce and Data Science"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Com.(E-Commerce) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Com. Corporate Secretaryship"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Com.(Corp. Sec.) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Com / B.Com. Finance / B.Com. PA"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Com. Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="B.Com. CA / B.Com. IT"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Com.(CA/IT) Counselling"
            mobileButtonText="Let's Discuss"
          />

          <CourseInfoCard
            title="BCA / BBA / BBA (CA)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free BCA/BBA Counselling"
            mobileButtonText="Let's Discuss"
          />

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
