"use client";
import {
  FaCut,
  FaPalette,
  FaShieldAlt,
  FaBoxes,
  FaGlobe,
  FaUsers,
  FaCogs,
  FaChartLine,
  FaHeadset,
  FaLeaf,
  FaAward,
  FaShippingFast,
  FaHandshake,
  FaLightbulb,
  FaCheckCircle,
  FaIndustry,
  FaWarehouse,
  FaTruck,
  FaCertificate,
  FaEye,
  FaMagic,
  FaRuler,
  FaThermometerHalf,
  FaRecycle,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

export default function Services() {
  const hairServices = [
    {
      icon: <FaCut className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Hair Processing & Treatment",
      desc: "Professional hair processing including washing, conditioning, and treatment to ensure the highest quality human hair products.",
      features: ["Chemical-free processing", "Moisture retention", "Natural texture preservation"]
    },
    {
      icon: <FaPalette className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Custom Hair Styling",
      desc: "Custom hair styling services including straight, wavy, and curly textures from 5″ to 38″ lengths.",
      features: ["Multiple texture options", "Custom length cutting", "Style consistency"]
    },
    {
      icon: <FaShieldAlt className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Quality Control & Testing",
      desc: "Rigorous quality control processes ensuring every hair product meets international standards.",
      features: ["Strength testing", "Texture verification", "Color consistency"]
    },
    {
      icon: <FaBoxes className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Premium Packaging",
      desc: "Export-worthy packaging ensuring safe delivery and maintaining product integrity worldwide.",
      features: ["Moisture protection", "Anti-tangle packaging", "Professional presentation"]
    },
    {
      icon: <FaGlobe className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Global Export Services",
      desc: "Worldwide shipping to 50+ countries with efficient logistics and tracking systems.",
      features: ["Air & Sea shipping", "Real-time tracking", "Customs clearance"]
    },
    {
      icon: <FaUsers className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Bulk Hair Supply",
      desc: "Large-scale hair supply services delivering 50 tons monthly to meet global demand.",
      features: ["Consistent supply", "Volume discounts", "Reliable delivery"]
    },
    {
      icon: <FaCogs className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Manufacturing Excellence",
      desc: "State-of-the-art manufacturing facilities with skilled workforce and advanced technology.",
      features: ["Modern equipment", "Skilled artisans", "Efficient production"]
    },
    {
      icon: <FaChartLine className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Inventory Management",
      desc: "Smart inventory control maintaining optimal stock levels for all hair products.",
      features: ["Real-time tracking", "Demand forecasting", "Stock optimization"]
    },
    {
      icon: <FaHeadset className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Customer Support",
      desc: "Dedicated customer service team providing expert guidance and support throughout the process.",
      features: ["24/7 support", "Expert consultation", "Order tracking"]
    },
    {
      icon: <FaLeaf className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Sustainable Practices",
      desc: "Eco-friendly hair processing and packaging practices for environmental responsibility.",
      features: ["Green processing", "Recyclable packaging", "Waste reduction"]
    },
    {
      icon: <FaAward className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Certification & Compliance",
      desc: "All products meet international standards with proper certifications and compliance.",
      features: ["ISO certification", "FDA compliance", "Quality assurance"]
    },
    {
      icon: <FaShippingFast className="text-4xl text-[#1a2a5a] mx-auto mb-4" />,
      title: "Express Delivery",
      desc: "Fast and reliable delivery services ensuring timely arrival of hair products worldwide.",
      features: ["Express shipping", "On-time delivery", "Secure handling"]
    },
  ];

  const processSteps = [
    {
      icon: <FaIndustry className="text-3xl text-white" />,
      title: "Raw Hair Collection",
      desc: "Sourcing premium quality human hair from trusted suppliers"
    },
    {
      icon: <FaThermometerHalf className="text-3xl text-white" />,
      title: "Processing & Treatment",
      desc: "Professional cleaning, conditioning, and treatment processes"
    },
    {
      icon: <FaRuler className="text-3xl text-white" />,
      title: "Sorting & Grading",
      desc: "Precise sorting by length, texture, and quality standards"
    },
    {
      icon: <FaMagic className="text-3xl text-white" />,
      title: "Styling & Customization",
      desc: "Custom styling according to client specifications"
    },
    {
      icon: <FaEye className="text-3xl text-white" />,
      title: "Quality Inspection",
      desc: "Rigorous quality control and testing procedures"
    },
    {
      icon: <FaBoxes className="text-3xl text-white" />,
      title: "Packaging & Dispatch",
      desc: "Professional packaging and worldwide shipping"
    }
  ];

  const whyChooseUs = [
    {
      icon: <FaHandshake className="text-4xl text-[#1a2a5a]" />,
      title: "45+ Years Experience",
      desc: "Decades of expertise in human hair industry"
    },
    {
      icon: <FaLightbulb className="text-4xl text-[#1a2a5a]" />,
      title: "Innovation Leader",
      desc: "Pioneering new techniques and technologies"
    },
    {
      icon: <FaCheckCircle className="text-4xl text-[#1a2a5a]" />,
      title: "Quality Guarantee",
      desc: "100% satisfaction guarantee on all products"
    },
    {
      icon: <FaWarehouse className="text-4xl text-[#1a2a5a]" />,
      title: "Large Scale Production",
      desc: "50 tons monthly production capacity"
    },
    {
      icon: <FaTruck className="text-4xl text-[#1a2a5a]" />,
      title: "Global Reach",
      desc: "Serving 50+ countries worldwide"
    },
    {
      icon: <FaCertificate className="text-4xl text-[#1a2a5a]" />,
      title: "Certified Quality",
      desc: "International quality certifications"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/head2.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-4xl">
          <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Our Premium Hair Services
          </h1>
          <p className="text-white text-lg sm:text-xl md:text-2xl font-medium leading-relaxed drop-shadow-lg max-w-3xl mx-auto">
            From raw hair collection to global delivery, we provide comprehensive hair processing and export services with 45+ years of expertise.
          </p>
        </div>
      </section>

      {/* Process Steps Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2a5a] mb-6">
              Our <span className="text-blue-600">Process</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Discover how we transform raw human hair into premium quality products through our proven 6-step process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-[#1a2a5a] to-blue-700 rounded-2xl p-8 text-center text-white h-full transform hover:scale-105 transition-all duration-300 shadow-lg">
                  <div className="flex justify-center mb-4">
                    <div className="bg-white/20 rounded-full p-4">
                      {step.icon}
                    </div>
                  </div>
                  {/* <div className="absolute -top-4 -left-4 bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div> */}
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-blue-100">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-16 sm:py-20 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1a2a5a] mb-6">
            Our <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-16 text-lg">
            Comprehensive hair processing and export services designed to meet the highest international standards
          </p>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            className="pb-16"
          >
            {hairServices.map((service, i) => (
              <SwiperSlide key={i}>
                <div className="group bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full overflow-hidden">
                  <div className="p-8">
                    {/* Icon */}
                    <div className="flex justify-center mb-6">
                      <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full p-6 group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-[#1a2a5a] mb-4 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.desc}
                    </p>

                    {/* Features */}
                    <div className="space-y-2">
                      {service.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-700">
                          <FaCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2a5a] mb-6">
              Why <span className="text-blue-600">Choose Us</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Trusted by clients worldwide for our commitment to quality, innovation, and customer satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 rounded-full p-3 mr-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#1a2a5a]">{item.title}</h3>
                </div>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-[#1a2a5a] to-blue-700">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Experience Premium Hair Services?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied clients worldwide who trust DCS for their hair product needs. Get in touch with our expert team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#1a2a5a] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Quote
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#1a2a5a] transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
