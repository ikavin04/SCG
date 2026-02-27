const HeadingComponent = ({
  text = "Our Trusted Partners",
  className=""
}) => {
  return (
    <div className="flex justify-center ">
      <div
        className={`
          flex
          items-center
          justify-center
          bg-[#E7E7F0]
          border
          border-dashed
          border-gray-400
          rounded-full
          px-6.75 
          py-2
          text-[18px]
          md:h-14
          md:text-[20px]
          ${className}
        `}
      >
        <h2 className="text-[#1F1753] font-semibold">{text}</h2>
      </div>
    </div>
  );
};

export default HeadingComponent;
