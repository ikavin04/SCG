"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";
import BreadCrumd from "../../../components/BreadCrumd";
import HorizondalDashed from "../../../components/HorizondalDashed";
import YellowCTA from "@/components/YellowCTA";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";

export default function VisaAssistancePage() {
  const isToggle = useSelector((state)=>state.model)
  const dispatch = useDispatch()
  return (
    <>
    
      <div className="pt-23">
        {isToggle.value && <InputCard onClose={()=> dispatch(toggleModel())}/> }
        <HorizondalDashed />
      </div>

      {/* ─── PAGE WRAPPER — 28px mobile | 40px desktop ─────────────────────────── */}
      <div className="px-7 xl:px-10 max-w-325 md:px-[40px] mx-auto">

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
                <h1 className="font-space text-[42px] font-semibold text-[#1F1753] leading-13.5 max-w-130.5">
                  Student Visa Assistance
                </h1>
                {/* Gap: 40px desktop */}
                <p className="mt-10 font-space text-[20px] font-medium text-[#1F1753] leading-7.5 max-w-115.25">
                  Our experienced and free support will help you navigate through
                  the complexities of visas and immigration requirements.
                </p>
                {/* Gap: 40px desktop */}
                <div className="mt-10">
                  <SecondaryButton text="Get Visa Services" 
                  className="w-[270px] h-[60px]" />
                </div>
              </div>

              {/* RIGHT IMAGE — desktop */}
              <div className="hidden xl:flex w-full xl:w-[50%] justify-end">
                <div className="relative w-112.5 h-98.5">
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
            <h1 className="font-space text-[18px] font-semibold text-[#1F1753] leading-6.5">
              Student Visa Assistance
            </h1>
            {/* Gap: 28px mobile */}
            <p className="mt-7 font-space text-[14px] text-[#1F1753] leading-5">
              Our experienced and free support will help you navigate through
              the complexities of visas and immigration requirements.
            </p>
            {/* Gap: 28px mobile */}
            <div className="mt-7 w-full">
              <SecondaryButton text="Get Visa Services" size="medium" className="w-full" />
            </div>
            {/* Image flush to bottom — 28px gap above */}
            <div className="relative w-full h-55 mt-7 overflow-hidden rounded-b-[20px]">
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
          <div className="w-full max-w-312.5">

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
                <p key={index} className="font-space text-[13px] xl:text-[16px] text-[#1F1753] leading-5 xl:leading-6">
                  {index + 1}. {item}
                </p>
              ))}
            </div>

          </div>
        </section>

        {/* ================= STUDENT VISA SERVICES ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-312.5">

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
                  className="bg-[#C2C3DB] rounded-xl p-7 xl:p-6 w-full xl:min-h-62.5"
                >
                  <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                    {card.title}
                  </h3>
                  <p className="mt-7 xl:mt-4 font-poppins text-[14px] xl:text-[16px] leading-5.5 text-[#333]">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ================= TYPES OF VISA ASSISTANCE ================= */}
        <section className="w-full flex justify-center py-7 xl:py-10">
          <div className="w-full max-w-312.5">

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
                <div key={i} className="flex flex-col gap-7 xl:gap-10 w-full max-w-75 xl:max-w-full">
                  <div
                    className="relative w-full rounded-xl overflow-hidden"
                    style={{ aspectRatio: "300 / 238.06" }}
                  >
                    <Image src={card.src} alt={card.alt} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-space text-[16px] xl:text-[20px] font-semibold text-[#1F1753]">
                      {card.title}
                    </h3>
                    <p className="mt-7 xl:mt-4 font-poppins text-[14px] xl:text-[16px] leading-5.5 xl:leading-6 text-[#333333]">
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
          <div className="w-full max-w-312.5">

            <h2 className="text-center font-space text-[20px] xl:text-[36px] font-semibold text-[#1F1753] leading-7 xl:leading-10">
              Hear From Our Students
            </h2>

            {/* Gap: 28px mobile → 40px desktop */}
            <div className="mt-7 xl:mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-10">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className="relative mx-auto w-full max-w-75 md:max-w-full h-60 xl:h-74 rounded-2xl overflow-hidden"
                >
                  <img
                    src={`/students/video${num}.jpg`}
                    alt={`Student ${num}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-15 h-15 xl:w-17.5 xl:h-17.5 bg-white rounded-full flex items-center justify-center shadow-md">
                      <div className="w-0 h-0 border-l-14 xl:border-l-16 border-l-[#1F1753] border-y-[9px] xl:border-y-10 border-y-transparent ml-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      

      </div>
       <HorizondalDashed />
      <YellowCTA/>
    </>
    
  );
}