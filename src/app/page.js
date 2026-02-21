"use client";
import BlogCard from "@/components/BlogCard";

import InputField from "@/components/InputField";
import BreadCrumd from "@/components/BreadCrumd";
import SelecteInputField from "@/components/SelecteInputField";
import { useState } from "react";
import HorizondalDashed from "@/components/HorizondalDashed";
import Hero from "@/components/Hero";
import DashedLayout from "@/components/DashedLayout";
import Blogs from "@/components/Blogs";
import Partners from "@/components/Partners";
import Testimonialssection from "@/components/Testimonialssection";
import Faq from "@/components/Faq";
import ContactUS from "@/components/ContactUs";
import EventsCard from "@/components/EventsCard";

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
      {/* <Navbar /> */}
      <BreadCrumd />

      <Hero />
      <HorizondalDashed />
      <Partners />
      <Testimonialssection />
      <EventsCard/>
      <HorizondalDashed />
      <ContactUS/>
      <HorizondalDashed />
      <Faq />
      <HorizondalDashed />
      <Blogs />
    </>
  );
}
