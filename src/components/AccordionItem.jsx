"use client";

import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="">
      {/* Question Box */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="

            w-fit
            h-15
          md:w-145.75

          md:h-25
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
        <p className="text-[16px] md:text-[20px] font-medium text-black">{question}</p>

        <span className="text-[22px] font-semibold">
          {isOpen ? (
            <FaMinus size={18} className="text-black" />
          ) : (
            <FaPlus size={18} className="text-black" />
          )}
        </span>
      </div>
      {/* Answer Box */}
      {isOpen && (
        <div
          className="
            mt-3
            border
           w-fit
              md:w-145.75
            border-[#BBBBBB]
            rounded-[10px]
            bg-white
            px-6
            py-6
            text-[12px]
            md:text-[18px]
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
