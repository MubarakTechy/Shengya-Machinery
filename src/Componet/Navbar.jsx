"use client";
import Image from "next/image";
import max from "../../src/image/shay.png"; // your logo
import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/product" },
    { name: "Faq", path: "/Faq" },
    { name: "Contact us ", path: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <Image
                src={max}
                alt="Shengya Logo"
                width={160}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link, index) =>
              link.name === "Contact" ? (
                <Link
                  key={index}
                  href={link.path}
                  className="bg-[#00563D] text-white  hover:bg-[#004830] px-4 py-2 rounded-md text-sm font-bold transition duration-300"
                >
                  {link.name}
                </Link>
              ) : (
                <Link
                  key={index}
                  href={link.path}
                  className="text-gray-700 hover:text-[#00563D] px-3 py-2 rounded-md text-sm font-bold transition duration-300"
                >
                  {link.name}
                </Link>
              )
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-gray-600 hover:text-[#00563D] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#00563D]"
            >
              <span className="sr-only">Open main menu</span>
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span
                  className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    isOpen ? "rotate-45 translate-y-1.5" : "-translate-y-1"
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-6 bg-current transition duration-300 ease-in-out ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    isOpen ? "-rotate-45 -translate-y-1.5" : "translate-y-1"
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 items-center justify-center flex flex-col pb-4 space-y-2 bg-white border-t border-gray-200">
          {navLinks.map((link, index) =>
            link.name === "Contact" ? (
              <Link
                key={index}
                href={link.path}
                onClick={closeMenu}
                className="bg-[#00563D] text-white hover:bg-[#004830] block px-3 py-2 rounded-md text-base font-bold text-center transition duration-300"
              >
                {link.name}
              </Link>
            ) : (
              <Link
                key={index}
                href={link.path}
                onClick={closeMenu}
                className="text-gray-700 hover:text-[#00563D] block px-3 py-2 rounded-md text-base font-bold transition duration-300"
              >
                {link.name}
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
