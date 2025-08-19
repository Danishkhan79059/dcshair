"use client";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { HiLocationMarker, HiPhone, HiMail } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="bg-[#141E4C] text-white py-5">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Corporate Office */}
        <div>
          <h3 className="font-bold text-lg mb-4">Corporate Office :</h3>
          <p className="flex items-start gap-2 mb-2">
            <HiLocationMarker className="text-xl mt-1" />
            223 DLF Tower, 15 Shivaji Marg, Moti Nagar, New Delhi-110015 (INDIA)
          </p>
          <p className="flex items-center gap-2 mb-2">
            <HiPhone className="text-xl" /> +91-11-41558352
          </p>
          <p className="flex items-center gap-2 mb-4">
            <HiMail className="text-xl" /> dcs@dcshairs.com
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="p-2 border border-white rounded-full hover:bg-white hover:text-[#141E4C] transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="p-2 border border-white rounded-full hover:bg-white hover:text-[#141E4C] transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-2 border border-white rounded-full hover:bg-white hover:text-[#141E4C] transition"
            >
              <FaYoutube />
            </a>
            <a
              href="#"
              className="p-2 border border-white rounded-full hover:bg-white hover:text-[#141E4C] transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Branch Unit */}
        <div>
          <h3 className="font-bold text-lg mb-4">Branch Unit :</h3>
          <p className="flex items-start gap-2">
            <HiLocationMarker className="text-xl mt-1" />
            Plot No. 81-B, Sector – 5, IMT Manesar, Gurugram, Haryana-122050
            (INDIA)
          </p>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-bold text-lg mb-4">Services</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-gray-300 ">
                › Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-300 ">
                › Products
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-300 ">
                › Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-300 ">
                › News & Event
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-300 ">
                › CSR
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-bold text-lg mb-4">Newsletter</h3>
          <p className="mb-3 text-sm">
            Don’t miss our future updates! Get Subscribed Today!
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 rounded-l-md w-full text-black bg-white focus:outline-none"
            />
            <button className="bg-blue-600 px-4 py-2 rounded-r-md font-semibold hover:bg-blue-700">
              SignUp
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-600 mt-10 pt-5 text-center text-sm flex flex-col md:flex-row justify-between items-center px-6">
        <p>© DCS International Trading Company, All Right Reserved.</p>
        <p>
          Designed by{" "}
          <a href="#" className="hover:underline">
            MADDOX SQUARE
          </a>
        </p>
      </div>
    </footer>
  );
}
