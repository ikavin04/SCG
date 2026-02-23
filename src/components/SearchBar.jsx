"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar({
  placeholder = "Search...",
  onSearch,
}) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (onSearch) onSearch(query);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="w-full flex justify-center">
      <div className="flex items-center gap-[12px] sm:gap-[16px]">

        {/* INPUT */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="
            w-[240px] sm:w-[600px]
            h-[40px] sm:h-[50px]
            px-[16px] sm:px-[24px]
            text-[14px] sm:text-[16px]
            rounded-[12px] sm:rounded-[16px]
            border-[2px]
            border-[#D9D9D9]
            bg-[#F5F5F5]
            outline-none
            focus:border-[#1F1753]
            placeholder:text-[#8C8C8C]
            transition
          "
        />

        {/* BUTTON */}
        <button
          onClick={handleSearch}
          className="
            w-[50px] sm:w-[60px]
            h-[40px] sm:h-[50px]
            rounded-[12px] sm:rounded-[16px]
            bg-[#24195D]
            flex items-center justify-center
            transition
            duration-300
            hover:bg-[#322B7A]
          "
        >
          <Search size={18} className="text-white sm:w-[20px] sm:h-[20px]" />
        </button>

      </div>
    </div>
  );
}
