"use client";

export default function SecondaryButton({
  text = "Check Your Eligibility",
  size = "medium",
  onClick,
}) {
  const sizeClasses =
    size === "small"
      ? "w-[160px] h-[50px] text-[14px]"
      : size === "large"
      ? "w-[260px] h-[70px] text-[18px]"
      : "w-[220px] h-[60px] text-[16px]"; // medium default

  return (
    <button
      onClick={onClick}
      className={`
        ${sizeClasses}
        rounded-[5px]
        bg-white
        text-[#7899CF]
        border-[2px]
        border-[#7899CF]
        px-[26.5px]
        py-[10px]
        flex
        items-center
        justify-center
        font-medium
        cursor-pointer
        transition-colors
        duration-300
        hover:bg-[#1F1753]
        hover:text-white
        hover:border-[#1F1753]
      `}
    >
      {text}
    </button>
  );
}
