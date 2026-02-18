import { poppins } from "@/app/font";

function InputField({ label, type = "text", id, placeholder = "", ...props }) {
  
  return (
    <>
      <div className="w-full relative mt-12">
        {label && (
          <label
            htmlFor={id}
            className={`${poppins.className} text-[13px] border-[#79747E] absolute -top-2.5 left-3 px-0.5  bg-white`}
          >
            {label}
          </label>
        )}
        <input
          type={type}
          className={`border ${poppins.className} w-full md:w-103 h-14 border-[#79747E] placeholder:text-[16px] placeholder:text-[#49454F] placeholder:font-light rounded px-3 focus:outline-none`}
          placeholder={placeholder}
          {...props}
        />
        
      </div>
    </>
  );
}

export default InputField;
