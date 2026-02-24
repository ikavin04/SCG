"use client"
import img from "@/assets/events/evnt.png";
import EventsCard from "@/components/EventsCard";
import HorizondalDashed from "@/components/HorizondalDashed";
import VideoComponent from "@/components/Video";
import YellowCTA from "@/components/YellowCTA";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";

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
  const isToggle = useSelector((state)=>state.model)
  const dispatch = useDispatch()
  return (
    <>
     {isToggle.value && <InputCard onClose={()=> dispatch(toggleModel())}/> }
      <div className="pt-23"> <HorizondalDashed /></div>
      <section className="w-full py-6 md:pt-5 md:pb-16 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        <h1 className="text-[#1F1753] text-[20px] md:text-[36px] font-bold mx-4 md:mx-20">
          Register for live webinars and virtual events
        </h1>
        <div className="mx-4 md:mx-20">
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
