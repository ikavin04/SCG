"use client";

import { useState } from "react";
import InputCard from "./InputCard";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";

const PrimaryButton = ({
  text = "Get Free Counselling",
  size = "medium",
  onClick,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  return (
    <>
      <button
        onClick={
          onClick
            ? () => onClick()
            : () => {
                dispatch(toggleModel());
              }
        }
        className={`
        sm:text-[14px]
         md:text-[14px]
        bg-[#1F1753]
        border-4
        border-[#C2C3DB]
        rounded-[5px]
        px-[2.5px]
        py-2.5
        text-white
        font-bold
        flex
        items-center
        justify-center
        cursor-pointer
        ${className}
      `}
      >
        {text}
      </button>
      {/* {open && <InputCard onClose={() => setOpen(false)} />} */}
    </>
  );
};

export default PrimaryButton;
