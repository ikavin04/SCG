"use client";
import BlogCard from "@/components/BlogCard";
import DashedLayout from "@/components/DashedLayout";
import InputField from "@/components/InputField";
import Img from "@/assets/blog/blogImg.png";
import Navbar from "@/components/Navbar";
import BreadCrumd from "@/components/BreadCrumd";
import SelecteInputField from "@/components/SelecteInputField";
import { useState } from "react";
import TestimonialSlider from "@/components/testimonial";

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
      <DashedLayout>
        <div className="h-[200vh]">dddd</div>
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
        
      </DashedLayout>
      
    </>
  );
}
