import { poppins } from "@/app/font";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoIosArrowForward } from "react-icons/io";

function BreadCrumd() {
  const pathName = usePathname();
  const location = pathName.split("/").filter((x) => x);
  let breadCrumb = "";

  // const newLocation = location.length >= 2 ? location.slice(1) : location;
  const newLocation = location.length >= 2 ? location.slice(1) : location;

  const routeLabels = {
    about: "About us",
    // add more custom labels here as needed
  };

  const formatSegment = (segment) =>
    routeLabels[segment.toLowerCase()] ||
    segment
      .split("-")
      .join(" ")
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const formattedLocation = newLocation.map(formatSegment);

  return (
    <>
      <div className={`flex items-start gap-1 ${poppins.className}`}>
        {formattedLocation.length > 0 && (
          <Link href="/" className="text-[#9C9C9C] text-[16px] font-normal">
            Home
          </Link>
        )}
        {formattedLocation?.map((value, index) => {
          breadCrumb += `/${value}`;
          const isLast = index === formattedLocation.length - 1;
          return isLast ? (
            <div
              key={breadCrumb}
              className="flex items-center gap-1 text-[#1F1753] text-[16px] font-bold"
            >
              <IoIosArrowForward className="text-[#9C9C9C]" />
              <span>{value}</span>
            </div>
          ) : (
            <Link
              key={breadCrumb}
              href={breadCrumb}
              className="flex items-center text-[#9C9C9C] text-[16px] font-normal"
            >
              <IoIosArrowForward className="text-[#9C9C9C]" />
              {value}
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default BreadCrumd;
