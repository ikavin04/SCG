"use client";

import Image from "next/image";
import SecondaryButton from "../../../components/SecondaryButton";

export default function VisaAssistancePage() {
  return (
    <>

      {/* ================= HERO SECTION ================= */}
<section className="w-full bg-white flex justify-center py-16 px-4">
  <div className="w-full max-w-[1300px] bg-[#ECECF2] rounded-[20px] px-[80px] pt-[90px] pb-[80px] flex flex-col lg:flex-row justify-between">

    {/* LEFT CONTENT */}
    <div className="w-full lg:w-[60%]">

      <h1 className="font-space text-[36px] font-semibold text-[#1F1753] leading-[48px] max-w-[522px]">
        Student Visa Assistance
      </h1>

      <p className="mt-[24px] font-space text-[20px] font-medium text-[#1F1753] leading-[30px] max-w-[461px]">
        Our experienced and free support will help you navigate through
        the complexities of visas and immigration requirements.
      </p>

      <div className="mt-[32px]">
        <SecondaryButton
          text="Get Visa Services"
          size="medium"
        />
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div className="w-full lg:w-[50%] flex justify-end mt-[60px] lg:mt-0">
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
      <section className="w-full bg-white pt-[80px] pb-[120px]">
  <div className="max-w-[1200px] mx-auto px-[80px]">
    <h2 className="font-space text-[24px] font-semibold text-[#1F1753]">
      How it Works?
    </h2>

    <div className="mt-[40px] flex flex-col gap-[16px]">
      {["Student Document Checklist", "Verification of Student Documents", "Application Process for Study Abroad", "Preparing for a Study Abroad Interview"].map((item, index) => (
        <p key={index} className="font-space text-[20px] text-[#1F1753] leading-[26px]">
          {index + 1}. {item}
        </p>
      ))}
    </div>
  </div>
</section>


      {/* ================= STUDENT VISA SERVICES ================= */}
      <section className="w-full bg-white flex justify-center pb-[120px] px-4">
        <div className="w-full max-w-[1300px]">

          <h2 className="font-space text-[24px] font-semibold text-[#1F1753]">
            Student Visa Services
          </h2>

          {/* SERVICE CARDS GRID */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px]">

            {/* CARD 1 */}
            <div className="bg-[#C2C3DB] rounded-[12px] p-6">
              <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
                Student Visa Application
              </h3>
              <p className="mt-4 font-poppins text-[16px] leading-[22px] text-[#333]">
                In the first step of your study abroad application, you must apply for a
                student visa, which implies that you are eligible to travel to a
                particular country to pursue your intended studies.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="bg-[#C2C3DB] rounded-[12px] p-6">
              <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
                Guided Assistance
              </h3>
              <p className="mt-4 font-poppins text-[16px] leading-[22px] text-[#333]">
                The process of applying for a student visa can be complicated.
                We can act as your guide and help you get the student visa with
                precision, if you don’t know what to do.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-[#C2C3DB] rounded-[12px] p-6">
              <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
                Varied Requirements
              </h3>
              <p className="mt-4 font-poppins text-[16px] leading-[22px] text-[#333]">
                The requirements for obtaining the visa vary from country to country.
                The visa officers check the authenticity of your documents and your
                financial ability to study in a particular country.
              </p>
            </div>

            {/* CARD 4 */}
            <div className="bg-[#C2C3DB] rounded-[12px] p-6">
              <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
                Evaluating Your Candidature
              </h3>
              <p className="mt-4 font-poppins text-[16px] leading-[22px] text-[#333]">
                Usually, the visa officers are interested in evaluating your
                candidature, your motivation for studying abroad, and how you
                will manage life abroad.
              </p>
            </div>

            {/* CARD 5 */}
            <div className="bg-[#C2C3DB] rounded-[12px] p-6">
              <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
                Avoiding Rejection
              </h3>
              <p className="mt-4 font-poppins text-[16px] leading-[22px] text-[#333]">
                Our experience has given us insight into the reasons for visa
                rejections. You can avoid the most common or even the most
                challenging mistakes with our help.
              </p>
            </div>

            {/* CARD 6 */}
            <div className="bg-[#C2C3DB] rounded-[12px] p-6">
              <h3 className="font-space text-[20px] font-semibold text-[#1F1753]">
                Peace of Mind
              </h3>
              <p className="mt-4 font-poppins text-[16px] leading-[22px] text-[#333]">
                Additionally, we have helped many students who had their visa
                applications rejected. Following the best practices will not
                only ensure that you receive your visa approval quickly, but you
                will also have peace of mind.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= TYPES OF VISA ASSISTANCE ================= */}
<section className="w-full bg-white flex justify-center pb-[120px] px-4">
  <div className="w-full max-w-[1300px]">

    {/* Section Heading */}
    <h2 className="font-space text-[24px] font-semibold text-[#1F1753]">
      Types of Visa Assistance
    </h2>

    {/* Cards Grid */}
    <div className="mt-[40px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">

      {/* CARD 1 */}
      <div>
        {/* Image */}
        <div className="relative w-full h-[220px] rounded-[12px] overflow-hidden">
          <Image
            src="/service/visitor-visa.png"
            alt="Visitor Visa"
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <h3 className="mt-[20px] font-space text-[20px] font-semibold text-[#1F1753]">
          Visitor visa
        </h3>

        <p className="mt-[12px] font-poppins text-[16px] leading-[24px] text-[#333333]">
          We can assist you in applying for a visitor visa. Having offices
          at both ends of the process, we offer high-quality service in the
          region. This option allows you to invite your friends and family
          to visit you in Canada.
        </p>
      </div>

      {/* CARD 2 */}
      <div>
        <div className="relative w-full h-[220px] rounded-[12px] overflow-hidden">
          <Image
            src="/service/super-visa.png"
            alt="Parent and Grandparent Super Visa"
            fill
            className="object-cover"
          />
        </div>

        <h3 className="mt-[20px] font-space text-[20px] font-semibold text-[#1F1753]">
          Parent and grandparent super visa
        </h3>

        <p className="mt-[12px] font-poppins text-[16px] leading-[24px] text-[#333333]">
          A super visa is available for parents and grandparents to come to
          Canada based on their family relationship with their child or
          grandchild. We can help you in applying for this visa. This visa
          is valid for visits above six months and up to five (At present,
          it is mentioned two years).
        </p>
      </div>

      {/* CARD 3 */}
      <div>
        <div className="relative w-full h-[220px] rounded-[12px] overflow-hidden">
          <Image
            src="/service/convocation-visa.png"
            alt="Convocation Visa"
            fill
            className="object-cover"
          />
        </div>

        <h3 className="mt-[20px] font-space text-[20px] font-semibold text-[#1F1753]">
          Convocation visa
        </h3>

        <p className="mt-[12px] font-poppins text-[16px] leading-[24px] text-[#333333]">
          A graduation ceremony is a memorable event for all students.
          Do you want your parents or siblings to be near you when you
          graduate from Canada? Our firm can help you apply for this visa
          on behalf of your parents/siblings.
        </p>
      </div>

    </div>
  </div>
</section>
                  {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="w-full bg-white flex justify-center pb-[120px] px-4 py-[50px]">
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

    </>
  );
}
