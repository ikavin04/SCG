import React from "react";
import Image from "next/image";
import Img from "@/assets/blog/blogImg.png";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";


export default function Blog({
  source,
  month,
  mintius,
  date,
  title,
  href = "",
}) {
  return (
    <Link href={href}>
      <section className="w-full">
        <div className="">
          <article
            className="
              w-full
              max-w-97.5
              min-h-97.5
              bg-white
              rounded-md
              overflow-hidden
              flex flex-col
              cursor-pointer
            "
          >
            {/* Image */}
            <div className="relative">
              <Image
                src={source}
                alt="Image loading.."
                className="
                  w-97.5
                  h-74.75
                  object-cover
                  rounded-t-lg
                "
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
                <span className="text-lg font-semibold leading-none">
                  {date}
                </span>
                <span className="text-xs mt-1 text-gray-500 uppercase">
                  {month}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="mt-5 flex flex-col">
              <div className="flex items-center gap-2 font-light text-[12px] text-[#666666] mb-2">
                <span>{mintius} min read</span>
              </div>

              <h3 className="text-[20px] font-medium leading-snug mb-4.5 text-[#1F1753] flex-1 max-w-87.5">
                {title}
              </h3>

              <button className="inline-flex items-center gap-2 text-[14px]  text-[#1F1753] font-bold cursor-pointer">
                Read More
                <span className="text-lg"><GoArrowRight size={21} className="text-[#1F1753]"/></span>
              </button>
            </div>
          </article>
        </div>
      </section>
    </Link>
  );
}
