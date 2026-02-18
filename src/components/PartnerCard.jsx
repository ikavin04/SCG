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
        w-[350px]
        h-[100px]
        bg-[#ECECEC]
        rounded-[16px]
        flex
        items-center
        justify-center
        transition
        duration-200
      "
    >
      <img
        src={logo}
        alt={alt}
        style={{ width: logoWidth, height: logoHeight }}
        className="object-contain"
      />
    </div>
  );
};

export default PartnerCard;
