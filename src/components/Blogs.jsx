import Img1 from "@/assets/blog/blogImg.png";
import Img2 from "@/assets/blog/Img.jpg";
import Img3 from "@/assets/blog/Img2.jpg";
import Blog from "./BlogCard";
import HeadingComponent from "./HeadingComponent";

function Blogs() {
  const data = [
    {
      mintius: "5",
      date: "18",
      month: "JAN",
      title: "Why Vietnam Is the Smartest Choice for MBBS in 2026",
      source: Img1,
      href: "",
    },
    {
      mintius: "15",
      date: "21",
      month: "DEC",
      title: "Top 5 Countries to Study Abroad in 2026",
      source: Img2,
      href: "",
    },
    {
      mintius: "7",
      date: "8",
      month: "JUL",
      title: "5 Reasons Why Studying Abroad Is a Life-Changing Experience",
      source: Img3,
      href: "",
    },
  ];
  return (
    <>
      <section className="w-full py-10 md:pt-30 md:pb-32 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        <div className="md:pb-25 pb-10">
          <HeadingComponent text="BLOGS" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8  mx-4 md:mx-20">
          {data?.map((value, index) => (
            <Blog
              key={index + 1}
              mintius={value.mintius}
              date={value.date}
              title={value.title}
              month={value.month}
              source={value.source}
              href={value.href}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Blogs;
