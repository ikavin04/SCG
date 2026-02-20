"use client";

import CourseInfoCard from "@/components/CourseCard";
<<<<<<< HEAD
import SearchBar from "@/components/SearchBar";
import BreadCrumd from "@/components/BreadCrumd";

export default function MedicalCoursesPage() {
  return (
    <div className="bg-white">

      {/* ================= TOP SECTION ================= */}
      <div className="pt-[140px] px-4 lg:px-0 flex justify-center">
        <div className="w-full max-w-[1300px]">

          <SearchBar placeholder="Search your Medical Course" />

          <div className="mt-[40px]">
            <BreadCrumd />
          </div>

          <h1
            className="
              mt-[32px]
              text-[20px]
              md:text-[24px]
              lg:text-[36px]
              font-semibold
              text-[#1F1753]
              leading-[28px]
              md:leading-[32px]
              lg:leading-[44px]
            "
          >
            Medical Courses
          </h1>

        </div>
      </div>

      {/* ================= COURSE CARDS ================= */}
      <div className="py-[50px] lg:py-[80px] px-4 lg:px-0 flex justify-center">
        <div className="w-full max-w-[1300px] space-y-[40px] lg:space-y-[60px]">

          {/* MBBS */}
          <CourseInfoCard
            title="Bachelor of Medicine and Bachelor of Science (MBBS)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4.5 Years + 1 Year (Internship)" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "7–25 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free MBBS Counselling"
          />

          {/* BDS */}
          <CourseInfoCard
            title="Bachelor of Dental Surgery (BDS)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years + 1 Year (Internship)" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "2–10 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free BDS Counselling"
          />

          {/* BAMS */}
          <CourseInfoCard
            title="Bachelor of Ayurvedic Medicine & Surgery (BAMS)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "5.5 Years + 1 Year (Internship)" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "2–8 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free BAMS Counselling"
          />

          {/* BPharm */}
          <CourseInfoCard
            title="Bachelor in Pharmacy (BPharm)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "80,000 – 2 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free BPharm Counselling"
          />

          {/* BHMS */}
          <CourseInfoCard
            title="Bachelor of Homeopathy Medicine & Surgery (BHMS)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4.5 Years + 1 Year (Internship)" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "7–25 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free BHMS Counselling"
          />

          {/* MLT */}
          <CourseInfoCard
            title="Bachelor of Vocational Training (MLT)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "40,000–1.5 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free MLT Counselling"
          />

          {/* BPT */}
          <CourseInfoCard
            title="Bachelor of Physiotherapy (BPT)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years + 6 Months (Internship)" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "50,000–2.5 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free BPT Counselling"
          />

          {/* BVSc */}
          <CourseInfoCard
            title="Bachelor of Veterinary Sciences & Animal Husbandry (B.V.sc., & AH)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4.5 Years + 1 Year (Internship)" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "30,000–2.5 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free B.V.sc.&AH Counselling"
          />

          {/* BOptom */}
          <CourseInfoCard
            title="Bachelor of Optometry (B.Optom)"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "3 Years + 1 Year (Internship)" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "1–2.5 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free B.Optom Counselling"
          />

          {/* Nursing */}
          <CourseInfoCard
            title="Bachelor of Nursing"
            items={[
              { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
              { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
              { icon: "/icons/duration.png", label: "Duration", value: "4 Years + 6 Months (Internship)" },
              { icon: "/icons/tuition.png", label: "Tuition Fee", value: "1–2.5 lakh/yr", note: "Subject to change" },
            ]}
            buttonText="Book Free B.Nursing Counselling"
          />

        </div>
      </div>
=======

export default function MedicalCoursesPage() {
  return (
    <div
      className="
        bg-white 
        py-[50px] lg:py-[80px] 
        space-y-[40px] lg:space-y-[60px]
        px-4 lg:px-0
      "
    >

      {/* ================= ALL COURSE CARDS ================= */}
      <CourseInfoCard
        title="Bachelor of Medicine and Bachelor of Science (MBBS)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "4.5 Years + 1 Year (Internship)" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "7–25 lakh/yr" },
        ]}
        buttonText="Book Free MBBS Counselling"
      />

      <CourseInfoCard
        title="Bachelor of Dental Surgery (BDS)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "4 Years + 1 Year (Internship)" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "2–10 lakh/yr" },
        ]}
        buttonText="Book Free BDS Counselling"
      />

      <CourseInfoCard
        title="Bachelor of Ayurvedic Medicine & Surgery (BAMS)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "5.5 Years + 1 Year (Internship)" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "2–8 lakh/yr" },
        ]}
        buttonText="Book Free BAMS Counselling"
      />

      <CourseInfoCard
        title="Bachelor in Pharmacy (BPharm)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "4 Years" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "80,000 – 2 lakh/yr" },
        ]}
        buttonText="Book Free BPharm Counselling"
      />

      <CourseInfoCard
        title="Bachelor of Homeopathy Medicine & Surgery (BHMS)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "4.5 Years + 1 Year (Internship)" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "7-25 Lakh/yr" },
        ]}
        buttonText="Book Free BHMS Counselling"
      />

      <CourseInfoCard
        title="Bachelor of Vocational Training (MLT)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "3 Years" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "40,000–1.5 lakh/yr" },
        ]}
        buttonText="Book Free MLT Counselling"
      />

      <CourseInfoCard
        title="Bachelor of Physiotherapy (BPT)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "4 Years + 6 Months (Internship)" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "50,000–2.5 lakh/yr" },
        ]}
        buttonText="Book Free BPT Counselling"
      />

      <CourseInfoCard
        title="Bachelor of Veterinary Sciences & Animal Husbandry (B.V.sc., & AH)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "4.5 Years + 1 year (Internship)" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "30,000–2.5 lakh/yr" },
        ]}
        buttonText="Book Free B.V.sc.&AH Counselling"
      />

      <CourseInfoCard
        title="Bachelor of Optometry (B.Optom)"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "3 Years + 1 year (Internship)" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "1–2.5 lakh/yr" },
        ]}
        buttonText="Book Free B.Optom Counselling"
      />

      <CourseInfoCard
        title="Bachelor of Nursing"
        items={[
          { icon: "/icons/calendar.png", label: "Application Deadline", value: "Rolling" },
          { icon: "/icons/degree.png", label: "Degree", value: "Under Graduate" },
          { icon: "/icons/duration.png", label: "Duration", value: "4 Years + 6 months (Internship)" },
          { icon: "/icons/tuition.png", label: "Tuition Fee", value: "1–2.5 lakh/yr" },
        ]}
        buttonText="Book Free B.Nursing Counselling"
      />
>>>>>>> cd77400a35ce9c2bec2dde65e618317bbc334bf6

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full bg-white flex justify-center pt-[60px] lg:pt-[90px] pb-[80px] lg:pb-[120px]">
        <div className="w-full max-w-[1300px]">

          <h2
            className="
<<<<<<< HEAD
              text-center
              text-[20px]
              md:text-[24px]
              lg:text-[36px]
              font-semibold
              text-[#1F1753]
              leading-[28px]
              md:leading-[32px]
=======
              text-center 
              text-[20px] 
              md:text-[24px] 
              lg:text-[36px] 
              font-semibold 
              text-[#1F1753] 
              leading-[28px] 
              md:leading-[32px] 
>>>>>>> cd77400a35ce9c2bec2dde65e618317bbc334bf6
              lg:leading-[40px]
            "
          >
            Hear From Our Students
          </h2>

          <div
            className="
<<<<<<< HEAD
              mt-10 lg:mt-14
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
=======
              mt-10 lg:mt-14 
              grid 
              grid-cols-1 
              sm:grid-cols-2 
              lg:grid-cols-3 
>>>>>>> cd77400a35ce9c2bec2dde65e618317bbc334bf6
              gap-[24px] lg:gap-[32px]
            "
          >
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="
<<<<<<< HEAD
                  relative
                  w-full
                  h-[220px]
                  sm:h-[240px]
                  md:h-[260px]
                  lg:h-[296px]
                  rounded-[16px]
=======
                  relative 
                  w-full 
                  h-[220px] 
                  sm:h-[240px] 
                  md:h-[260px] 
                  lg:h-[296px] 
                  rounded-[16px] 
>>>>>>> cd77400a35ce9c2bec2dde65e618317bbc334bf6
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
  );
}
