"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  FaBars,
  FaTimes,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/about" },
    { name: "PRODUCTS", href: "/product" },
    { name: "SERVICES", href: "/services" },
    { name: "PROCESSING", href: "/processing" },
    { name: "ACHIEVEMENTS & AWARDS", href: "/news-achievement" },
    { name: "NEWS & EVENTS", href: "/news-event" },
    { name: "CSR", href: "/csr" },
    { name: "CONTACT", href: "/contact-us" },
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      document.body.style.overflow = "hidden"; // Prevent body scroll when menu is open
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 ${
        scrolled
          ? "bg-white/95 header-backdrop header-shadow"
          : "bg-white shadow-lg"
      }`}
    >
      {/* Top Contact Bar     transition-all duration-300 animate-slideInFromTop*/}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-2 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 mb-2 md:mb-0">
            <div className="flex items-center gap-2">
              <FaPhone className="text-blue-100" />
              <span>+91 11-41558352</span>
            </div>
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-blue-100" />
              <span>dcs@dcshairs.com</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-blue-100" />
            <span>New Delhi, Karampura, India</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-gray-100 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          {/* Mobile Header */}
          <div className="md:hidden flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a href="/">
                <img
                  src="/image/dcslogo.png"
                  alt="DCS International"
                  className="w-16 h-16 object-contain rounded-lg "
                />
              </a>
              <div>
                <h1 className="text-lg font-bold text-blue-900 leading-tight">
                  DCS INTERNATIONAL
                </h1>
                <div className="bg-gradient-to-r from-white/40 via-blue-200/100 to-white/40 text-blue-900 text-xs px-2 py-1 rounded font-semibold ">
                  ★★ Two Star Export House
                </div>
              </div>
            </div>
            <button
              ref={buttonRef}
              className="p-2 rounded-lg bg-blue-900 text-white hover:bg-blue-800 transition-colors duration-200"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>

          {/* Desktop Header */}
          <div className="hidden md:flex items-center justify-between">
            <div className="flex items-center gap-6">
              <a href="/">
                <img
                  src="/image/dcslogo.png"
                  alt="DCS International"
                  className="w-40 h-20 object-contain rounded-lg cursor-pointer"
                />
              </a>
              <div className="flex flex-col">
                <h1 className="text-3xl font-bold text-blue-900 tracking-wide leading-tight">
                  DCS INTERNATIONAL TRADING COMPANY
                </h1>
                <div className="bg-gradient-to-r from-white/40 via-blue-300/50 to-white/40 text-blue-900 text-xs px-2 py-1 rounded font-semibold">
                  ★★ Two Star Export House
                </div>

                <p className="text-sm mt-1 text-gray-600 italic">
                  Recognized By The Govt. of India
                </p>
              </div>
            </div>

            <div className="text-right max-w-md">
              <p className="text-lg font-semibold text-blue-900 leading-relaxed">
                "Top Export Award Winner For Consecutive
                <span className="inline-block pl-[4.5rem]">
                  19 Years By The Ministry of Commerce & Industry (Govt. of
                  india)"
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <ul className="flex justify-center space-x-1">
            {navLinks.map((link, index) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  className={`relative px-4 py-4 text-sm font-semibold text-blue-900 hover:text-blue-700 transition-all duration-200 group block ${
                    activeLink === link.href
                      ? "text-blue-700"
                      : "text-blue-900 hover:text-blue-700"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 w-0 h-0.5 bg-blue-700 transition-all duration-300 group-hover:w-full ${
                      activeLink === link.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <div
        ref={menuRef}
        className={`md:hidden fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 mobile-menu-overlay ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      >
        <div
          className={`absolute top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <img
                src="/image/dcslogo.png"
                alt="DCS International"
                className="w-16 h-16 object-contain rounded-lg"
              />
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <FaTimes size={20} className="text-gray-600" />
              </button>
            </div>

            <nav>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="block px-4 py-2 text-blue-900 font-semibold hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-all duration-200"
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 pt-2 border-t border-gray-200">
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-gray-600">
                  <FaPhone className="text-blue-600" />
                  <span>+91 11-41558352</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <FaEnvelope className="text-blue-600" />
                  <span>dcs@dcshairs.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <FaMapMarkerAlt className="text-blue-600" />
                  <span>New delhi, Karampura</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
