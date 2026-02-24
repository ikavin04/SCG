import { poppins } from "@/app/font";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoIosArrowForward } from "react-icons/io";

function BreadCrumd() {
  const pathName = usePathname();
  const location = pathName.split("/").filter((x) => x);
  let breadCrumb = "";

  const newLocation = location.length >= 2 ? location.slice(1) : location;

  const locationIndex = newLocation.length >= 2 ? 1 : 0;

  const formattedLocation = newLocation[locationIndex]
    .split("-")
    .join(" ")
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  newLocation[newLocation.length - 1] = formattedLocation;
  return (
    <>
      <div className={`flex items-start gap-1 ${poppins.className}`}>
        {newLocation.length > 0 && (
          <Link href="/" className="text-[#9C9C9C] text-[16px] font-normal">
            Home
          </Link>
        )}
        {newLocation?.map((value, index) => {
          breadCrumb += `/${value}`;
          const isLast = index === newLocation.length - 1;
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
