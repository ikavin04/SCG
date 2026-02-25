import { poppins } from "@/app/font";
import { useState } from "react";

function InputField({
  label,
  type = "text",
  id,
  placeholder = "",
  required = true,
  ...props
}) {
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  const validate = (value) => {
    if (required && !value.trim()) {
      return `${label || "This field"} is required`;
    }
    if (
      type === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      return "Please enter a valid email address";
    }
    return "";
  };

  const handleBlur = (e) => {
    setTouched(true);
    setError(validate(e.target.value));
    props.onBlur?.(e);
  };

  const handleChange = (e) => {
    if (touched) setError(validate(e.target.value));
    props.onChange?.(e);
  };

  return (
    <div className="relative mt-5">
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
        className={`border ${poppins.className} w-70 h-10 md:w-103 md:h-14 placeholder:text-[16px] placeholder:text-[#49454F] placeholder:font-light rounded px-3 focus:outline-none
          ${error ? "border-red-500" : "border-[#79747E]"}`}
        placeholder={placeholder}
        {...props}
        onBlur={handleBlur}
        onChange={handleChange}
      />
    </div>
  );
}

export default InputField;
