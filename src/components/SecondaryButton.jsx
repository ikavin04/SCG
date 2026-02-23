"use client";

export default function SecondaryButton({
  text = "Button Text",
  size = "medium", // tiny | small | medium | large | xlarge
  onClick,
  className = "",
}) {
  const sizeStyles = {
    tiny:   "text-[12px] sm:text-[13px] lg:text-[14px] w-[180px] sm:w-auto px-[14px] sm:px-[16px] lg:px-[20px] h-[28px] sm:h-[30px] lg:h-[32px]",
    small:  "text-[13px] sm:text-[13px] lg:text-[14px] w-[200px] sm:w-auto px-[18px] sm:px-[20px] lg:px-[24px] h-[36px] sm:h-[38px] lg:h-[40px]",
    medium: "text-[14px] sm:text-[15px] lg:text-[16px] w-[270px] sm:w-auto px-[22px] sm:px-[26px] lg:px-[32px] h-[40px] sm:h-[47px] lg:h-[50px]",
    large:  "text-[15px] sm:text-[16px] lg:text-[18px] w-[270px] sm:w-auto px-[26px] sm:px-[30px] lg:px-[36px] h-[52px] sm:h-[56px] lg:h-[60px]",
    xlarge: "text-[16px] sm:text-[18px] lg:text-[20px] w-[270px] sm:w-auto px-[28px] sm:px-[34px] lg:px-[40px] h-[58px] sm:h-[64px] lg:h-[70px]",
  };

  return (
    <button
      onClick={onClick}
      className={`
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