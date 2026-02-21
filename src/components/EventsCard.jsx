import img from "@/assets/events/evnt.png";
import Image from "next/image";

function EventsCard() {
  return (
    <>
      <section className="w-full py-6 md:pt-25 md:pb-16 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mx-4 md:mx-20 `}
        >
          <div className=" w-174.5 h-125">
            <Image src={img} className="  " alt="loading...." />
          </div>
          <div>Students Choice Global Visa Fair

             <Image src={img} className="  " alt="loading...." />
          </div>
        </div>
      </section>
    </>
  );
}

export default EventsCard;
