import React from "react";

const PartnerCard = ({ logo, alt = "Partner Logo" }) => {
  return (
    <div
      className="
        w-55
        h-20
        bg-[#FAFAFA]
        border
        border-[#D9D9D9]
        rounded-[5px]
        flex
        items-center
        justify-center
        hover:shadow-md
        transition
        duration-200
      "
    >
      <img src={logo} alt={alt} className="max-h-15 object-contain" />
    </div>
  );
};

export default PartnerCard;
