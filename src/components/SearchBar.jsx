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
      <div className="flex items-center gap-3 sm:gap-4">

        {/* INPUT */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="
            w-60 sm:w-150
            h-10 sm:h-12.5
            px-4 sm:px-6
            text-[14px] sm:text-[16px]
            rounded-xl sm:rounded-2xl
            border-2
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
            w-12.5 sm:w-15
            h-10 sm:h-12.5
            rounded-xl sm:rounded-2xl
            bg-[#24195D]
            flex items-center justify-center
            transition
            duration-300
            hover:bg-[#322B7A]
          "
        >
          <Search size={18} className="text-white sm:w-5 sm:h-5" />
        </button>

      </div>
    </div>
  );
}
