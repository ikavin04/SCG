"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import BreadCrumd from "../../../components/BreadCrumd";

export default function VisaAssistancePage() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="w-full bg-white flex flex-col items-center pt-[150px] pb-10 lg:pb-16 px-[12px] lg:px-4">

        {/* BREADCRUMB — hidden on mobile, visible on desktop */}
        <div className="hidden lg:block w-full max-w-325 mb-[60px]">
          <BreadCrumd />
        </div>

        {/* HERO CARD
            Mobile:  319×auto, stacks vertically
            Desktop: full width up to max-w-325, side-by-side
        */}
        <div className="
          w-full max-w-[319px]
          lg:max-w-325
          bg-[#ECECF2] rounded-[20px]
          px-[16px] pt-[20px] pb-[20px]
          lg:px-[80px] lg:pt-[90px] lg:pb-[80px]
          flex flex-col lg:flex-row justify-between
          relative overflow-hidden
        ">

          {/* LEFT CONTENT */}
          <div className="w-full lg:w-[60%] flex flex-col">

            <h1 className="font-space text-[18px] lg:text-[36px] font-semibold text-[#1F1753] leading-[26px] lg:leading-[48px] max-w-[522px]">
              Student Visa Assistance
            </h1>

            <p className="mt-[12px] lg:mt-[24px] font-space text-[14px] lg:text-[20px] font-normal lg:font-medium text-[#1F1753] leading-[20px] lg:leading-[30px] max-w-[461px]">
              Our experienced and free support will help you navigate through
              the complexities of visas and immigration requirements.
            </p>

            {/* Button — full width on mobile, auto on desktop */}
            <div className="mt-[16px] lg:mt-[32px] w-full lg:w-auto">
              <SecondaryButton
                text="Get Visa Services"
                size="medium"
                className="w-full lg:w-auto"
              />
            </div>

            {/* IMAGE — mobile only, below button */}
            <div className="relative w-full h-[220px] mt-[20px] lg:hidden">
              <Image
                src="/service/visa-hero.png"
                alt="Visa Assistance"
                fill
                className="object-contain object-center"
              />
            </div>
          </div>

          {/* RIGHT IMAGE — desktop only */}
          <div className="hidden lg:flex w-full lg:w-[50%] justify-end mt-[60px] lg:mt-0">
            <div className="relative w-[450px] h-[394.10658px]">
              <Image
                src="/service/visa-hero.png"
                alt="Visa Assistance"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="w-full bg-white pt-[40px] lg:pt-[80px] pb-[60px] lg:pb-[120px]">

        {/* Heading */}
        <div className="max-w-325 mx-auto pl-[40px] pr-[12px] lg:px-[80px]">
          <h2 className="font-space text-[20px] lg:text-[24px] font-semibold text-[#1F1753]">
            How it Works?
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-325 mx-auto mt-[20px] lg:mt-[40px] pl-[40px] pr-[12px] lg:px-[80px]">
          <div className="flex flex-col gap-[12px] lg:gap-[16px]">
            {[
              "Student Document Checklist",
              "Verification of Student Documents",
              "Application Process for Study Abroad",
              "Preparing for a Study Abroad Interview",
            ].map((item, index) => (
              <p key={index} className="font-space text-[16px] lg:text-[20px] text-[#1F1753] leading-6.5">
                {index + 1}. {item}
              </p>
            ))}
          </div>
        </div>

      </section>

      {/* ================= STUDENT VISA SERVICES ================= */}
      <section className="w-full bg-white pb-[60px] lg:pb-[120px]">

        {/* Heading — same spacing as How it Works */}
        <div className="max-w-325 mx-auto pl-[40px] pr-[12px] lg:px-[80px]">
          <h2 className="font-space text-[20px] lg:text-[24px] font-semibold text-[#1F1753]">
            Student Visa Services
          </h2>
        </div>

        {/* Cards — centered on mobile, grid on desktop */}
        <div className="max-w-325 mx-auto mt-[20px] lg:mt-10 px-[12px] lg:px-[80px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[12px] lg:gap-[24px] place-items-center lg:place-items-start">
            {[
              {
                title: "Student Visa Application",
                body: "In the first step of your study abroad application, you must apply for a student visa, which implies that you are eligible to travel to a particular country to pursue your intended studies.",
              },
              {
                title: "Guided Assistance",
                body: "The process of applying for a student visa can be complicated. We can act as your guide and help you get the student visa with precision, if you don't know what to do.",
              },
              {
                title: "Varied Requirements",
                body: "The requirements for obtaining the visa vary from country to country. The visa officers check the authenticity of your documents and your financial ability to study in a particular country.",
              },
              {
                title: "Evaluating Your Candidature",
                body: "Usually, the visa officers are interested in evaluating your candidature, your motivation for studying abroad, and how you will manage life abroad.",
              },
              {
                title: "Avoiding Rejection",
                body: "Our experience has given us insight into the reasons for visa rejections. You can avoid the most common or even the most challenging mistakes with our help.",
              },
              {
                title: "Peace of Mind",
                body: "Additionally, we have helped many students who had their visa applications rejected. Following the best practices will not only ensure that you receive your visa approval quickly, but you will also have peace of mind.",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="
                  bg-[#C2C3DB] rounded-[12px] p-[16px] lg:p-6
                  w-full max-w-[300px] min-h-[240px]
                  lg:w-[380px] lg:h-[250px] lg:max-w-none lg:min-h-0
                  mx-auto lg:mx-0
                "
              >
                <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
                  {card.title}
                </h3>
                <p className="mt-[12px] lg:mt-4 font-poppins text-[16px] leading-[22px] text-[#333]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TYPES OF VISA ASSISTANCE ================= */}
      <section className="w-full bg-white pb-[60px] lg:pb-[120px]">

        {/* Heading — same spacing as How it Works */}
        <div className="max-w-325 mx-auto pl-[40px] pr-[12px] lg:px-[80px]">
          <h2 className="font-space text-[20px] lg:text-[24px] font-semibold text-[#1F1753]">
            Types of Visa Assistance
          </h2>
        </div>

        {/* Cards — centered on mobile, grid on desktop */}
        <div className="max-w-325 mx-auto mt-[20px] lg:mt-[40px] px-[12px] lg:px-[80px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px] lg:gap-[30px] place-items-center lg:place-items-start">
            {[
              {
                src: "/service/visitor-visa.png",
                alt: "Visitor Visa",
                title: "Visitor visa",
                body: "We can assist you in applying for a visitor visa. Having offices at both ends of the process, we offer high-quality service in the region. This option allows you to invite your friends and family to visit you in Canada.",
              },
              {
                src: "/service/super-visa.png",
                alt: "Parent and Grandparent Super Visa",
                title: "Parent and grandparent super visa",
                body: "A super visa is available for parents and grandparents to come to Canada based on their family relationship with their child or grandchild. We can help you in applying for this visa. This visa is valid for visits above six months and up to five (At present, it is mentioned two years).",
              },
              {
                src: "/service/convocation-visa.png",
                alt: "Convocation Visa",
                title: "Convocation visa",
                body: "A graduation ceremony is a memorable event for all students. Do you want your parents or siblings to be near you when you graduate from Canada? Our firm can help you apply for this visa on behalf of your parents/siblings.",
              },
            ].map((card, i) => (
              <div key={i} className="flex flex-col gap-[12px] w-full max-w-[300px] lg:max-w-full">
                {/* Image — 300×238.06px ratio */}
                <div
                  className="relative w-full rounded-[12px] overflow-hidden"
                  style={{ aspectRatio: "300 / 238.06" }}
                >
                  <Image src={card.src} alt={card.alt} fill className="object-cover" />
                </div>
                {/* Content */}
                <div>
                  <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
                    {card.title}
                  </h3>
                  <p className="mt-[8px] font-poppins text-[16px] leading-[22px] lg:leading-[24px] text-[#333333]">
                    {card.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full bg-white flex justify-center pb-[60px] lg:pb-[120px] px-[12px] lg:px-4 py-[50px]">
        <div className="w-full max-w-325">

          <h2 className="text-center font-space text-[20px] lg:text-[36px] font-semibold text-[#1F1753] leading-[28px] lg:leading-[40px]">
            Hear From Our Students
          </h2>

          <div className="mt-[32px] lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] lg:gap-[32px]">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="relative mx-auto w-full max-w-[300px] md:max-w-full h-[240px] lg:h-[296px] rounded-[16px] overflow-hidden"
              >
                <img
                  src={`/students/video${num}.jpg`}
                  alt={`Student ${num}`}
                  className="w-full h-full object-cover"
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
    </>
  );
}