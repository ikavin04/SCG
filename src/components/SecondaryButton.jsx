"use client";

const SecondaryButton = ({
  text = "Let's discuss",
  size = "small",
  onClick,
}) => {
  const sizeStyles = {
    small: {
      width: "w-[120px]",

      text: "text-[14px]",
    },
    medium: {
      width: "w-[150px]",
      text: "text-[16px]",
    },
    large: {
      width: "w-[200px]",
      text: "text-[18px]",
    },
  };

  const styles = sizeStyles[size];

  return (
    <button
      onClick={onClick}
      className={`
        ${styles.width}
        h-10
        rounded-[5px]
        flex
        items-center
        justify-center
        ${styles.text}
        font-medium
        bg-white
        text-[#7899CF]
        border-2
        border-[#7899CF]
        transition-all
        duration-200
        hover:bg-[#1F1753]
        hover:text-white
        hover:border-[#1F1753]
      `}
    >
      {text}
    </button>
  );
};

export default SecondaryButton;
