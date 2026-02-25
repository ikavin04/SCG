import Image from "next/image";
import logo from "@/assets/contactus/scglogo.png";
import phone from "@/assets/contactus/phone.png";
import { poppins } from "@/app/font";
import InputField from "./InputField";
import SelecteInputField from "./SelecteInputField";
import PrimaryButton from "./PrimaryButton";

function ContactUS() {
  const services = [
    "Study Abroad - MBBS",
    "Medical Courses - India",
    "Paramedical Courses - India",
    "Engineering Courses - India",
    "Arts & Science - India",
    "PG Courses - India",
  ];
  return (
    <>
      <section className="w-full py-10 md:pt-15 md:pb-30 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        <div className="grid  grid-cols-1 md:grid-cols-2  mx-4 md:mx-40 md:mt-16 border border-gray-300  md:rounded-s-lg max-w-5xl rounded-lg  relative">
          {/* phone image */}
          <Image
            src={phone}
            alt="loadig..."
            className="absolute  right-5.25 md:right-8.75 w-6.5 md:w-11 top-0 object-contain"
          />

          {/* leftside logo */}
          <div className="w-full h-66.5 md:h-170 md:w-133 bg-[#E7E7F0] flex justify-center items-center rounded-b-lg md:rounded-b-none md:rounded-s-lg order-2 md:order-1">
            <Image
              src={logo}
              alt="logo..."
              className="w-61.75 h-43.75 md:h-75 md:w-106"
            />
          </div>
          {/* right side logo */}
          <div className="w-full h-fit md:h-170 md:w-133 px-4.25 py-2.5 md:p-15 order-1 md:order-2 shadow-lg md:shadow-none">
            <h1 className=" text-[20px] md:text-[36px] text-[#1F1753] font-bold">
              Connect with us
            </h1>
            <p
              className={`text-[12px] md:text-[18px] text-[#1F1753] font-light ${poppins.className} mt-3`}
            >
              Kindly fill the form
            </p>
            <div className="mt-8 md:mt-12">
              <InputField
                label="Name"
                id="Name"
                placeholder="Enter your name"
              />
              <InputField
                label="Mobile Number"
                type="number"
                id="Name"
                placeholder="Enter your number"
              />
              <SelecteInputField
                label="Select Services"
                options={services}
                placeholder="Pick your services"
                required={false}
              />
              <SelecteInputField
                label="District"
                options={services}
                placeholder="Choose District"
                required={false}
              />
              <SelecteInputField
                label="State"
                options={services}
                placeholder="Choose State"
                required={false}
              />
              <PrimaryButton
                text="Get Free Counselling"
                className={`md:w-103 md:h-15 mt-5.75 w-70 h-16 text-[18px] md:mt-7 ${poppins.className} font-medium md:text-[14px]`}
                onClick={() => console.log("mm")}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactUS;
