"use client";

import CourseInfoCard from "@/components/CourseCard";
import SearchBar from "@/components/SearchBar";
import BreadCrumd from "@/components/BreadCrumd";

export default function EngineeringCoursesPage() {
  return (
    <div className="bg-white">

      {/* ================= MAIN CONTAINER ================= */}
      <div className="max-w-325 mx-auto px-4 lg:px-0">

        {/* 40px from Navbar */}
        <div className="pt-35">

          {/* ================= SEARCH BAR ================= */}
          <SearchBar placeholder="Search your Engineering Course" />

          {/* 40px space */}
          <div className="mt-10">
            <BreadCrumd />
          </div>

          {/* 32px space */}
          <h1
            className="
              mt-8
              text-[20px]
              md:text-[24px]
              lg:text-[36px]
              font-semibold
              text-[#1F1753]
              leading-7
              md:leading-8
              lg:leading-11
            "
          >
            Engineering Courses
          </h1>
        </div>

        {/* ================= COURSE CARDS ================= */}
        <div className="pt-15 pb-[80px] lg:pb-[120px] space-y-[40px] lg:space-y-[60px]">

          <CourseInfoCard
            title="B.E.Mechanical Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(Mech) Counselling"
          />

          <CourseInfoCard
            title="B.E.Electronics and Communication Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(ECE) Counselling"
          />

          <CourseInfoCard
            title="B.E.Computer Science and Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(CSE) Counselling"
          />

          <CourseInfoCard
            title="B.E. Petro Chemical Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(PCE) Counselling"
          />

          <CourseInfoCard
            title="B.E. Bio Medical Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(BME) Counselling"
          />

          <CourseInfoCard
            title="B.E. Electrical & Electronics Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(EEE) Counselling"
          />

          <CourseInfoCard
            title="B.E.Civil Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(Civil) Counselling"
          />

          <CourseInfoCard
            title="B.E.Automobile Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(Automobile) Counselling"
          />

          <CourseInfoCard
            title="B.E.Mechatronics Engineering"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.E.(Mechatronics) Counselling"
          />

          <CourseInfoCard
            title="B.Tech Artificial Intelligence and Data Science"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(AI & DS) Counselling"
          />

          <CourseInfoCard
            title="B.Tech Artificial Intelligence and Machine Learning"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(AI & ML) Counselling"
          />

          <CourseInfoCard
            title="B.Tech Information Technology"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(IT) Counselling"
          />

          <CourseInfoCard
            title="B.Tech Food Technology"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(Food Tech) Counselling"
          />

          <CourseInfoCard
            title="B.Tech Computer Science and Business Systems"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "-" },
            ]}
            buttonText="Book Free B.Tech(CS & BS) Counselling"
          />

                {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full bg-white flex justify-center pt-[60px] lg:pt-[90px] pb-[80px] lg:pb-[120px]">
        <div className="w-full max-w-[1300px]">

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
              lg:leading-[40px]
            "
          >
            Hear From Our Students
          </h2>

          <div
            className="
              mt-10 lg:mt-14 
              grid 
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
                <img
                  src={`/students/video${num}.jpg`}
                  alt={`Student ${num}`}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[60px] h-[60px] lg:w-[70px] lg:h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                    <div className="w-0 h-0 border-l-[14px] lg:border-l-[16px] border-l-[#1F1753] border-y-[9px] lg:border-y-[10px] border-y-transparent ml-1"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

        </div>

      </div>
    </div>
    
  );
}


