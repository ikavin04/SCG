"use client";

const PrimaryButton = ({
  text = "Get Free Counselling",
  size = "medium",
  onClick,
}) => {
  const sizeStyles = {
    small: {
      desktopWidth: "lg:w-[180px]",
      text: "text-[14px]",
    },
    medium: {
      desktopWidth: "lg:w-[220px]",
      text: "text-[16px]",
    },
    large: {
      desktopWidth: "lg:w-[350px]",
      text: "text-[20px]",
    },
  };

  const styles = sizeStyles[size];

  return (
    <button
      onClick={onClick}
      className={`
        w-full                 /* Mobile full width */
        sm:w-[70%]             /* Small tablet */
        md:w-[50%]             /* Tablet */
        ${styles.desktopWidth} /* Desktop exact size */
        h-[60px]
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
        transition-colors
        duration-300
        hover:bg-[#2A226B]
      `}
    >
      {text}
    </button>
  );
};

export default PrimaryButton;
