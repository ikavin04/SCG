"use client";
import { poppins } from "@/app/font";
import { IoIosArrowDown } from "react-icons/io";

import React, { useEffect, useRef, useState } from "react";
const Data = [
  "Study Abroad - MBBS",
  "Medical Courses - India",
  "Paramedical Courses - India",
  "Engineering Courses - India",
  "Arts & Science - India",
  "PG Courses - India",
];
function SelecteInputField({
  label = "",
  id,
  onChange,
  placeholder="",
  value,
  options = [],
  ...props
}) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (!wrapperRef.current) return;

      if (!wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className=" relative mt-5" ref={wrapperRef}>
        {label && (
          <label
            htmlFor={id}
            className={`${poppins.className} text-[13px] border-[#79747E] text-[#49454F] absolute -top-2.5 left-3 px-0.5  bg-white`}
          >
            {label}
          </label>
        )}
        <div
          className={`border ${poppins.className} w-70 h-10 md:w-103 md:h-14 border-[#79747E] flex justify-between items-center rounded px-3 `}
          {...props}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="font-light text-[#49454F] text-[16px]">
            {value || placeholder}
          </span>
          <IoIosArrowDown size={18} className="font-light text-black" />
        </div>
        {isOpen && (
          <div className="absolute z-10 flex flex-col w-70 md:w-103 h-fit  border-[#79747E] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.25)] rounded">
            {options?.map((value, index) => (
              <span
                key={index}
                className={`py-2 p-1.5 hover:bg-[#EDEDED] text-[#49454F]  transition-all ${poppins.className}`}
                onClick={() => {
                  if (onChange) onChange(value);
                  setIsOpen(false);
                }}
              >
                {value}
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default SelecteInputField;
