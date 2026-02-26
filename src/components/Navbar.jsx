"use client";

import { LuChevronDown, LuChevronRight } from "react-icons/lu";
import { MdOutlineLocalPhone } from "react-icons/md";
import { HiMenu, HiX } from "react-icons/hi";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../assets/logo.png";
import { poppins } from "@/app/font";
import { useRouter } from "next/navigation";

// ─── Dynamic Nav Data ────────────────────────────────────────────────────────
const navItems = [
  {
    label: "Courses",
    dropdown: {
      categories: [
        {
          name: "Courses",
          title: "Courses",
          items: [
            "Medical Courses",
            "Paramedical Courses",
            "Engineering Courses",
            "Arts & Science",
            "PG Courses",
          ],
          route: [
            "/courses/medical-courses",
            "/courses/paramedical-courses",
            "/courses/engineering-courses",
            "/courses/arts-and-science",
            "/courses/pg-courses",
          ],
        },
      ],
    },
  },
  {
    label: "Study MBBS abroad",
    dropdown: {
      categories: [
        {
          name: "Russia",
          title: "Study MBBS in Russia",
          items: [
            "N.P. Ogarev Mordovia State University",
            "Izhevsk State Medical Academy",
            "Kazan Federal University",
            "Crimea Federal University",
            "OMSK State Medical University",
          ],
          route: [
            "/mbbs-abroad/russia/np-ogare-mordovia-state-university",
            "/mbbs-abroad/russia/izhevsk-state-medical-academy",
            "/mbbs-abroad/russia/kazan-federal-university",
            "/mbbs-abroad/russia/crimea-federal-university",
            "/mbbs-abroad/russia/omsk-state-medical-university",
          ],
        },
        {
          name: "Georgia",
          title: "Study MBBS in Georgia",
          items: ["University of Georgia", "Georgian National University SEU"],
          route: [
            "/mbbs-abroad/georgia/university-of-georgia",
            "/mbbs-abroad/georgia/georgian-national-university-seu",
          ],
        },
        {
          name: "Kyrgyzstan",
          title: "Study MBBS in Kyrgyzstan",
          items: ["Kyrgyz- Uzbek International medical University"],
          route: [
            "/mbbs-abroad/kyrgyzstan/kyrgyz-uzbek-international-medical-university",
          ],
        },
        {
          name: "Uzbekistan",
          title: "Study MBBS in Uzbekistan",
          items: [
            "Fergana Medical Institute of Public Health",
            "Tashkent Medical Academy",
          ],
          route: [
            "/mbbs-abroad/uzbekistan/fergana-medical-institute-of-public-health",
            "/mbbs-abroad/uzbekistan/tashkent-medical-academy",
          ],
        },
        {
          name: "Vietnam",
          title: "Study MBBS in Vietnam",
          items: [
            "Dai Nam University",
            "Pham Ngoc Thach University of Medicine",
            "Can Tho University of Medicine and Pharmacy",
            "Buon Ma Thuot Medical University",
            "The University of Danang",
          ],
          route: [
            "/mbbs-abroad/vietnam/dai-nam-university",
            "/mbbs-abroad/vietnam/pham-ngoc-thach-university-of-medicine",
            "/mbbs-abroad/vietnam/can-tho-university-of-medicine-and-pharmacy",
            "/mbbs-abroad/vietnam/buon-ma-thuo-medical-university",
            "/mbbs-abroad/vietnam/the-university-of-danang",
          ],
        },
      ],
    },
  },
  {
    label: "Service",
    dropdown: {
      categories: [
        {
          name: "Service",
          title: "Our Exclusive Services",
          items: [
            "Loan Assistance",
            "Accommodation Assistance",
            "Visa Assistance",
            "Scholarship Program",
            "Air Tickets Assistance",
            "Documents Translation",
          ],
          route: [
            "/service/loan-assistance",
            "/service/accommodation-assistance",
            "/service/visa-assistance",
            "/service/scholarship-program",
            "/service/air-tickets-assistance",
            "/service/documents-translation",
          ],
        },
      ],
    },
  },
  { label: "Events", dropdown: null, route: "/events" },
  { label: "About us", dropdown: null, route: "/about" },
];
// ─────────────────────────────────────────────────────────────────────────────

// ── Desktop MegaMenu (UNCHANGED) ─────────────────────────────────────────────
function MegaMenu({ categories }) {
  const [active, setActive] = useState(categories[0]);

  useEffect(() => {
    setActive(categories[0]);
  }, [categories]);

  return (
    <div
      className="fixed top-23 left-0 right-0 
     bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.13)] z-50 animate-fadeDown flex overflow-hidden"
    >
      {/* ── Sidebar ── */}
      <div
        className={`border-r border-gray-200 py-3 min-w-47.5 ${poppins.className}`}
      >
        {categories.map((cat) => (
          <button
            key={cat.name}
            onMouseEnter={() => setActive(cat)}
            onClick={() => setActive(cat)}
            className={`w-full flex items-center justify-between px-5 py-3 text-[18px] transition-colors text-left
              ${
                active.name === cat.name
                  ? "bg-[#1F1753] text-white"
                  : "text-[#1F1753] hover:bg-[#ebebf7]"
              } mt-2.5`}
          >
            <span>{cat.name}</span>
            <span className="text-base leading-none ml-4">
              <LuChevronRight />
            </span>
          </button>
        ))}
      </div>

      {/* ── Content panel ── */}
      <div className="p-7 w-full">
        <h3
          className={`text-[22px] font-medium mb-3 pb-4 text-black border-b border-[#DFDFDF] w-max`}
        >
          {active.title}
        </h3>
        <div className="flex flex-col">
          {active.items.map((item, i) => (
            <Link
              key={item}
              href={active.route[i]}
              className={`text-black text-[18px] font-normal py-2.5 border-b border-transparent hover:underline 
                transition-colors ${poppins.className}`}
              onClick={() => setOpenIndex(null)}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Mobile: Full flat drawer content (matches Figma design) ──────────────────
function MobileDrawerContent({ onClose }) {
  return (
    <div className={`flex flex-col gap-0 `}>
      {navItems.map((item) => {
        // Plain link (Events, About us)
        if (!item.dropdown) {
          return (
            <Link
              key={item.label}
              href={`${item.route}`}
              onClick={onClose}
              className="py-4 text-[17px] font-bold text-[#1F1753]  block"
            >
              {item.label}
            </Link>
          );
        }

        const { categories } = item.dropdown;
        const isSingle = categories.length === 1;

        return (
          <div key={item.label} className=" py-5">
            {/* Section header — bold, colored like Figma */}
            <p className="text-[20px] font-bold text-[#1F1753] mb-2.75">
              {item.label}
            </p>

            {isSingle ? (
              // Flat list (Courses, Services) — no sub-headers, just links
              <div className="flex flex-col gap-1">
                {categories[0].items.map((itm, i) => (
                  <Link
                    key={itm}
                    href={categories[0].route[i]}
                    onClick={onClose}
                    className={`${poppins.className} text-[16px] text-gray-800 py-1 hover:text-[#1F1753] transition-colors`}
                  >
                    {itm}
                  </Link>
                ))}
              </div>
            ) : (
              // Nested flat list (Study MBBS abroad) — country headers + bullet items
              <div className="flex flex-col gap-4">
                {categories.map((cat) => (
                  <div key={cat.name}>
                    {/* Country name */}
                    <p
                      className={`text-[16px] font-semibold text-gray-900 mb-2 ${poppins.className}`}
                    >
                      {cat.name}
                    </p>
                    {/* University bullet items */}
                    <div className="flex flex-col gap-1">
                      {cat.items.map((itm, i) => (
                        <Link
                          key={itm}
                          href={cat.route[i]}
                          onClick={onClose}
                          className={`flex items-start text-[14px] text-[#9C9C9C] py-1
                            transition-colors ${poppins.className}`}
                        >
                          {itm}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Mobile partial-screen drawer (slides in from RIGHT, ~85% width) ──────────
function MobileDrawer({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-59 md:hidden transition-opacity duration-300
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* Drawer panel — partial width from right */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] pl-6.25 max-w-sm bg-white z-60 overflow-y-scroll
          transform transition-transform duration-300 ease-in-out md:hidden
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          onClick={onClose}
          className="p-2 mt-5  rounded-full bg-[#F2F2F2] transition-colors"
          aria-label="Close menu"
        >
          <HiX size={24} className="text-[#1F1753]" />
        </button>

        <div className="flex-1 overflow-y-auto  pb-6">
          <MobileDrawerContent onClose={onClose} />
        </div>
      </div>
    </>
  );
}

// ── Main Navbar ───────────────────────────────────────────────────────────────
export default function Navbar() {
  const [openIndex, setOpenIndex] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    function handleOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenIndex(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function handleToggle(i) {
    if (!navItems[i].dropdown) return;
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <>
      <style>{`
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeDown { animation: fadeDown 0.18s ease forwards; }
      `}</style>

      {/* Mobile drawer — only rendered/visible on mobile */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* ── Navbar ── */}
      <nav
        ref={navRef}
        className="flex items-center justify-between gap-6 px-6 h-23 shadow-[0_2px_12px_rgba(0,0,0,0.08)]
          md:left-20 md:right-20 left-4 right-4 fixed z-50   rounded-3xl border-gray-200 border-[1.7px] 
          backdrop-blur-xl max-w-360 mx-auto"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src={logo}
            alt="Students Choice Global"
            className="h-20 w-auto"
          />
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-1 ml-4">
          {navItems.map((item, i) => (
            <li key={item.label} className="relative">
              <button
                onClick={() => {
                  item.dropdown ? handleToggle(i) : router.push(item.route);
                }}
                aria-haspopup={!!item.dropdown}
                aria-expanded={openIndex === i}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-[20px] font-semibold text-[#1F1753] transition-colors whitespace-nowrap cursor-pointer`}
              >
                {item.label}
                {item.dropdown ? (
                  openIndex === i ? (
                    <LuChevronDown className="rotate-180 duration-100" />
                  ) : (
                    <LuChevronDown className="rotate-0 duration-100" />
                  )
                ) : null}
              </button>

              {item.dropdown && openIndex === i && (
                <MegaMenu categories={item.dropdown.categories} />
              )}
            </li>
          ))}
        </ul>

        {/* Desktop phone */}
        <Link
          href="tel:+918220542614"
          className="hidden md:flex items-center gap-1 text-[20px] font-semibold text-[#1F1753] shrink-0 whitespace-nowrap"
        >
          <MdOutlineLocalPhone size={28} />
          +91 8220542614
        </Link>

        {/* Mobile: hamburger */}
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          className="flex md:hidden items-center justify-center text-[#1F1753]"
        >
          <HiMenu size={28} />
        </button>
      </nav>
    </>
  );
}
