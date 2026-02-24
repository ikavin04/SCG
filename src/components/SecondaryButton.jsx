"use client";

import { useState } from "react";
import InputCard from "./InputCard";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";

export default function SecondaryButton({
  text = "Button Text",
  size = "medium", // tiny | small | medium | large | xlarge
  onClick,
  className = "",
}) {
  const sizeStyles = {
    tiny:   "text-[12px] px-[10px] min-h-[40px] lg:text-[14px] lg:px-[20px] lg:min-h-[32px]",
    small:  "text-[12px] px-[10px] min-h-[40px] lg:text-[14px] lg:px-[24px] lg:min-h-[40px]",
    medium: "text-[12px] px-[10px] min-h-[40px] lg:text-[16px] lg:px-[32px] lg:min-h-[50px]",
    large:  "text-[12px] px-[10px] min-h-[40px] lg:text-[18px] lg:px-[36px] lg:min-h-[60px]",
    xlarge: "text-[12px] px-[10px] min-h-[40px] lg:text-[20px] lg:px-[40px] lg:min-h-[70px]",
  };

  const [open, setOpen] = useState(false);
    const dispatch = useDispatch()
  return (
<<<<<<< HEAD
    <>
      <button
        onClick={() => { dispatch(toggleModel())  }}
        className={`                          
=======
    <button
      onClick={onClick}
      className={`
>>>>>>> main
        flex
        items-center
        justify-center
        text-center
        rounded-[5px]
        bg-white
        text-[#7899CF]
        border-2
        border-[#7899CF]
        font-poppins
        font-bold
        leading-snug
        transition-colors
        duration-300
        hover:bg-[#1F1753]
        hover:text-white
        hover:border-[#1F1753]
<<<<<<< HEAD
        cursor-pointer
=======
        whitespace-normal
        break-words
        ${sizeStyles[size] ?? sizeStyles.medium}
>>>>>>> main
        ${className}
      `}
      >
        {text}
      </button>

      {open && <InputCard onClose={() => setOpen(false)} />}
    </>
  );
}