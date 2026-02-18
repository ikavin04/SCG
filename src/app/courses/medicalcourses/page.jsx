"use client";

import CourseInfoCard from "@/components/CourseCard";

export default function MedicalCoursesPage() {
  return (
    <div className="bg-white py-[80px] space-y-[60px]">

      {/* ================= MBBS ================= */}
      <CourseInfoCard
        title="Bachelor of Medicine and Bachelor of Science (MBBS)"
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
            value: "4.5 Years + 1 Year (Internship)",
          },
          {
            icon: "/icons/tuition.png",
            label: "Tuition Fee",
            value: "7–25 lakh/yr",
          },
        ]}
        buttonText="Book Free MBBS Counselling"
      />

      {/* ================= BDS ================= */}
      <CourseInfoCard
        title="Bachelor of Dental Surgery (BDS)"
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
            value: "4 Years + 1 Year (Internship)",
          },
          {
            icon: "/icons/tuition.png",
            label: "Tuition Fee",
            value: "2–10 lakh/yr",
          },
        ]}
        buttonText="Book Free BDS Counselling"
      />

      {/* ================= BAMS ================= */}
      <CourseInfoCard
        title="Bachelor of Ayurvedic Medicine & Surgery (BAMS)"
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
            value: "5.5 Years + 1 Year (Internship)",
          },
          {
            icon: "/icons/tuition.png",
            label: "Tuition Fee",
            value: "2–8 lakh/yr",
          },
        ]}
        buttonText="Book Free BAMS Counselling"
      />

      {/* ================= BPharm ================= */}
      <CourseInfoCard
        title="Bachelor in Pharmacy (BPharm)"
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
          {
            icon: "/icons/tuition.png",
            label: "Tuition Fee",
            value: "80,000 – 2 lakh/yr",
          },
        ]}
        buttonText="Book Free BPharm Counselling"
      />

      {/* ================= BHMS ================= */}
      <CourseInfoCard
        title="Bachelor of Homeopathy Medicine & Surgery (BHMS)"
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
            value: "4.5 Years + 1 Year (Internship)",
          },
          {
            icon: "/icons/tuition.png",
            label: "Tuition Fee",
            value: "7-25 Lakh/yr",
          },
        ]}
        buttonText="Book Free BHMS Counselling"
      />

       {/* ================= MLT ================= */}
      <CourseInfoCard
        title="Bachelor of Vocational Training (MLT)"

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
            value: "3 Years",
          },
          {
            icon: "/icons/tuition.png",
            label: "Tuition Fee",
            value: "40,000–1.5 lakh/yr",
          },
        ]}
        buttonText="Book Free MLT Counselling"
      />
      {/* ================= BPT ================= */}
      <CourseInfoCard
        title="Bachelor of Physiotherapy (BPT)"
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
            value: "4 Years + 6 Months (Internship)",
          },
          {
            icon: "/icons/tuition.png",
            label: "Tuition Fee",
            value: "50,000–2.5 lakh/yr",
          },
        ]}
        buttonText="Book Free BPT Counselling"

      />
       {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full bg-white flex justify-center pb-[120px] px-4 py-[90px]">
        <div className="w-full max-w-[1300px]">

          <h2 className="text-center font-space text-[28px] md:text-[36px] font-semibold text-[#1F1753] leading-[40px]">
            Hear From Our Students
          </h2>

          {/* VIDEO GRID */}
          <div className="mt-14 flex flex-wrap justify-center gap-[32px]">

            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="relative w-full sm:w-[320px] md:w-[373px] h-[240px] md:h-[296px] rounded-[16px] overflow-hidden"
              >
                <img
                  src={`/students/video${num}.jpg`}
                  alt={`Student ${num}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[70px] h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                    <div className="w-0 h-0 border-l-[16px] border-l-[#1F1753] border-y-[10px] border-y-transparent ml-1"></div>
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
