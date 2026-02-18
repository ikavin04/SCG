import Image from "next/image";
import Img from "@/assets/blog/blogImg.png";

function BlogCard() {
  return (
    <>
      <section className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <article
            className="
              w-full
              max-w-110
              min-h-121
              bg-white
              rounded-lg
              overflow-hidden
              flex flex-col
              cursor-pointer
            "
          >
            <div className="relative">
              <Image
                src={Img}
                alt=""
                className="
                  w-full
                  h-78.5
                  object-cover
                  rounded-t-lg
                "
                priority
              />

              {/* Date Card */}
              <div
                className="
                  absolute
                  bottom-4
                  left-4
                  w-14.5
                  h-14.5
                  rounded
                  bg-white
                  flex
                  flex-col
                  items-center
                  justify-center
                  shadow-sm
                "
              >
                <span className="text-lg font-semibold leading-none">25</span>
                <span className="text-xs mt-1 text-gray-500 uppercase">
                  Jan
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 font-light text-sm text-[#666666] mb-3">
                  <span>5 min read</span>
                </div>

                <h3 className="text-lg font-medium leading-snug mb-6 text-gray-900 flex-1">
                  Why Vietnam Is the Smartest Choice for MBBS in 2026
                </h3>

                <button className="inline-flex items-center gap-2 text-[#00B207] font-medium cursor-pointer">
                  Read More
                  <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export default BlogCard;
