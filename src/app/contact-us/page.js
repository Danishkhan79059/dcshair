"use client";
import Image from "next/image";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

export default function Contactus() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/contact.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h2 className="text-white text-base sm:text-lg md:text-2xl font-semibold leading-relaxed drop-shadow-lg">
            Connect with us for premium hair extension import-export services.
            We’re here to support your business needs with trust and quality.
          </h2>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-blue-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Info Section */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <p className="text-sm font-semibold text-orange-600 uppercase">
                Get In Touch
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2a5a] mb-4">
                Contact For Any Query
              </h2>
              <p className="text-gray-600">
                Have questions or want to discuss your next order? Our team is
                ready to assist you with personalized solutions and premium
                quality products.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-blue-900 text-xl" />
                <p className="text-gray-700">+91 11-41558352</p>
              </div>
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-blue-900 text-xl" />
                <p className="text-gray-700">dcs@dcshairs.com</p>
              </div>
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-blue-900 text-xl" />
                <p className="text-gray-700">
                  DLF Towers Shivaji Marg, Karampura, New Delhi - 110015
                </p>
              </div>
              <div className="flex items-center gap-4">
                <FaClock className="text-blue-900 text-xl" />
                <p className="text-gray-700">Mon - Sat: 9:00 AM - 7:00 PM</p>
              </div>
            </div>

            {/* Map */}
            <div className="w-full h-[250px] md:h-[300px] shadow-lg rounded-lg overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?width=600&height=400&hl=en&q=DLF Towers Shivaji Marg, 223, Shivaji Marg, Karampura Industrial Area, New Delhi, Delhi, 110015&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Form Section */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-lg  text-black">
            <h3 className="text-2xl font-semibold text-[#1a2a5a] mb-6">
              Send Us A Message
            </h3>
            <form className="space-y-6 text-black">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-4 border rounded-lg "
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-4 border rounded-lg "
                />
              </div>

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-4 border rounded-lg "
              />

              <textarea
                placeholder="Message"
                rows={6}
                className="w-full p-4 border rounded-lg "
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-900 hover:opacity-90 text-white font-semibold py-3 rounded-lg transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
