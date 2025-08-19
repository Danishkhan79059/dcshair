"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/about" },
    { name: "PRODUCTS", href: "/products" },
    { name: "SERVICES", href: "/services" },
    { name: "PROCESSING", href: "/processing" },
    { name: "ACHIEVEMENTS & AWARDS", href: "/news-achievement" },
    { name: "NEWS & EVENTS", href: "/news" },
    { name: "CSR", href: "/csrpage" },
    { name: "CONTACT", href: "/contact-us" },
  ];

  // Outside click listener
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-10 py-4 bg-gradient-to-r from-blue-950 to-blue-800 text-white relative">
        {/* Mobile View: Logo (Left) + Hamburger (Right) */}
        <div className="md:hidden flex items-center justify-between w-full">
          <img
            src="/image/dcssmalllogo.jpg"
            alt="Company Logo"
            className="w-40 h-20 object-contain"
          />
          <button
            ref={buttonRef}
            className="text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
          </button>
        </div>

        {/* Desktop/Tablet: Logo + Title */}
        <div className="hidden md:flex items-center gap-6">
          <img
            src="/image/dcssmalllogo.jpg"
            alt="Company Logo"
            className="w-24 h-24 object-contain"
          />
          <div className="flex flex-col">
            <h1 className="text-2xl font-extrabold tracking-wide leading-tight">
              DCS INTERNATIONAL TRADING COMPANY
            </h1>
            <div className="bg-yellow-400 text-blue-950 text-sm px-3 py-1 mt-1 inline-block rounded-md shadow font-semibold">
              ★★ Two Star Export House
            </div>
            <p className="text-sm mt-1 italic opacity-90">
              Recognized By The Govt. of India
            </p>
          </div>
        </div>

        {/* Right Side Text (hidden in mobile) */}
        <p className="hidden md:block text-right text-lg font-semibold max-w-xl leading-relaxed">
          "Top Export Award Winner For Consecutive 19 Years By The Ministry of
          Commerce & Industry (Govt. of India)"
        </p>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block bg-gray-100 border-t border-gray-200">
        <div className="flex justify-left px-12 py-3">
          <ul className="flex flex-wrap gap-10 text-base font-semibold text-blue-950">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="relative hover:text-blue-700 transition-colors duration-200 after:content-[''] after:block after:w-0 after:h-[2px] after:bg-blue-700 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <ul
          ref={menuRef}
          className="md:hidden bg-gray-100 px-6 py-4 space-y-4 text-blue-950 font-semibold shadow-inner animate-slideDown"
        >
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="block hover:text-blue-700"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
