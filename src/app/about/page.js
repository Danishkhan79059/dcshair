"use client";
import Image from "next/image";
import { FaGlobe, FaHandshake, FaLightbulb, FaLeaf, FaAward, FaUsers, FaShieldAlt, FaHeart, FaStar, FaCheckCircle } from "react-icons/fa";

export default function About() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/carousel-2.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-4xl">
          <h1 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-tight drop-shadow-lg mb-4">
            About DCS International
          </h1>
          <h2 className="text-white text-lg sm:text-xl md:text-2xl font-medium leading-relaxed drop-shadow-lg">
            "Empowering Beauty Worldwide with Premium Indian Human Hair"
          </h2>
          <p className="text-white text-base sm:text-lg mt-6 max-w-2xl mx-auto drop-shadow-lg">
            Leading the global human hair industry with 56+ years of excellence, 
            innovation, and unwavering commitment to quality.
          </p>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2a5a] mb-6">
              Our Story
            </h2>
            <div className="w-24 h-1 bg-[#1a2a5a] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a2a5a] mb-6">
                DCS International Trading Company
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Founded in 1967, <span className="font-semibold text-[#1a2a5a]">DCS International Trading Company</span> 
                has emerged as a global leader in the human hair industry. What started as a small family business 
                has grown into one of the most trusted names in premium Indian human hair exports.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                With our headquarters in India, we specialize in sourcing, processing, and exporting 
                <span className="font-semibold"> 100% Indian Human Hair</span> in various forms including 
                Double Drawn, Single Drawn, Remy, and Non-Remy hair extensions and wigs.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Our commitment to quality, ethical sourcing, and customer satisfaction has made us 
                the preferred choice for beauty professionals and hair product manufacturers worldwide.
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="/image/about-1.jpg"
                alt="DCS International Hair Processing"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl object-cover w-full max-w-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-20 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2a5a] mb-6">
              Our Mission & Vision
            </h2>
            <div className="w-24 h-1 bg-[#1a2a5a] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-center mb-6">
                <FaHeart className="text-5xl text-[#1a2a5a] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#1a2a5a] mb-4">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg text-center">
                To provide the highest quality Indian human hair products while maintaining 
                ethical sourcing practices and empowering women worldwide to feel confident 
                and beautiful through our premium hair solutions.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-center mb-6">
                <FaStar className="text-5xl text-[#1a2a5a] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#1a2a5a] mb-4">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg text-center">
                To be the global leader in the human hair industry, setting standards for 
                quality, innovation, and sustainability while creating lasting partnerships 
                with clients across the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 sm:py-20 bg-[#1a2a5a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Our Achievements
            </h2>
            <div className="w-24 h-1 bg-white mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <FaAward className="text-4xl md:text-5xl mx-auto mb-4 text-yellow-400" />
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">56+</h3>
              <p className="text-gray-200 text-sm sm:text-base">
                Years of Excellence
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <FaGlobe className="text-4xl md:text-5xl mx-auto mb-4 text-blue-400" />
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">50+</h3>
              <p className="text-gray-200 text-sm sm:text-base">
                Countries Served
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <FaUsers className="text-4xl md:text-5xl mx-auto mb-4 text-green-400" />
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">1000+</h3>
              <p className="text-gray-200 text-sm sm:text-base">
                Global Clients
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <FaLeaf className="text-4xl md:text-5xl mx-auto mb-4 text-emerald-400" />
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">50T</h3>
              <p className="text-gray-200 text-sm sm:text-base">
                Monthly Export
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2a5a] mb-6">
              Our Premium Products
            </h2>
            <div className="w-24 h-1 bg-[#1a2a5a] mx-auto"></div>
            <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto">
              We offer a comprehensive range of premium Indian human hair products 
              that meet the highest international quality standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/remyhair.png"
                alt="Remy Hair"
                width={200}
                height={200}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-xl font-bold text-[#1a2a5a] mb-3">Remy Hair</h3>
              <p className="text-gray-600 text-sm">
                Premium cuticle-aligned hair with natural shine and texture
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/Non-Remy.png"
                alt="Non-Remy Hair"
                width={200}
                height={200}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-xl font-bold text-[#1a2a5a] mb-3">Non-Remy Hair</h3>
              <p className="text-gray-600 text-sm">
                Affordable quality hair with processed cuticles
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/straighthair.png"
                alt="Straight Hair"
                width={200}
                height={200}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-xl font-bold text-[#1a2a5a] mb-3">Straight Hair</h3>
              <p className="text-gray-600 text-sm">
                Smooth, sleek hair perfect for straight styles
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/premeiumhair.png"
                alt="Premium Hair"
                width={200}
                height={200}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-xl font-bold text-[#1a2a5a] mb-3">Premium Hair</h3>
              <p className="text-gray-600 text-sm">
                Our highest quality hair with exceptional durability
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-20 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2a5a] mb-6">
              Our Core Values
            </h2>
            <div className="w-24 h-1 bg-[#1a2a5a] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <FaHandshake className="text-5xl text-[#1a2a5a] mx-auto mb-6" />
              <h3 className="text-xl font-bold text-[#1a2a5a] mb-4">Trust & Integrity</h3>
              <p className="text-gray-600">
                Building transparent and ethical relationships with our clients, 
                suppliers, and partners worldwide.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <FaLightbulb className="text-5xl text-[#1a2a5a] mx-auto mb-6" />
              <h3 className="text-xl font-bold text-[#1a2a5a] mb-4">Innovation</h3>
              <p className="text-gray-600">
                Continuously improving our processes and products to deliver 
                the highest quality hair solutions.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <FaLeaf className="text-5xl text-[#1a2a5a] mx-auto mb-6" />
              <h3 className="text-xl font-bold text-[#1a2a5a] mb-4">Sustainability</h3>
              <p className="text-gray-600">
                Committed to ethical sourcing and eco-friendly processing methods 
                that protect our environment.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <FaShieldAlt className="text-5xl text-[#1a2a5a] mx-auto mb-6" />
              <h3 className="text-xl font-bold text-[#1a2a5a] mb-4">Quality Assurance</h3>
              <p className="text-gray-600">
                Every product undergoes rigorous quality checks to ensure 
                it meets international standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2a5a] mb-6">
              Why Choose DCS?
            </h2>
            <div className="w-24 h-1 bg-[#1a2a5a] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <FaCheckCircle className="text-3xl text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-[#1a2a5a] mb-2">Premium Quality</h3>
                <p className="text-gray-600">
                  Every strand meets strict international quality standards with 
                  natural shine and texture preservation.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <FaCheckCircle className="text-3xl text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-[#1a2a5a] mb-2">Global Shipping</h3>
                <p className="text-gray-600">
                  Reliable worldwide shipping with tracking and insurance for 
                  all bulk orders and shipments.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <FaCheckCircle className="text-3xl text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-[#1a2a5a] mb-2">Expert Support</h3>
                <p className="text-gray-600">
                  Dedicated customer service team providing expert guidance 
                  and support throughout your journey.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <FaCheckCircle className="text-3xl text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-[#1a2a5a] mb-2">Custom Solutions</h3>
                <p className="text-gray-600">
                  Tailored hair solutions to meet your specific requirements 
                  and business needs.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <FaCheckCircle className="text-3xl text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-[#1a2a5a] mb-2">Certified Products</h3>
                <p className="text-gray-600">
                  All products come with quality certificates and meet 
                  international health and safety standards.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <FaCheckCircle className="text-3xl text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-[#1a2a5a] mb-2">Long-term Partnership</h3>
                <p className="text-gray-600">
                  Building lasting relationships with clients through 
                  consistent quality and reliable service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-20 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2a5a] mb-6">
              Awards & Recognition
            </h2>
            <div className="w-24 h-1 bg-[#1a2a5a] mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/award.jpg"
                alt="Award 1"
                width={150}
                height={150}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/award0.jpg"
                alt="Award 2"
                width={150}
                height={150}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/award1.jpg"
                alt="Award 3"
                width={150}
                height={150}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/award2.jpg"
                alt="Award 4"
                width={150}
                height={150}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/award3.jpg"
                alt="Award 5"
                width={150}
                height={150}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <Image
                src="/image/award5.jpg"
                alt="Award 6"
                width={150}
                height={150}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-20 bg-[#1a2a5a] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Join thousands of satisfied clients worldwide who trust DCS International 
            for their premium human hair needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#1a2a5a] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300">
              Get Quote Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#1a2a5a] transition-all duration-300">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
