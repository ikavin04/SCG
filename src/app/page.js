"use client";
import BlogCard from "@/components/BlogCard";

import InputField from "@/components/InputField";
import Img from "@/assets/blog/blogImg.png";
import Navbar from "@/components/Navbar";
import BreadCrumd from "@/components/BreadCrumd";
import SelecteInputField from "@/components/SelecteInputField";
import { useState } from "react";
import HorizondalDashed from "@/components/HorizondalDashed";
import Hero from "@/components/Hero";
import DashedLayout from "@/components/DashedLayout";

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

      <div className="h-[50vh]"></div>
      <HorizondalDashed />
      <div>kAGSKasgka</div>
      <HorizondalDashed />
      <div className="h-[200vh]"></div>
      <InputField
        label="Name"
        placeholder="Enter your name"
        id="Name"
        required
      />
      <SelecteInputField
        value={selectedService}
        onChange={(val) => setSelectedService(val)}
        options={Data}
      />
      <DashedLayout>
      <Hero/>
      </DashedLayout>
    </>
  );
}
