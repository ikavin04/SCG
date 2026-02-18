"use client";

import { useState, useRef, useEffect } from "react";
import logo from "../assets/logo.png"; // adjust path if needed

// ─── Dynamic Nav Data ─────────────────────────────────────────────────────────
// Every dropdown uses the megamenu layout:
// sidebar (categories) on the left + content list on the right.
// Just edit this array to change any nav item's content.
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
            "Kazan Federal University",
            "Crimea Federal University",
            "Bashkir State Medical University",
          ],
        },
        {
          name: "Georgia",
          title: "Study MBBS in Georgia",
          items: ["University of Georgia", "Georgian National University SEU"],
        },
        {
          name: "Kyrgyzstan",
          title: "Study MBBS in Kyrgyzstan",
          items: [
            "Osh State University",
            "KRSU",
            "International School of Medicine",
          ],
        },
        {
          name: "Uzbekistan",
          title: "Study MBBS in Uzbekistan",
          items: [
            "Tashkent Medical Academy",
            "Samarkand State Medical University",
          ],
        },
        {
          name: "Vietnam",
          title: "Study MBBS in Vietnam",
          items: [
            "Hanoi Medical University",
            "Hue University of Medicine and Pharmacy",
          ],
        },
      ],
    },
  },
  {
    label: "Services",
    dropdown: {
      categories: [
        {
          name: "Services",
          title: "Our Exclusive Services",
          items: [
            "Loan Assistance",
            "Accommodation Assistance",
            "Visa Assistance",
            "Scholarship Program",
            "Air Tickets Assistance",
            "Documents Translation",
          ],
        },
      ],
    },
  },
  { label: "Events", dropdown: null },
  { label: "About us", dropdown: null },
];
// ─────────────────────────────────────────────────────────────────────────────

// Unified MegaMenu used by ALL dropdown nav items
function MegaMenu({ categories }) {
  const [active, setActive] = useState(categories[0]);

  // Reset to first when dropdown reopens
  useEffect(() => {
    setActive(categories[0]);
  }, [categories]);

  return (
    <div className="absolute top-[calc(100%+10px)] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.13)] z-50 animate-fadeDown flex overflow-hidden">
      {/* ── Sidebar ── */}
      <div className=" border-r border-gray-200 py-3 flex-shrink-0 min-w-[190px]">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onMouseEnter={() => setActive(cat)}
            onClick={() => setActive(cat)}
            className={`w-full flex items-center justify-between px-5 py-3 text-sm font-medium transition-colors text-left
              ${
                active.name === cat.name
                  ? "bg-[#1a1a3e] text-white"
                  : "text-[#1a1a3e] hover:bg-[#ebebf7]"
              }`}
          >
            <span>{cat.name}</span>
            <span className="text-base leading-none ml-4">›</span>
          </button>
        ))}
      </div>

      {/* ── Content panel ── */}
      <div className="p-7 min-w-[800px] w-full">
        <h3 className="text-[15px] font-bold text-[#1a1a3e] mb-3">
          {active.title}
        </h3>
        <hr className="border-gray-200 mb-4" />
        <div className="flex flex-col">
          {active.items.map((item) => (
            <a
              key={item}
              href="#"
              className="text-[14px] font-normal text-[#1a1a3e] py-2.5 border-b border-transparent hover:text-[#2d2d7e] hover:underline transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// Chevron icon
function ChevronIcon({ open }) {
  return (
    <svg
      className={`w-2.5 h-2.5 flex-shrink-0 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      viewBox="0 0 10 6"
      fill="none"
    >
      <path
        d="M1 1l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────
export default function Navbar() {
  const [openIndex, setOpenIndex] = useState(null);
  const navRef = useRef(null);

  // Close on outside click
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

      <nav
        ref={navRef}
        className="flex items-center gap-6 px-6 h-[72px]  bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)] fixed w-full z-50"
      >
        {/* Logo */}
        <a href="#" className="flex items-center flex-shrink-0">
          <img
            src={logo}
            alt="Students Choice Global"
            className="h-14 w-auto"
          />
        </a>

        {/* Nav links */}
        <ul className="flex items-center gap-1 ml-4">
          {navItems.map((item, i) => (
            <li key={item.label} className="relative">
              <button
                onClick={() => handleToggle(i)}
                aria-haspopup={!!item.dropdown}
                aria-expanded={openIndex === i}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-[14px] font-semibold text-[#1a1a3e] transition-colors whitespace-nowrap
                cursor-pointer`}
              >
                {item.label}
                {item.dropdown && <ChevronIcon open={openIndex === i} />}
              </button>

              {/* Dropdown — always megamenu */}
              {item.dropdown && openIndex === i && (
                <MegaMenu categories={item.dropdown.categories} />
              )}
            </li>
          ))}
        </ul>

        {/* Phone */}
        <a
          href="tel:+918220542614"
          className="flex items-center gap-1.5 ml-auto text-[14px] font-semibold text-[#1a1a3e] hover:text-[#2d2d7e] transition-colors flex-shrink-0 whitespace-nowrap"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          +91 8220542614
        </a>
      </nav>
    </>
  );
}
