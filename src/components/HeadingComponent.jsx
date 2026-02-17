const HeadingComponent = ({
  text = "Our Trusted Partners",
  size = "medium", // small | medium | large
}) => {
  const sizeStyles = {
    small: "px-[35px] py-[8px] text-[16px]",
  };

  return (
    <div className="flex justify-center my-8">
      <div
        className={`
          inline-flex
          items-center
          justify-center
          bg-[#E7E7F0]
          border
          border-dashed
          border-gray-400
          rounded-full
          ${sizeStyles[size]}
        `}
      >
        <h2 className="text-[#1F1753] font-semibold">{text}</h2>
      </div>
    </div>
  );
};

export default HeadingComponent;
