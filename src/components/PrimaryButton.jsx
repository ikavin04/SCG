"use client";

const PrimaryButton = ({
  text = "Get Free Counselling",
  size = "medium",
  onClick,
}) => {
  const sizeStyles = {
    small: {
      width: "w-[180px]",
      text: "text-[14px]",
    },
    medium: {
      width: "w-[220px]",  // 167 + padding calculation
      text: "text-[16px]",
    },
    large: {
      width: "w-[350px]",
      text: "text-[20px]",
    },
  };

  const styles = sizeStyles[size];

  return (
    <button
      onClick={onClick}
      className={`
        ${styles.width}
        h-[60px]                 /* FIXED height */
        bg-[#1F1753]
        border-[4px]
        border-[#C2C3DB]
        rounded-[5px]
        px-[26.5px]
        py-[10px]
        text-white
        ${styles.text}
        font-bold
        flex
        items-center
        justify-center
        cursor-pointer
      `}
    >
      {text}
    </button>
  );
};

export default PrimaryButton;
