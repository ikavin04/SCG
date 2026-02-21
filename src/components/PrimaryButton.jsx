"use client";

const PrimaryButton = ({
  text = "Get Free Counselling",
  size = "medium",
  onClick,
  className
}) => {
  // const sizeStyles = {
  //   small: {
  //     width: "w-[180px]",
  //     text: "text-[14px]",
  //   },
  //   medium: {
  //     width: "w-[220px]", // 167 + padding calculation
  //     text: "text-[14px]",
  //   },
  //   large: {
  //     width: "w-[350px]",
  //     text: "text-[20px]",
  //   },
  // };

  // const styles = sizeStyles[size];

  return (
    <button
      onClick={onClick}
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
  );
};

export default PrimaryButton;
