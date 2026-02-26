"use client";

import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";

export default function SearchBar({
  placeholder = "Search...",
  onSearch,
  suggestions = [], // array of course titles passed from parent
}) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef(null);

  // Filter suggestions as user types
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (q.length === 0) {
      setFiltered([]);
      setShowDropdown(false);
      return;
    }
    const matches = suggestions.filter((s) =>
      s.toLowerCase().includes(q)
    );
    setFiltered(matches);
    setShowDropdown(matches.length > 0);
  }, [query, suggestions]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (value = query) => {
    setShowDropdown(false);
    if (onSearch) onSearch(value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") setShowDropdown(false);
  };

  const handleSuggestionClick = (title) => {
    setQuery(title);
    handleSearch(title);
  };

  const handleClear = () => {
    setQuery("");
    setFiltered([]);
    setShowDropdown(false);
    if (onSearch) onSearch("");
  };

  return (
    <div className="w-full flex justify-center">
      <div className="relative flex items-center gap-3 sm:gap-4" ref={containerRef}>

        {/* INPUT WRAPPER */}
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => filtered.length > 0 && setShowDropdown(true)}
            placeholder={placeholder}
            className="
              w-60 sm:w-150
              h-10 sm:h-12.5
              px-4 sm:px-6
              pr-10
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

          {/* CLEAR BUTTON */}
          {query && (
            <button
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8C8C] hover:text-[#1F1753] transition"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}

          {/* SUGGESTIONS DROPDOWN */}
          {showDropdown && (
            <ul
              className="
                absolute top-full left-0 mt-2
                w-full
                bg-white
                border border-[#D9D9D9]
                rounded-xl
                shadow-lg
                z-50
                max-h-64
                overflow-y-auto
              "
            >
              {filtered.map((title, i) => (
                <li
                  key={i}
                  onClick={() => handleSuggestionClick(title)}
                  className="
                    px-4 py-3
                    text-[14px] text-[#1F1753]
                    hover:bg-[#F0EFF8]
                    cursor-pointer
                    flex items-center gap-2
                    border-b last:border-b-0 border-[#F0F0F0]
                    transition
                  "
                >
                  <Search size={13} className="text-[#8C8C8C] shrink-0" />
                  {/* Highlight matching part */}
                  <HighlightMatch text={title} query={query} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* SEARCH BUTTON */}
        <button
          onClick={() => handleSearch()}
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

// Helper: highlights the matching substring
function HighlightMatch({ text, query }) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <span>{text}</span>;
  return (
    <span>
      {text.slice(0, idx)}
      <span className="font-semibold text-[#24195D] bg-[#E8E6F5] rounded px-0.5">
        {text.slice(idx, idx + query.length)}
      </span>
      {text.slice(idx + query.length)}
    </span>
  );
}