"use client";
import {
  FaGlobe,
  FaHandshake,
  FaLightbulb,
  FaLeaf,
  FaTrain,
  FaShippingFast,
  FaUsers,
  FaShieldAlt,
  FaClock,
  FaCogs,
  FaChartLine,
  FaNetworkWired,
  FaHeadset,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

export default function Services() {
  const values = [
    {
      icon: <FaHandshake className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "56 Years of Trust",
      desc: "With over five decades in the logistics industry, DCS International Train Company has built long-term partnerships based on reliability and trust.",
    },
    {
      icon: <FaLightbulb className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Smart Logistics",
      desc: "We continuously innovate with technology-driven solutions to ensure faster, safer, and more efficient transport services.",
    },
    {
      icon: <FaLeaf className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Sustainable Transport",
      desc: "Committed to eco-friendly operations, we optimize routes and use sustainable practices to reduce environmental impact.",
    },
    {
      icon: <FaGlobe className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Global Connectivity",
      desc: "Delivering goods seamlessly across borders, ensuring your products—including specialty items like hair products—reach every corner of the world.",
    },
    {
      icon: <FaTrain className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "One-Stop Transport Solution",
      desc: "From local deliveries to international shipments, we provide complete logistics services all under one roof.",
    },
    {
      icon: <FaShippingFast className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Timely Deliveries",
      desc: "We understand time sensitivity. Our efficient train and logistics network ensures on-time deliveries every time.",
    },
    {
      icon: <FaUsers className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Customer-Centric Service",
      desc: "Our clients are at the heart of everything we do—personalized support and dedicated service at every step.",
    },
    {
      icon: <FaShieldAlt className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Safety & Security",
      desc: "We prioritize safe handling and secure transportation of all goods, ensuring peace of mind for our customers.",
    },
    {
      icon: <FaClock className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "24/7 Availability",
      desc: "Round-the-clock operations to keep your supply chain moving without delays.",
    },
    {
      icon: <FaCogs className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Advanced Infrastructure",
      desc: "Equipped with modern trains, warehouses, and digital systems for world-class logistics.",
    },
    {
      icon: <FaChartLine className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Scalable Solutions",
      desc: "Our logistics services grow with your business, from small loads to large-scale consignments.",
    },
    {
      icon: <FaNetworkWired className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Strong Network",
      desc: "A vast network of partners and routes ensures uninterrupted transport services worldwide.",
    },
    {
      icon: <FaHeadset className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Dedicated Support",
      desc: "Our expert support team assists you at every step of your logistics journey.",
    },
  ];

  return (
    <>
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/head2.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h2 className="text-white text-base sm:text-lg md:text-2xl font-semibold leading-relaxed drop-shadow-lg">
            Powering global trade with seamless supply to 56 countries, we take
            pride in delivering products and services that meet international
            standards of trust and excellence.
          </h2>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1a2a5a] mb-6">
            Our <span className="text-blue-900">Services</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-sm sm:text-base">
            Delivering excellence through innovation, quality, and reliability
            in every service we provide.
          </p>

          {/* Swiper Slider */}
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={25}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            className="pb-12"
          >
            {values.map((val, i) => (
              <SwiperSlide key={i}>
                <div className="group p-8 bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 h-full flex flex-col items-center text-center relative overflow-hidden">
                  {/* Hover animation background */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-blue-100 opacity-0 group-hover:opacity-100 transition duration-500"></div>

                  {/* Icon */}
                  <div className="relative z-10 mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-[#1a2a5a] text-3xl group-hover:scale-110 transition duration-300">
                    {val.icon}
                  </div>

                  {/* Title */}
                  <h3 className="relative z-10 text-lg sm:text-xl font-bold text-[#1a2a5a] mb-3 group-hover:text-blue-600 transition">
                    {val.title}
                  </h3>

                  {/* Description */}
                  <p className="relative z-10 text-gray-600 text-sm sm:text-base leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}
