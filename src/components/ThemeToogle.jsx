import React, { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

import { FaArrowUp } from "react-icons/fa";
import useScrollProgress from "../components/CustomHooks.js/useScrollProgress.js";

const ThemeToggle = () => {
  const [dark, setDark] = useState(false);
  const scrollPercent = useScrollProgress();

  const size = 60;
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollPercent / 100) * circumference;

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="fixed right-8 bottom-28 z-50 w-10 h-20 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-105 transition"
      >
        {dark ? (
          <FaMoon className="text-gray-800" />
        ) : (
          <FaSun className="text-yellow-400" />
        )}
      </button>

      <button
        onClick={handleScrollTop}
        className="fixed bottom-6 right-6 z-50"
        aria-label="Scroll to top"
      >
        <div className="relative w-[60px] h-[60px]">
          <svg
            className="absolute top-0 left-0 transform rotate-[-90deg]"
            width={size}
            height={size}
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="rgba(255, 75, 95, 0.15)"
              strokeWidth={strokeWidth}
              fill="none"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#FF4B5F"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <div className="w-full h-full bg-[#3f3939] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            <FaArrowUp className="text-[#ee001c]" />
          </div>
        </div>
      </button>
    </>
  );
};

export default ThemeToggle;
