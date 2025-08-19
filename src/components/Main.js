"use client";
import { useState } from "react";
import Image from "next/image";
import { RiArrowLeftWideFill } from "react-icons/ri";
import { RiArrowRightWideFill } from "react-icons/ri";

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "/image/carousel-1.jpg",
    "/image/carousel-2.jpg",
    "/image/carousel-3.jpg",
    "/image/carousel-4.jpg",
    "/image/carousel-5.jpg",
  ];
  const awards = [
    {
      img: "/image/service-1.jpg",
      text: "“Niryat Shree & Niryat Bandhu” Award For Top Exports in Non-MSME Category by FIEO (President Award)",
    },
    {
      img: "/image/service-2.jpg",
      text: '"Top Export Award Winner For Last 19 Years Continuously By The Ministry of Commerce & Industry (Govt. of India)"',
    },
    {
      img: "/image/service-3.jpg",
      text: '"Highest Foreign Exchange Earner" Award in Northern Region by FIEO (Ministry of Commerce & Industry Govt. of India)',
    },
  ];
  const services = [
    {
      title: "Quality Control",
      description:
        "DCS has a professional quality control team where all products undergo a rigorous inspection to ensure best quality to the clients",
      img: "/image/team-1.jpg",
    },
    {
      title: "Manufacturing Unit",
      description:
        "DCS has skilled, professional and experienced workforce associated with our group since many years.",
      img: "/image/team-2.jpg",
    },
    {
      title: "Inventory Control",
      description:
        "At DCS we maintain the inventory at desired levels keeping in view the best economic interest of an organisation.",
      img: "/image/team-3.jpg",
    },
    {
      title: "Packaging",
      description:
        "All the consignment will have export worthy packing to ensure that the product delivered to the buyer in safe and best condition.",
      img: "/image/team-4.jpg",
    },
    {
      title: "Labeling & Material Dispatch",
      description:
        "An effective labeling and marking is being done to ensure that every box reaches the buyer without any hindrances.",
      img: "/image/team-5.jpg",
    },
    {
      title: "Prompt Delivery",
      description:
        "Prompt shipment by Air & By Sea within the stipulated time with effective tracking details.",
      img: "/image/team-6.jpg",
    },
  ];

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <section className="relative w-full min-h-1/4 overflow-hidden">
        {/* Image */}
        <div className="w-full h-full">
          <img
            src={images[currentIndex]}
            alt="Chair"
            className="w-full h-full object-cover transition-all duration-500"
          />
        </div>

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2  text-gray-50 p-3 "
        >
          <RiArrowLeftWideFill size={24} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2  text-gray-50 p-3 "
        >
          <RiArrowRightWideFill size={24} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full ${
                idx === currentIndex ? "bg-white" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-blue-50 border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col items-center text-center hover:shadow-lg transition duration-300"
              >
                {/* Image wrapper with hover effect */}
                <div className="relative group">
                  <Image
                    src={award.img}
                    alt="Award"
                    width={250}
                    height={300}
                    className="object-contain mb-4 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-1"
                  />
                </div>

                <p className="text-gray-700 text-sm md:text-base font-medium leading-relaxed mt-2">
                  {award.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Text Section */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6">
              WELCOME TO DCS
            </h2>
            <p className="text-gray-700 mb-4">
              <strong>DCS International Trading Company</strong> is one of the
              Leading & Biggest Manufacturer and Exporter of 100% Indian Human
              Hair Double Drawn, Single Drawn, Remy and Non-Remy. Weaves,
              Extensions, Closures, Bulk Hair & Human Hair Products with
              different kind of styles (Straight, Wavy & Curly) from 5″ to 38″.
              We have about 45 years of experience in human hair business and
              supplying around 50 tons (50,000kgs) every month to China,
              Hongkong, Vietnam, Indonesia, USA, Ghana, Nigeria, European Union
              & Worldwide.
            </p>

            <p className="text-gray-700">
              We at DCS are Bold in our styles, modern in innovation,
              sophisticated in our time-tested hair expertise and guided by our
              commitment to our loyal following, we aim to reliably deliver
              superior products with unparalleled service. Under the
              administration of our mentor Mr. Prem Kumar Solanki, we are
              effectively meeting the ever increasing demands of our valued
              clients. His dedication and hard work empowered us to rise high up
              on the ladder of success.
            </p>
          </div>

          {/* Right Image Section */}
          <div className="flex justify-center">
            <Image
              src="/image/about-1.jpg"
              alt="Company Building"
              width={600}
              height={400}
              className="rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </section>

      <section
        className="relative w-full h-[150px] md:h-[150px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/bg.jpg')",
        }}
      >
        <div className="text-center px-4">
          <h2 className="text-white text-lg md:text-2xl font-bold">
            “A woman’s hair is like a crown she never takes off, reflecting her
            strength, grace, and personality.”
          </h2>
          <p className="text-white mt-2 text-sm md:text-base">
            - Martin Luther
          </p>
        </div>
      </section>

      {/* <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
        
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Why Choose Us
          </h2>

          <div className="flex flex-col lg:flex-row items-center gap-6">
         
            <div className="bg-[#5a86be] flex items-center justify-center rounded-lg h-[350px] lg:h-[450px] min-w-[200px] px-6">
              <span className="text-white font-bold  md:text-3xl lg:-rotate-90 whitespace-nowrap">
                56 Years Experience
              </span>
            </div>
          </div>
        </div>
      </section> */}

      <section className="bg-white py-14 px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-14">
          Our Quality Services
        </h2>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Image with animation on hover */}
              <div className="w-full h-60 overflow-hidden relative group">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-contain transform group-hover:scale-110 group-hover:rotate-2 transition-transform duration-500 ease-out"
                />

                {/* subtle overlay animation */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full bg-white py-12 px-4 md:px-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#1a2a5a] mb-10">
          We Export Worldwide
        </h2>

        <div className="relative flex justify-center">
          {/* World Map Image */}
          <Image
            src="/image/mapp.png" // place your uploaded map image in /public folder
            alt="Export Map"
            width={1200}
            height={600}
            className="w-full h-auto rounded-xl"
          />

          {/* Labels */}
        </div>
      </section>
    </>
  );
}
