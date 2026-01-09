import React, { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const handleLinkClick = () => {
    setShowMenu(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md border-box">
      <div className="container mx-auto flex justify-between items-center py-2 px-6 lg:px-8">

        <div className="flex items-center">
          <a
            className="group flex items-center no-underline relative"
          >
            <div className="relative flex items-center justify-center">
              <div className="h-12 w-12 bg-gray-900 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-orange-500">
                <span className="text-2xl font-black text-orange-500 group-hover:text-white transition-colors">
                  M
                </span>
              </div>

              <div className="ml-0.5 flex flex-col justify-center">
                <div className="flex items-baseline">
                  <span className="text-2xl font-black tracking-tighter text-gray-900 leading-none">
                    AN<span className="text-orange-500">.</span>
                  </span>
                </div>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 mt-1 ml-1">
                  .NET Dev
                </span>
              </div>
            </div>
          </a>
        </div>

        <div className="hidden md:flex space-x-8 lg:space-x-12">
          {["home", "about", "services", "skills", "projects", "contact"].map(
            (link) => (
              <a
                key={link}
                href={`#${link}`}
                className="relative text-gray-800 text-lg font-bold transition duration-300 hover:text-orange-500 group"
              >
                <span className="capitalize">{link}</span>
                <span className="absolute left-0 -bottom-1 w-0 h-1 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            )
          )}
        </div>

        <div className="md:hidden text-gray-800 flex items-center">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="focus:outline-none p-2"
          >
            {showMenu ? (
              <FaXmark className="text-3xl" />
            ) : (
              <FaBars className="text-3xl" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`absolute top-full left-0 w-full bg-white p-6 border-t border-gray-100 flex flex-col space-y-4 shadow-2xl transition-all duration-300 ${
          showMenu
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-5"
        }`}
      >
        {["home", "about", "skills", "projects", "contact"].map((link) => (
          <a
            key={link}
            href={`#${link}`}
            className="text-gray-800 text-xl font-bold hover:text-orange-500 w-full"
            onClick={handleLinkClick}
          >
            <span className="capitalize">{link}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
