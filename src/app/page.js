import BlogCard from "@/components/BlogCard";
import DashedLayout from "@/components/DashedLayout";
import InputField from "@/components/InputField";

export default function Home() {
  return (
    <>
      <DashedLayout>
        <div>dddd</div>
      <InputField
        label="Name"
        placeholder="Enter your name"
        id="Name"
        required
      />
      <BlogCard/>
      </DashedLayout>

    </>
  );
}
