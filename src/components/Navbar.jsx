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

// ─── Dynamic Nav Data (unchanged) ────────────────────────────────────────────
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
            "Kazan Federal University",
            "Crimea Federal University",
            "Bashkir State Medical University",
          ],
          route: [
            "/mbbs-abroad/russia/kazan-federal-university",
            "/mbbs-abroad/russia/crimea-federal-university",
            "/mbbs-abroad/russia/bashkir-state-medical-university",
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
          items: [
            "Osh State University",
            "KRSU",
            "International School of Medicine",
          ],
          route: [
            "/mbbs-abroad/kyrgyzstan/osh-state-university",
            "/mbbs-abroad/kyrgyzstan/ksru",
            "/mbbs-abroad/kyrgyzstan/international-school-of-medicine",
          ],
        },
        {
          name: "Uzbekistan",
          title: "Study MBBS in Uzbekistan",
          items: [
            "Tashkent Medical Academy",
            "Samarkand State Medical University",
          ],
          route: [
            "/mbbs-abroad/uzbekistan/tashkent-medical-academy",
            "/mbbs-abroad/uzbekistan/samarkand-state-medical-university",
          ],
        },
        {
          name: "Vietnam",
          title: "Study MBBS in Vietnam",
          items: [
            "Hanoi Medical University",
            "Hue University of Medicine and Pharmacy",
          ],
          route: [
            "/mbbs-abroad/vietnam/hanoi-medical-university",
            "/mbbs-abroad/vietnam/hue-universit-of-medicine-anda-parmacy",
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
          route: [
            "/services/loan-assistance",
            "/services/accommodation-assistance",
            "/services/visa-assistance",
            "/services/scholarship-program",
            "/services/air-tickets-assistance",
            "/services/documents-translation",
          ],
        },
      ],
    },
  },
  { label: "Events", dropdown: null, route: "events" },
  { label: "About us", dropdown: null, route: "about" },
];
// ─────────────────────────────────────────────────────────────────────────────

// ── Desktop MegaMenu (COMPLETELY UNCHANGED) ───────────────────────────────────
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
              }`}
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
        <h3 className="text-[22px] font-medium mb-3">{active.title}</h3>
        <hr className="border-gray-200 mb-4" />
        <div className="flex flex-col">
          {active.items.map((item, i) => (
            <Link
              key={item}
              href={active.route[i]}
              className={`text-[18px] font-normal py-2.5 border-b border-transparent hover:underline transition-colors ${poppins.className}`}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Mobile: accordion nav item ────────────────────────────────────────────────
function MobileNavItem({ item, onClose }) {
  const [open, setOpen] = useState(false);
  const [openCatIdx, setOpenCatIdx] = useState(null);
  const router = useRouter();

  // Plain link — Events, About us
  if (!item.dropdown) {
    return (
      <button
        onClick={() => {
          router.push(item.route);
          onClose();
        }}
        className={`w-full text-left py-4 text-[17px] font-bold text-[#1F1753] border-b border-gray-100 ${poppins.className}`}
      >
        {item.label}
      </button>
    );
  }

  const { categories } = item.dropdown;
  const isSingle = categories.length === 1;

  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between py-4 text-[17px] font-bold text-[#1F1753] ${poppins.className}`}
      >
        <span>{item.label}</span>
        <LuChevronDown
          className={`transition-transform duration-200 flex-shrink-0 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="pb-3 pl-2">
          {isSingle ? (
            // Flat list — Courses, Services
            <div className="flex flex-col">
              {categories[0].items.map((itm, i) => (
                <Link
                  key={itm}
                  href={categories[0].route[i]}
                  onClick={onClose}
                  className={`text-[15px] text-[#444] py-2.5 hover:text-[#1F1753] transition-colors ${poppins.className}`}
                >
                  {itm}
                </Link>
              ))}
            </div>
          ) : (
            // Nested accordion per country — Study MBBS abroad
            categories.map((cat, ci) => (
              <div
                key={cat.name}
                className="border-b border-gray-100 last:border-0"
              >
                <button
                  onClick={() => setOpenCatIdx(openCatIdx === ci ? null : ci)}
                  className={`w-full flex items-center justify-between py-3 text-[15px] font-semibold text-[#1F1753] ${poppins.className}`}
                >
                  <span>{cat.name}</span>
                  <LuChevronDown
                    className={`transition-transform duration-200 flex-shrink-0 text-sm ${openCatIdx === ci ? "rotate-180" : ""}`}
                  />
                </button>

                {openCatIdx === ci && (
                  <div className="pb-2 pl-3 flex flex-col">
                    {cat.items.map((itm, i) => (
                      <Link
                        key={itm}
                        href={cat.route[i]}
                        onClick={onClose}
                        className={`flex items-center gap-2 text-[13px] text-[#555] py-1.5 hover:text-[#1F1753] transition-colors ${poppins.className}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0" />
                        {itm}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// ── Mobile full-screen drawer (slides in from RIGHT, covers full screen) ──────
function MobileDrawer({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    // Full-screen panel — translates in from right side
    <div
      className={`fixed inset-0 w-full h-full bg-white z-[60] flex flex-col
        transform transition-transform duration-300 ease-in-out md:hidden
        ${open ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* Drawer header with logo + close */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
        <Image
          src={logo}
          alt="Students Choice Global"
          className="h-12 w-auto"
        />
        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close menu"
        >
          <HiX size={24} className="text-[#1F1753]" />
        </button>
      </div>

      {/* Scrollable nav items */}
      <div className="flex-1 overflow-y-auto px-5 py-2">
        {navItems.map((item) => (
          <MobileNavItem key={item.label} item={item} onClose={onClose} />
        ))}
      </div>

      {/* Phone number pinned to bottom */}
      <div className="flex-shrink-0 border-t border-gray-100 px-5 py-5">
        <Link
          href="tel:+918220542614"
          onClick={onClose}
          className={`flex items-center gap-2 text-[16px] font-semibold text-[#1F1753] hover:text-[#2d2d7e] transition-colors ${poppins.className}`}
        >
          <MdOutlineLocalPhone size={22} />
          +91 8220542614
        </Link>
      </div>
    </div>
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

      {/* ── Navbar — desktop markup EXACTLY as before, only mobile additions ── */}
      <nav
        ref={navRef}
        className="flex items-center justify-between gap-6 px-6 h-23 shadow-[0_2px_12px_rgba(0,0,0,0.08)]
          left-0 right-0 fixed z-50 mx-[16.3px] md:mx-[80.9px] rounded-3xl border-gray-200 border-[1.7px] backdrop-blur-sm"
      >
        {/* Logo — unchanged */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src={logo}
            alt="Students Choice Global"
            className="h-20 w-auto"
          />
        </Link>

        {/* Desktop nav links — hidden on mobile */}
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

        {/* Desktop phone — hidden on mobile */}
        <Link
          href="tel:+918220542614"
          className="hidden md:flex items-center gap-1 text-[20px] font-semibold text-[#1F1753] flex-shrink-0 whitespace-nowrap"
        >
          <MdOutlineLocalPhone size={28} />
          +91 8220542614
        </Link>

        {/* Mobile: hamburger ONLY — no phone icon */}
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
