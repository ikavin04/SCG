"use client";

import { useState } from "react";

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-130">
      {/* Question Box */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="
          h-22.5
          bg-white
          border
          border-[#BBBBBB]
          rounded-[10px]
          flex
          items-center
          justify-between
          px-6
          cursor-pointer
        "
      >
        <p className="text-[17px] font-medium text-black">{question}</p>

        <span className="text-[22px] font-semibold">{isOpen ? "−" : "+"}</span>
      </div>
      {/* Answer Box */}
      {isOpen && (
        <div
          className="
            mt-3
            border
            border-[#BBBBBB]
            rounded-[10px]
            bg-white
            px-6
            py-6
            text-[15px]
            text-gray-700
            leading-relaxed
          "
        >
          {answer}
        </div>
      )}
    </div>
  );
};

export default AccordionItem;
