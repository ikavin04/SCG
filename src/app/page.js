"use client";
import BlogCard from "@/components/BlogCard";

import InputField from "@/components/InputField";
import BreadCrumd from "@/components/BreadCrumd";
import SelecteInputField from "@/components/SelecteInputField";
import { useState } from "react";
import ContactUS from "@/components/ContactUs";
import EventsCard from "@/components/EventsCard";
import Hero from "@/components/Hero";
import HorizondalDashed from "@/components/HorizondalDashed";
import Partners from "@/components/Partners";
import Testimonialssection from "@/components/Testimonialssection";
import Faq from "@/components/Faq";
import Blogs from "@/components/Blogs";
import WebinarEvents from "@/components/WebinarEvents";
import YellowCTA from "@/components/YellowCTA";
import TimeLine from "@/components/TimeLine";
import { useSelector, useDispatch } from "react-redux";
import { toggleModel } from "@/redux/slice/modelSlice";
import InputCard from "@/components/InputCard";

export default function Home() {
  const [selectedService, setSelectedService] = useState("");

  const isToggle = useSelector((state) => state.model);
  const dispatch = useDispatch();
  console.log(isToggle.value, "kkkk");

  const Data = [
    "Study Abroad - MBBS",
    "Medical Courses - India",
    "Paramedical Courses - India",
    "Engineering Courses - India",
    "Arts & Science - India",
    "PG Courses - India",
  ];
  return (
    <>
      {isToggle.value && <InputCard onClose={() => dispatch(toggleModel())} />}
      <Hero />
      <HorizondalDashed />
      <Partners />
      <HorizondalDashed />
      <TimeLine />
      <HorizondalDashed />
      <Testimonialssection />
      <HorizondalDashed />
      <WebinarEvents />
      <HorizondalDashed />
      <ContactUS />
      <HorizondalDashed />
      <Faq />
      <HorizondalDashed />
      <Blogs />
      <HorizondalDashed />
    </>
  );
}
