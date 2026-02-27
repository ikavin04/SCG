"use client";
import { poppins } from "@/app/font";
import { IoIosArrowDown, IoIosClose } from "react-icons/io";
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
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  const filtered = options.filter((opt) =>
    opt.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    function handleClickOutside(event) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearch("");
        if (!selected && required && touched) {
          setError(`${label || "This field"} is required`);
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selected, required, label, touched]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSelect = (val) => {
    setSelected(val);
    setSearch("");
    setError("");
    setTouched(true);
    if (onChange) onChange(val);
    setIsOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setSelected("");
    setSearch("");
    if (onChange) onChange("");
  };

  return (
    <div className="relative mt-5 w-full box-border" ref={wrapperRef}>
      {label && (
        <label
          htmlFor={id}
          className={`${poppins.className} text-[13px] absolute -top-2.5 left-3 px-0.5 bg-white z-10
            ${error ? "text-red-500" : "text-[#49454F]"}`}
        >
          {error ? error : label}
          {!error && required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div
        className={`border ${poppins.className} w-70 h-10 md:w-103 md:h-14 flex justify-between items-center rounded px-3 cursor-pointer
          ${error ? "border-red-500" : "border-[#79747E]"} w-full`}
        onClick={() => {
          setIsOpen(!isOpen);
          setTouched(true);
        }}
      >
        {isOpen ? (
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            placeholder={selected || placeholder}
            className={`flex-1 outline-none text-[16px] text-[#49454F] font-light bg-transparent ${poppins.className} w-full w-full box-border`}
          />
        ) : (
          <span
            className={`text-[16px] flex-1 ${selected ? "text-[#49454F]" : "font-light text-[#49454F]"}`}
          >
            {selected || placeholder}
          </span>
        )}

        <div className="flex items-center gap-1">
          {selected && !isOpen && (
            <IoIosClose
              size={20}
              className="text-[#79747E] hover:text-red-400 transition-colors"
              onClick={handleClear}
            />
          )}
          <IoIosArrowDown
            size={18}
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-40 flex flex-col w-full max-h-56 overflow-y-auto bg-white shadow-lg rounded">
          {filtered.length > 0 ? (
            filtered.map((option, index) => (
              <span
                key={index}
                className={`py-2 p-1.5 hover:bg-[#EDEDED] text-[#49454F] transition-all ${poppins.className}
                  ${selected === option ? "bg-[#EDEDED] font-medium" : ""}`}
                onClick={() => handleSelect(option)}
              >
                {option}
              </span>
            ))
          ) : (
            <span
              className={`py-2 px-3 text-[#49454F] text-[14px] font-light ${poppins.className}`}
            >
              No results found
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default SelecteInputField;
