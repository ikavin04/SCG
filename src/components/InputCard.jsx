import React from "react";
import img from "@/assets/popImg.png";
import img2 from "@/assets/popup.png";
import Image from "next/image";
import SelecteInputField from "./SelecteInputField";
import InputField from "./InputField";
import PrimaryButton from "./PrimaryButton";
import { poppins } from "@/app/font";
import { MdOutlineLocalPhone } from "react-icons/md";
import { IoClose } from "react-icons/io5";

function InputCard({ onClose }) {
  const districts = [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Salem",
    "Tiruchirappalli",
    "Tirunelveli",
    "Erode",
    "Vellore",
    "Thanjavur",
    "Kanchipuram",
  ];

  const indianStates = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ];
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />
        {/* model card */}
        <div className="w-85 h-140.5 md:w-243 md:h-180.75 grid  grid-cols-1 md:grid-cols-2 bg-[#FFFFFF] rounded-[10px] shadow-[0_20px_90px_rgba(0,0,0,0.3)] relative">
          <IoClose
            size={22}
            className="absolute text-black right-4 top-4 cursor-pointer"
            onClick={onClose}
          />
          <div className="hidden md:block">
            <Image
              src={img}
              alt="image..."
              className="w-115 h-180.75 rounded-s-[10px] "
            />
          </div>
          <div className="px-5 py-15 md:pt-14.25 md:pr-16 md:pl-4">
            <Image
              src={img2}
              alt="image..."
              className="w-70 h-16.5 md:w-103 md:h-22.75"
            />
            <InputField label="Name" id="Name" placeholder="Enter your name" />
            <InputField
              label="Mobile Number"
              type="number"
              id="Name"
              placeholder="Enter your number"
            />
            <div className="hidden md:block">
              <InputField
                label="NEEt Score"
                type="number"
                id="Name"
                placeholder="Enter your NEET Score"
              />
            </div>
            <SelecteInputField
              label="District"
              options={districts}
              placeholder="Choose District"
              required={false}
            />
            <SelecteInputField
              label="State"
              options={indianStates}
              placeholder="Choose State"
              required={false}
            />
            <PrimaryButton
              text="Get Free Counselling"
              className={`md:w-103 md:h-15 mt-5.75 w-70 h-16 text-[18px] md:mt-5 ${poppins.className} font-medium md:text-[14px]`}
            />
            <p
              className={`text-[12px] md:text-[16px] pl-1 font-light text-black ${poppins.className} mt-3`}
            >
              Get Your University Shortlist in 24 Hours.
            </p>
            <p
              className={`flex  justify-center items-center gap-2 text-[#1F1753] font-bold text-[12px] md:text-[16px] text-center mt-5 ${poppins.className}`}
            >
              <MdOutlineLocalPhone size={16} />
              Contact us at : +91 8220542614
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default InputCard;
