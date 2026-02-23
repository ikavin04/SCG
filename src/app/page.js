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

export default function Home() {
  const [selectedService, setSelectedService] = useState("");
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
      <Hero />
      <HorizondalDashed />
      <Partners />
      <HorizondalDashed />
      <TimeLine />
      <Testimonialssection />
      <HorizondalDashed />
      <WebinarEvents />
      <EventsCard />
      <HorizondalDashed />
      <ContactUS />
      <HorizondalDashed />
      <HorizondalDashed />
      <Faq />
      <HorizondalDashed />
      <Blogs />
    </>
  );
}
