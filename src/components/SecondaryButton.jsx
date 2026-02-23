"use client";

export default function SecondaryButton({
  text = "Button Text",
  size = "medium", // tiny | small | medium | large | xlarge
  onClick,
  className = "",
}) {
  const sizeStyles = {
    tiny:   "text-[12px] px-[10px] h-[40px] lg:text-[14px] lg:px-[20px] lg:h-[32px]",
    small:  "text-[12px] px-[10px] h-[40px] lg:text-[14px] lg:px-[24px] lg:h-[40px]",
    medium: "text-[12px] px-[10px] h-[40px] lg:text-[16px] lg:px-[32px] lg:h-[50px]",
    large:  "text-[12px] px-[10px] h-[40px] lg:text-[18px] lg:px-[36px] lg:h-[60px]",
    xlarge: "text-[12px] px-[10px] h-[40px] lg:text-[20px] lg:px-[40px] lg:h-[70px]",
  };

  return (
    <button
      onClick={onClick}
      className={`
        flex
        items-center
        justify-center
        rounded-[5px]
        bg-white
        text-[#7899CF]
        border-2
        border-[#7899CF]
        font-poppins
        font-bold
        leading-normal
        transition-colors
        duration-300
        hover:bg-[#1F1753]
        hover:text-white
        hover:border-[#1F1753]
        ${sizeStyles[size] ?? sizeStyles.medium}
        ${className}
      `}
    >
      {text}
    </button>
  );
}