"use client";
import { poppins } from "@/app/font";
import { useState, useEffect, useRef } from "react";

function InputField({
  label,
  type = "text",
  id,
  placeholder = "",
  required = true,
  forceValidate = false,
  value,
  onChange,
  onBlur,
  varient = null,
  ...props
}) {
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const isFirstRender = useRef(true);

  const validate = (val) => {
    if (required && !String(val || "").trim()) {
      return `${label || "This field"} is required`;
    }
    if (type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return "Please enter a valid email address";
    }
    if (
      varient === "mobile" &&
      val &&
      !/^(?:\+91|0)?[6-9][0-9]{9}$/.test(val)
    ) {
      return "Please enter a valid number";
    }
    if (
      varient === "personName" &&
      val &&
      !/^(?=.{3,}$)[A-Za-z]+(?:\.?\s?[A-Za-z]+)*$/.test(val)
    ) {
      return "Please enter a valid name";
    }
    return "";
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!forceValidate) return;
    setTouched(true);
    setError(validate(value || ""));
  }, [forceValidate]);

  const handleBlur = (e) => {
    setTouched(true);
    setError(validate(e.target.value));
    onBlur?.(e);
  };

  const handleChange = (e) => {
    if (touched) setError(validate(e.target.value));
    onChange?.(e);
  };

  return (
    <div className="relative mt-5 w-full box-border">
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
      <input
        type={type}
        id={id}
        value={value}
        className={`border ${poppins.className} w-70 h-10 md:w-103 md:h-14 placeholder:text-[16px] placeholder:text-[#49454F] placeholder:font-light rounded px-3 focus:outline-none
          ${error ? "border-red-500" : "border-[#79747E]"} w-full box-border`}
        placeholder={placeholder}
        {...props}
        onBlur={handleBlur}
        onChange={handleChange}
      />
    </div>
  );
}

export default InputField;
