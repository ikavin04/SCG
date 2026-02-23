"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import BreadCrumd from "../../../components/BreadCrumd";
import HorizondalDashed from "../../../components/HorizondalDashed";

export default function VisaAssistancePage() {
  return (
    <>
      <div className="pt-23">
        <HorizondalDashed />
      </div>

      {/* ─── PAGE WRAPPER — 28px mobile | 40px desktop ─────────────────────────── */}
      <div className="px-7 xl:px-10">

        {/* ================= HERO SECTION ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">

          {/* BREADCRUMB — desktop only */}
          <div className="hidden xl:flex flex-col w-full max-w-325">
            <div className="mb-10">
              <BreadCrumd />
            </div>

            {/* HERO CARD — desktop */}
            <div className="w-full max-w-325 bg-[#ECECF2] rounded-[20px] px-10 py-10 flex flex-col xl:flex-row justify-between relative overflow-hidden">

              {/* LEFT CONTENT */}
              <div className="w-full xl:w-[60%] flex flex-col">
                <h1 className="font-space text-[42px] font-semibold text-[#1F1753] leading-[54px] max-w-[522px]">
                  Student Visa Assistance
                </h1>
                {/* Gap: 40px desktop */}
                <p className="mt-10 font-space text-[20px] font-medium text-[#1F1753] leading-[30px] max-w-[461px]">
                  Our experienced and free support will help you navigate through
                  the complexities of visas and immigration requirements.
                </p>
                {/* Gap: 40px desktop */}
                <div className="mt-10">
                  <SecondaryButton text="Get Visa Services" size="medium" />
                </div>
              </div>

              {/* RIGHT IMAGE — desktop */}
              <div className="hidden xl:flex w-full xl:w-[50%] justify-end">
                <div className="relative w-[450px] h-[394px]">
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
          </div>

          {/* HERO CARD — mobile only */}
          <div className="xl:hidden w-full bg-[#ECECF2] rounded-[20px] px-7 pt-7 pb-0 flex flex-col">
            <h1 className="font-space text-[18px] font-semibold text-[#1F1753] leading-[26px]">
              Student Visa Assistance
            </h1>
            {/* Gap: 28px mobile */}
            <p className="mt-7 font-space text-[14px] text-[#1F1753] leading-[20px]">
              Our experienced and free support will help you navigate through
              the complexities of visas and immigration requirements.
            </p>
            {/* Gap: 28px mobile */}
            <div className="mt-7 w-full">
              <SecondaryButton text="Get Visa Services" size="medium" className="w-full" />
            </div>
            {/* Image flush to bottom — 28px gap above */}
            <div className="relative w-full h-[220px] mt-7 overflow-hidden rounded-b-[20px]">
              <Image
                src="/service/visa-hero.png"
                alt="Visa Assistance"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>

        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-[1250px]">

            <h2 className="font-space text-[20px] xl:text-[28px] font-semibold text-[#1F1753]">
              How it Works?
            </h2>

            {/* Gap: 12px mobile → 16px desktop between items */}
            <div className="mt-5 xl:mt-7 flex flex-col gap-3 xl:gap-4 text-[20px]">
              {[
                "Student Document Checklist",
                "Verification of Student Documents",
                "Application Process for Study Abroad",
                "Preparing for a Study Abroad Interview",
              ].map((item, index) => (
                <p key={index} className="font-space text-[13px] xl:text-[16px] text-[#1F1753] leading-[20px] xl:leading-[24px]">
                  {index + 1}. {item}
                </p>
              ))}
            </div>

          </div>
        </section>

        {/* ================= STUDENT VISA SERVICES ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-[1250px]">

            <h2 className="font-space text-[20px] xl:text-[28px] font-semibold text-[#1F1753]">
              Student Visa Services
            </h2>

            {/* Gap: 28px mobile → 40px desktop */}
            <div className="mt-7 xl:mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-10 place-items-center xl:place-items-start">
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
                  className="bg-[#C2C3DB] rounded-[12px] p-7 xl:p-6 w-full xl:min-h-[250px]"
                >
                  <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                    {card.title}
                  </h3>
                  <p className="mt-7 xl:mt-4 font-poppins text-[14px] xl:text-[16px] leading-[22px] text-[#333]">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ================= TYPES OF VISA ASSISTANCE ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-[1250px]">

            <h2 className="font-space text-[20px] xl:text-[28px] font-semibold text-[#1F1753]">
              Types of Visa Assistance
            </h2>

            {/* Gap: 28px mobile → 40px desktop */}
            <div className="mt-7 xl:mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-10 place-items-center xl:place-items-start">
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
                  body: "A super visa is available for parents and grandparents to come to Canada based on their family relationship with their child or grandchild. We can help you in applying for this visa. This visa is valid for visits above six months and up to five years.",
                },
                {
                  src: "/service/convocation-visa.png",
                  alt: "Convocation Visa",
                  title: "Convocation visa",
                  body: "A graduation ceremony is a memorable event for all students. Do you want your parents or siblings to be near you when you graduate from Canada? Our firm can help you apply for this visa on behalf of your parents/siblings.",
                },
              ].map((card, i) => (
                <div key={i} className="flex flex-col gap-7 xl:gap-10 w-full max-w-[300px] xl:max-w-full">
                  <div
                    className="relative w-full rounded-[12px] overflow-hidden"
                    style={{ aspectRatio: "300 / 238.06" }}
                  >
                    <Image src={card.src} alt={card.alt} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                      {card.title}
                    </h3>
                    <p className="mt-7 xl:mt-4 font-poppins text-[14px] xl:text-[16px] leading-[22px] xl:leading-[24px] text-[#333333]">
                      {card.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ================= TESTIMONIAL SECTION ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-[1250px]">

            <h2 className="text-center font-space text-[20px] xl:text-[36px] font-semibold text-[#1F1753] leading-[28px] xl:leading-[40px]">
              Hear From Our Students
            </h2>

            {/* Gap: 28px mobile → 40px desktop */}
            <div className="mt-7 xl:mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-10">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className="relative mx-auto w-full max-w-[300px] md:max-w-full h-[240px] xl:h-[296px] rounded-[16px] overflow-hidden"
                >
                  <img
                    src={`/students/video${num}.jpg`}
                    alt={`Student ${num}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[60px] h-[60px] xl:w-[70px] xl:h-[70px] bg-white rounded-full flex items-center justify-center shadow-md">
                      <div className="w-0 h-0 border-l-[14px] xl:border-l-[16px] border-l-[#1F1753] border-y-[9px] xl:border-y-[10px] border-y-transparent ml-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    </>
  );
}