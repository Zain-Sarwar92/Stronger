import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "./Logo";
import NavMenu from "./NavMenu";
import LanguageSelector from "./LanguageSelector";
import Icons from "./Icons";
import CheckInButton from "./CheckInButton";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full px-4 py-3 border-b shadow-sm bg-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-6 md:space-x-10">
          <Logo />
          <div className="hidden lg:block">
            <NavMenu />
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-4 md:space-x-6">
          <LanguageSelector />
          <Icons />
          <CheckInButton />
        </div>

        <button
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="lg:hidden text-2xl text-gray-700"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden mt-4 space-y-4 border-t pt-4 flex flex-col">
          <NavMenu />
          <LanguageSelector />
          <Icons />
          <CheckInButton />
        </div>
      )}
    </header>
  );
};

export default Header;
