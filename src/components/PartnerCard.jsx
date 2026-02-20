import React from "react";

const PartnerCard = ({
  logo,
  alt = "Partner Logo",
  logoWidth = "auto",
  logoHeight = "40px",
}) => {
  return (
    <div
      className="
        w-full
        max-w-[350px]
        h-[80px]
        sm:h-[90px]
        lg:h-[100px]
        bg-[#ECECEC]
        rounded-[16px]
        flex
        items-center
        justify-center
        mx-auto
        transition
        duration-200
      "
    >
      <img
        src={logo}
        alt={alt}
        style={{ width: logoWidth, height: logoHeight }}
        className="object-contain max-w-[80%] h-auto"
      />
    </div>
  );
};

export default PartnerCard;
