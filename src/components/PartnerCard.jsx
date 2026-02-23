import Image from "next/image";

const PartnerCard = ({
  logo,
  alt = "Partner Logo",
}) => {
  return (
    <div
      className="
        md:w-55
        w-25
        h-10
        md:h-20
        bg-[#FAFAFA]
        md:border 
        border-gray-300
        rounded
        flex
        items-center
        justify-center
        mx-auto
        transition
        duration-200
      "
    >
      <Image
        width={100}
        height={100}
        src={logo}
        alt={alt}
        className="object-contain md:w-24  md:h-16 w-15 h-8"
      />
    </div>
  );
};

export default PartnerCard;
