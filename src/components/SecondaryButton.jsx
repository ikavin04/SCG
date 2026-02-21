"use client";

export default function SecondaryButton({
  text = "Button Text",
  size = "medium", // tiny | small | medium | large | xlarge
  onClick,
  className = "",
}) {
  const sizeStyles = {
    tiny: "text-[14px] px-[20px] py-[6px] h-[32px]",
    small: "text-[14px] px-[24px] py-[8px] h-[40px]",
    medium: "text-[16px] px-[32px] py-[10px] h-[50px]",
    large: "text-[18px] px-[36px] py-[12px] h-[60px]",
    xlarge: "text-[20px] px-[40px] py-[14px] h-[70px]",
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-full                 
        sm:w-auto             
        flex
        items-center
        justify-center
        rounded-[3px]
        bg-white
        text-[#7899CF]
        border-[2px]
        border-[#7899CF]
        font-poppins
        font-bold
        leading-normal
        transition-colors
        duration-300
        hover:bg-[#1F1753]
        hover:text-white
        hover:border-[#1F1753]
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {text}
    </button>
  );
}
