"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "../assets/logo.png";
import { poppins, spaceGrotesk } from "@/app/font";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  MdOutlineEmail,
  MdOutlineLocalPhone,
  MdOutlineLocationOn,
} from "react-icons/md";
import HorizondalDashed from "./HorizondalDashed";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Contact us", href: "/contact" },
  { label: "Careers", href: "/careers" },
  { label: "Blogs", href: "/blogs" },
];

const branches = [
  "Coimbatore",
  "Chennai",
  "Madurai",
  "Rajapalayam",
  "Sankarankoil",
  "Salem",
];

const contactDetails = [
  {
    icon: <MdOutlineEmail size={25} color="black" />,
    text: "studentschoicee@gmail.com",
    href: "mailto:studentschoicee@gmail.com",
  },
  {
    icon: <MdOutlineLocalPhone size={25} color="black" />,
    text: "+91 8220542614",
    href: "tel:+918220542614",
  },
  {
    icon: (
      <MdOutlineLocationOn
        size={25}
        className="mt-0.5 flex-shrink-0"
        color="black"
      />
    ),
    text: "Kishore complex ,\nNo .1 first floor , nehru nagar,\nCoimbatore -641014.",
    href: null,
  },
];

const socialLinks = [
  { icon: <FaFacebookF size={20} />, href: "#", label: "Facebook" },
  { icon: <FaXTwitter size={20} />, href: "#", label: "X / Twitter" },
  { icon: <FaInstagram size={20} />, href: "#", label: "Instagram" },
  { icon: <FaLinkedinIn size={20} />, href: "#", label: "LinkedIn" },
  { icon: <FaYoutube size={20} />, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <>
      <HorizondalDashed />
      <footer
        className={` bg-white border-t border-gray-100 ${poppins.className} mx-4 md:mx-20 max-w-360 2xl:mx-auto`}
      >
        <div className="flex flex-col px-4 md:px-[40px] pt-14 pb-8.25 md:py-16">
          {/* ── Desktop layout: 2-column (brand left, links right) ── */}
          {/* ── Mobile layout: single column stacked ── */}
          <div className="flex flex-col md:flex-row md:justify-between gap-12 md:gap-8">
            {/* ── Left: Logo + description + socials ── */}
            <div className="flex flex-col gap-5 md:max-w-xs">
              <Link href="/">
                <Image
                  src={logo}
                  alt="Students Choice Global"
                  className="h-[80px] w-auto"
                />
              </Link>

              <p className="text-[16px] md:text-[18px] leading-relaxed md:w-[414px] text-[#737373]">
                Students Choice Global empowers learners with end-to-end support
                to pursue higher education opportunities around the world, from
                shortlisting universities to securing admissions.
              </p>

              {/* Social icons */}
              <div className="flex items-center gap-5 mt-1">
                {socialLinks.map((s) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="text-[#9C9C9C] hover:text-[#1F1753] transition-colors duration-200"
                  >
                    {s.icon}
                  </Link>
                ))}
              </div>
            </div>

            {/* ── Right: 2-row layout
               Desktop row 1: Company (left) + Contacts us (right)
               Desktop row 2: Branches (spanning full right width)
               Mobile: all stacked
          ── */}
            <div className="flex flex-col gap-10">
              {/* Row 1: Company + Contacts us */}
              <div className="flex flex-col md:flex-row gap-10 md:gap-20">
                {/* Company */}
                <div className="flex flex-col gap-4">
                  <h4
                    className={`${spaceGrotesk.className} text-[20px] font-bold text-[#1F1753]`}
                  >
                    Company
                  </h4>
                  <div className="flex flex-col gap-3">
                    {companyLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="text-[16px] md:text-[18px] text-[#737373] hover:text-[#1F1753] transition-colors duration-200 hover:underline"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex md:hidden flex-col gap-4">
                  <h4
                    className={`text-[20px] font-bold text-[#1F1753] ${spaceGrotesk.className}`}
                  >
                    Branches
                  </h4>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-[16px] md:text-[18px] text-[#737373] leading-relaxed">
                      {branches.slice(0, 3).join(" | ")}
                    </p>
                    <p className="text-[16px] md:text-[18px] text-[#737373] leading-relaxed">
                      {branches.slice(3).join(" | ")}
                    </p>
                  </div>
                </div>

                {/* Contacts us */}
                <div className="flex flex-col gap-4">
                  <h4
                    className={`text-[20px] font-bold text-[#1F1753] ${spaceGrotesk.className}`}
                  >
                    Contacts us
                  </h4>
                  <div className="flex flex-col gap-4 shrink">
                    {contactDetails.map((c, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-[#737373] mt-0.5 flex-shrink-0">
                          {c.icon}
                        </span>
                        {c.href ? (
                          <Link
                            href={c.href}
                            className="text-[16px] md:text-[18px] text-[#737373] hover:text-[#1F1753] transition-colors
                           duration-200 leading-relaxed"
                          >
                            {c.text}
                          </Link>
                        ) : (
                          <p className="text-[18px] text-[#737373] leading-relaxed whitespace-pre-line">
                            {c.text}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 2: Branches */}
              <div className="hidden md:flex flex-col gap-4">
                <h4
                  className={`text-[20px] font-bold text-[#1F1753] ${spaceGrotesk.className}`}
                >
                  Branches
                </h4>
                <div className="flex flex-col gap-1.5">
                  <p className="text-[16px] md:text-[18px] text-[#737373] leading-relaxed">
                    {branches.slice(0, 3).join(" | ")}
                  </p>
                  <p className="text-[16px] md:text-[18px] text-[#737373] leading-relaxed">
                    {branches.slice(3).join(" | ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
