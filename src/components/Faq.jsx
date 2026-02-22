import React from "react";
import AccordionItem from "./AccordionItem";
import HeadingComponent from "./HeadingComponent";

function Faq() {
  const data = [
    {
      question: "How much does it cost to Study abroad?",
      answer:
        "Regardless of the country, students can be expected to spend around Rs. 30-32 lakh per year studying abroad. This would include tuition fees of Rs. 15-20 lakh and living expenses of Rs. 10-12 lakh. The cost of studying abroad depends on the selected country, course, and the university. For instance",
    },
    {
      question: "Is it better to study in India or Abroad?",
      answer:
        "Choosing between studying in India or abroad depends on your goals, budget, and career plans. Studying in India is generally more affordable and keeps you closer to family, while studying abroad offers global exposure and international career opportunities. The better option depends on your personal priorities and long-term aspirations.",
    },
    {
      question: "Is IELTS required for Indian students to study in Russia?",
      answer:
        "IELTS is usually not required for Indian students to study in Russia. Most universities accept students without IELTS if they can show proof of English proficiency. However, requirements may vary by university and course.",
    },
    {
      question: "Are Russian degrees valid in India?",
      answer:
        "Yes, Russian degrees are valid in India if the university is officially recognized. For medical graduates, approval from the National Medical Commission and qualifying the required screening test is necessary. For other courses, recognition depends on the university and employer requirements.",
    },
    {
      question: "Is it better to study in India or Abroad?",
      answer:
        "Whether it is better to study in India or abroad depends on your goals, budget, and career plans. Studying in India is usually more affordable and suitable for those planning to build a career locally, while studying abroad offers global exposure and wider international opportunities. The right choice depends on your personal priorities and long-term aspirations.",
    },
    {
      question: "Is it better to study in India or Abroad?",
      answer:
        "Whether it is better to study in India or abroad depends on your goals, budget, and career plans. Studying in India is usually more affordable and suitable for those planning to build a career locally, while studying abroad offers global exposure and wider international opportunities. The right choice depends on your personal priorities and long-term aspirations.",
    },
  ];
  return (
    <>
      <section className="w-full py-10 md:pt-30 md:pb-30 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        <div className="md:pb-25 pb-10">
          <HeadingComponent text="FAQ" className="w-34" />
        </div>
        <div className="flex gap-6 md:gap-10 flex-col md:flex-row mx-4 md:mx-20">
          <div className="flex flex-col gap-6 md:gap-10">
            {data.slice(0, 3).map((value, index) => (
              <AccordionItem
                key={index}
                question={value.question}
                answer={value.answer}
              />
            ))}
          </div>
          <div className="flex flex-col gap-6 md:gap-10">
            {data.slice(3, 6).map((value, index) => (
              <AccordionItem
                key={index}
                question={value.question}
                answer={value.answer}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Faq;
