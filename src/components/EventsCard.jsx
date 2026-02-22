import img from "@/assets/events/evnt.png";
import Image from "next/image";
import SecondaryButton from "./SecondaryButton";
import { poppins } from "@/app/font";

function EventsCard({ source, tittle, discription, timings }) {
  return (
    <>
      {source && (
        <section className="w-full py-6 md:pt-25 md:pb-16 max-w-360 2xl:mx-auto  ">
          <div
            className={`grid grid-cols-1 md:grid-cols-[700px_1fr] gap-3.75 md:gap-8.25 `}
          >
            <div>
              <Image
                src={source}
                className="w-79.5 h-56.75 rounded-sm md:w-174.5 md:h-125 object-cover md:rounded-xl"
                alt="loading...."
              />
            </div>
            <div className="flex flex-col justify-end">
              <h1 className="text-[20px] w-68 md:w-120 md:text-4xl font-medium text-[#1F1753] order-2 md:order-1 mt-3 md:mt-0">
                {tittle}
              </h1>
              <p
                className={`text-[14px]  md:text-lg text-[#1F1753] font-light ${poppins.className} order-3 mt-1.75 md:mt-4 md:order-2`}
              >
                {discription}
              </p>
              <p
                className={`text-sm text-[#737373] md:mt-3 ${poppins.className} font-light order-1 md:order-3`}
              >
                {timings}
              </p>
              <SecondaryButton
                text="Enquire now"
                className={`mt-3 md:mt-8 w-37 h-14 md:w-55 md:h-15 ${poppins.className} order-4 md:order-4`}
              />
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default EventsCard;
