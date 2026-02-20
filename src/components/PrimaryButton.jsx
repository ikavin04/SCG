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
<<<<<<< HEAD
      desktopWidth: "lg:w-[220px]",
      text: "text-[16px]",
=======
      width: "w-[220px]", // 167 + padding calculation
      text: "text-[14px]",
>>>>>>> cd77400a35ce9c2bec2dde65e618317bbc334bf6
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
<<<<<<< HEAD
        w-full                 /* Mobile full width */
        sm:w-[70%]             /* Small tablet */
        md:w-[50%]             /* Tablet */
        ${styles.desktopWidth} /* Desktop exact size */
        h-[60px]
=======
        sm:w-45
        sm:text-[14px]
         md:w-55
         md:text-[14px]
        h-15                 
>>>>>>> cd77400a35ce9c2bec2dde65e618317bbc334bf6
        bg-[#1F1753]
        border-4
        border-[#C2C3DB]
        rounded-[5px]
        px-[26.5px]
        py-2.5
        text-white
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
