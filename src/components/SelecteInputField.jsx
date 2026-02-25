"use client";
import { poppins } from "@/app/font";
import { IoIosArrowDown } from "react-icons/io";
import React, { useEffect, useRef, useState } from "react";

function SelecteInputField({
  label = "",
  id,
  onChange,
  placeholder = "",
  value,
  required = true,
  options = [],
  ...props
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(value || "");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
        if (!selected && required && touched) {
          setError(`${label || "This field"} is required`);
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selected, required, label, touched]);

  const handleSelect = (val) => {
    setSelected(val);
    setError("");
    setTouched(true);
    if (onChange) onChange(val);
    setIsOpen(false);
  };

  return (
    <div className="relative mt-5" ref={wrapperRef}>
      {label && (
        <label
          htmlFor={id}
          className={`${poppins.className} text-[13px] absolute -top-2.5 left-3 px-0.5 bg-white
            ${error ? "text-red-500" : "text-[#49454F]"}`}
        >
          {error ? error : label}
          {!error && required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div
        className={`border ${poppins.className} w-70 h-10 md:w-103 md:h-14 flex justify-between items-center rounded px-3 cursor-pointer
          ${error ? "border-red-500" : "border-[#79747E]"}`}
        {...props}
        onClick={() => {
          setIsOpen(!isOpen);
          setTouched(true);
        }}
      >
        <span
          className={`text-[16px] ${selected ? "" : "font-light text-[#49454F] "}`}
        >
          {selected || placeholder}
        </span>
        <IoIosArrowDown
          size={18}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </div>
      {isOpen && (
        <div className="absolute z-10 flex flex-col w-full max-h-56 overflow-y-auto bg-white shadow-lg rounded">
          {options?.map((option, index) => (
            <span
              key={index}
              className={`py-2 p-1.5 hover:bg-[#EDEDED] text-[#49454F] transition-all ${poppins.className}
                ${selected === option ? "bg-[#EDEDED] font-medium" : ""}`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default SelecteInputField;
