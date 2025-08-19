"use client";
import Image from "next/image";
import { FaGlobe, FaHandshake, FaLightbulb, FaLeaf } from "react-icons/fa";

export default function About() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/carousel-2.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h2 className="text-white text-base sm:text-lg md:text-2xl font-semibold leading-relaxed drop-shadow-lg">
            “Our journey is inspired by women — their resilience, creativity,
            and strength. We believe every woman deserves to feel confident,
            valued, and celebrated every day.”
          </h2>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-10 lg:px-20 bg-white">
        <div className="max-w-6xl mx-auto text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a5a] mb-8 text-center">
            About Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
            <div>
              <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base md:text-lg">
                <span className="font-semibold text-[#1a2a5a]">
                  DCS International Trading Company
                </span>{" "}
                is a pioneer in the global human hair industry. With our
                expertise in 100% Indian Human Hair, we manufacture and export
                Double Drawn, Single Drawn, Remy and Non-Remy hair.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base md:text-lg">
                With over <span className="font-semibold">56 years</span> of
                excellence, we export more than 50 tons of premium-quality hair
                every month across Asia, Africa, Europe, and America.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base md:text-lg">
                Our company is built on innovation, trust, and craftsmanship.
                Every strand we process is a promise of quality, empowering
                women to feel beautiful and confident worldwide.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                What sets us apart is our dedication to sustainable sourcing,
                ethical practices, and long-lasting partnerships with clients
                globally.
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="/image/about-hair.jpg"
                alt="About DCS International"
                width={500}
                height={400}
                className="rounded-2xl shadow-lg object-cover w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-12 sm:py-16 bg-[#1a2a5a] text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">56+</h3>
            <p className="text-gray-200 mt-2 text-sm sm:text-base">
              Years of Experience
            </p>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              50 Tons
            </h3>
            <p className="text-gray-200 mt-2 text-sm sm:text-base">
              Monthly Export
            </p>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">100+</h3>
            <p className="text-gray-200 mt-2 text-sm sm:text-base">
              Global Clients
            </p>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">38”</h3>
            <p className="text-gray-200 mt-2 text-sm sm:text-base">
              Longest Hair Length
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-10 lg:px-20 bg-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center">
            <Image
              src="/image/founder.jpg"
              alt="Founder"
              width={400}
              height={400}
              className="rounded-full shadow-2xl object-cover border-4 border-[#1a2a5a] w-56 sm:w-72 md:w-80 h-auto"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a2a5a] mb-4">
              Meet Our Founder
            </h2>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">
              Mr. Prem Kumar Solanki
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base md:text-lg">
              A visionary leader, Mr. Solanki established DCS International with
              the mission of taking Indian Human Hair to the world. His passion
              and innovative approach transformed the company into a global
              brand.
            </p>
            <blockquote className="italic text-gray-600 border-l-4 border-[#1a2a5a] pl-4 text-sm sm:text-base md:text-lg">
              “Success comes from passion, persistence, and a commitment to
              excellence. At DCS, we believe beauty is not just seen — it is
              felt.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-10 lg:px-20 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a5a] mb-10">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-black">
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <FaHandshake className="text-3xl sm:text-4xl text-[#1a2a5a] mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-semibold mb-2">Trust</h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Building transparent and ethical relationships worldwide.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <FaLightbulb className="text-3xl sm:text-4xl text-[#1a2a5a] mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-semibold mb-2">
                Innovation
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Continuously innovating to deliver premium hair products.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <FaLeaf className="text-3xl sm:text-4xl text-[#1a2a5a] mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-semibold mb-2">
                Sustainability
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Ethical sourcing and eco-friendly processes.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <FaGlobe className="text-3xl sm:text-4xl text-[#1a2a5a] mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-semibold mb-2">
                Global Reach
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Serving clients in over 30 countries worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-10 lg:px-20 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center text-black">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a5a] mb-10">
            Why Choose DCS?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-base sm:text-lg font-semibold mb-2">
                Premium Quality
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Every strand meets strict international quality standards.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-base sm:text-lg font-semibold mb-2">
                Worldwide Shipping
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Smooth and timely delivery of bulk orders globally.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-base sm:text-lg font-semibold mb-2">
                Trusted by Clients
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Trusted worldwide for consistency, ethics, and service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
