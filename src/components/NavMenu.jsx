import React, { useState, useEffect, useRef } from "react";
import useClickOutside from "./CustomHooks.js/useHandleOutsideClick";

const NavMenu = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click or scroll
  useClickOutside(dropdownRef, () => setDropdownOpen(false));

  return (
    <nav className="flex space-x-6 text-sm text-gray-700 font-medium">
      <a href="#" className="hover:text-teal-600">
        Home
      </a>
      <a href="#" className="hover:text-teal-600">
        Self-care
      </a>

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen((prev) => !prev)}
          className="flex items-center hover:text-teal-600"
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
        >
          <span>Our Experts</span>
          <svg className="ml-1 w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {dropdownOpen && (
          <div className="absolute top-full left-0 mt-2 w-40 bg-white shadow-lg z-10 rounded-md overflow-hidden">
            {["Expert 1", "Expert 2", "Expert 3"].map((name, idx) => (
              <a
                key={idx}
                href="#"
                className="block px-4 py-2 text-sm hover:bg-gray-100"
                tabIndex={0}
              >
                {name}
              </a>
            ))}
          </div>
        )}
      </div>

      <a href="#" className="hover:text-teal-600">
        Dashboard
      </a>
    </nav>
  );
};

export default NavMenu;
