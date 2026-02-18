"use client";
import BlogCard from "@/components/BlogCard";
import DashedLayout from "@/components/DashedLayout";
import InputField from "@/components/InputField";
import Img from "@/assets/blog/blogImg.png";
import BreadCrumd from "@/components/BreadCrumd";

export default function Home() {
  return (
    <>
      <BreadCrumd />
      <DashedLayout>
        <div>dddd</div>
        <InputField
          label="Name"
          placeholder="Enter your name"
          id="Name"
          required
        />
      </DashedLayout>
    </>
  );
}
