"use client";

import { useState } from "react";

const IndiaAbroadToggle = ({
  size = "medium",
  defaultValue = "india",
  onChange,
  value,
}) => {
  const [active, setActive] = useState(defaultValue);

  const sizeStyles = {
    small: {
      container: "w-[260px] h-[40px]",
      slider: "h-[32px]",
      text: "text-[14px]",
      padding: "p-[4px]",
    },
    medium: {
      container: "w-[215px] h-[40px] md:w-[340px] md:h-[50px]",
      slider: "h-[32px] md:h-[42px]",
      text: "text-[12px] md:text-[16px]",
      padding: "p-[4px]",
    },
    large: {
      container: "w-[420px] h-[60px]",
      slider: "h-[52px]",
      text: "text-[18px]",
      padding: "p-[4px]",
    },
  };

  const styles = sizeStyles[size];

  return (
    <div className="flex justify-center my-6 ">
      <div
        className={`
          relative
          ${styles.container}
          bg-[#E7E7F0]
          rounded-xl
          ${styles.padding}
          flex
        `}
      >
        {/* Sliding Background */}
        <div
          className={`
            absolute
            top-1
            left-1
            w-[calc(50%-4px)]
            ${styles.slider}
            bg-[#1F1753]
            rounded-[10px]
            transition-all
            duration-300
            ease-in-out
            ${value === "abroad" ? "translate-x-full" : ""}
          `}
        />

        {/* India */}
        <button
          onClick={() => onChange("india")}
          className={`
            flex-1
            z-10
            font-semibold
            ${styles.text}
            transition-colors
            duration-300
            ${value === "india" ? "text-white" : "text-gray-500"}
          `}
        >
          India
        </button>

        {/* Abroad */}
        <button
          onClick={() => onChange("abroad")}
          className={`
            flex-1
            z-10
            font-semibold
            ${styles.text}
            transition-colors
            duration-300
            ${value === "abroad" ? "text-white" : "text-gray-500"}
          `}
        >
          Abroad
        </button>
      </div>
    </div>
  );
};

export default IndiaAbroadToggle;
