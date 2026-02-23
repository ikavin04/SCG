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
    Img1,
    Img2,
    Img3,
    Img4,
    Img5,
    Img6,
    Img7,
    Img8,
    Img9,
    Img10,
    Img11,
    Img12,
    Img13,
    Img14,
    Img15,
  ];

  return (
    <>
      <section className="w-full py-10 md:pt-20 md:pb-17 max-w-360 2xl:mx-auto md:px-10 px-2.75">
        <div className="md:pb-25 pb-10">
          <HeadingComponent text="Our Trusted Partners" className="w-60 md:w-100" />
        </div>
        <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-x-8 md:gap-y-16  mx-4 md:mx-20">
          {img.map((value, i) => {
            return <PartnerCard logo={value} key={i + 1} />;
          })}
        </div>
      </section>
    </>
  );
}

export default Partners;
