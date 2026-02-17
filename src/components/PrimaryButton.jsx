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
      width: "w-[220px]",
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
        h-15
        bg-[#1F1753]
        border-4
        border-[#C2C3DB]
        rounded-md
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
