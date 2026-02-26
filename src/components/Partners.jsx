"use client";
import Img1 from "@/assets/partners/partner.png";
import Img2 from "@/assets/partners/au.jpg";
import Img3 from "@/assets/partners/au.png";
import Img4 from "@/assets/partners/college.png";
import Img5 from "@/assets/partners/fm.png";
import Img6 from "@/assets/partners/Frame.png";
import Img7 from "@/assets/partners/gu.png";
import Img8 from "@/assets/partners/kite.png";
import Img9 from "@/assets/partners/mrsu.png";
import Img10 from "@/assets/partners/psg.png";
import Img11 from "@/assets/partners/seu.png";
import Img12 from "@/assets/partners/srm.png";
import Img13 from "@/assets/partners/ssn.png";
import Img14 from "@/assets/partners/su.png";
import Img15 from "@/assets/partners/vit.png";
import PartnerCard from "./PartnerCard";
import HeadingComponent from "./HeadingComponent";

function Partners() {
  const img = [
    Img8,
    Img1,
    Img10,
    Img2,
    Img6,
    Img4,
    Img7,
    Img9,
    Img11,
    Img5,
    Img12,
    Img15,
    Img13,
    Img14,
    Img3,
  ];

  return (
    <>
      <section className="w-full py-10 md:pt-20 md:pb-17 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        <div className="md:pb-25 pb-10">
          <HeadingComponent
            text="Our Trusted Partners"
            className="w-60 md:w-100"
          />
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-16 mx-20">
          {img.map((value, i) => (
            <PartnerCard logo={value} key={i + 1} />
          ))}
        </div>

        {/* Mobile infinite marquee */}
        <div className="md:hidden overflow-hidden relative mx-2">
          {/* fade edges */}
          <div className="absolute left-[-2px] top-0 h-full w-10 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex w-max animate-marquee">
            {[...img, ...img].map((value, i) => (
              <div key={i} className="mx-4 flex-shrink-0 w-24">
                <PartnerCard logo={value} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Partners;
