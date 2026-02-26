"use client";
import img from "@/assets/events/evnt.png";
import EventsCard from "@/components/EventsCard";
import HorizondalDashed from "@/components/HorizondalDashed";
import VideoComponent from "@/components/Video";
import YellowCTA from "@/components/YellowCTA";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";
import BreadCrumd from "@/components/BreadCrumd";

function page() {
  const arr = [
    {
      source: img,
      tittle: "Students Choice Global Visa Fair",
      discription:
        "Join our exclusive Study Visa Fair to explore global universities, visa guidance, scholarships, education loans, and career counseling.",
      timings: "Feb 10, 2026 | 11am - 2pm | Coimbatore",
    },
  ];
  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();
  return (
    <>
      {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
      <div className="pt-23">
        <HorizondalDashed />
      </div>
      <section className="w-full py-6 md:pt-10 md:pb-16 max-w-360 2xl:mx-auto md:px-17.5 px-2.75">
        <div className="hidden md:block mt-6 px-3 lg:px-12 mb-10">
          <BreadCrumd />
        </div>
        <h1 className="text-[#1F1753] text-[20px] md:text-[36px] font-bold px-3 lg:px-12">
          Register for live webinars and virtual events
        </h1>
        <div className=" px-3 lg:px-12">
          {arr.map((value, index) => (
            <div key={index} className="w-full shrink-0  md:-mt-8 ">
              <EventsCard
                source={value.source}
                tittle={value.tittle}
                discription={value.discription}
                timings={value.timings}
              />
            </div>
          ))}
        </div>
      </section>
      <HorizondalDashed />
      <VideoComponent />
      <HorizondalDashed />
      <YellowCTA />
    </>
  );
}

export default page;
