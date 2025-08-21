"use client";
import { useState } from "react";
import Image from "next/image";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaTrophy,
  FaIndustry,
  FaGlobe,
  FaUsers,
  FaAward,
  FaLeaf,
  FaLightbulb,
  FaHandshake,
} from "react-icons/fa";

export default function NewsEvent() {
  const [activeTab, setActiveTab] = useState("news");

  const latestNews = [
    {
      id: 1,
      title: "DCS Achieves Record Monthly Export of 55 Tons",
      date: "December 15, 2024",
      category: "Company News",
      image: "/image/achieve.png",
      excerpt:
        "DCS International Trading Company has achieved a new milestone by exporting 55 tons of premium human hair products this month, marking our highest monthly export volume in company history.",
      readMore: "Read More",
    },
    {
      id: 2,
      title: "New Quality Certification ISO 9001:2015 Awarded",
      date: "December 10, 2024",
      category: "Certification",
      image: "/image/iso.png",
      excerpt:
        "We are proud to announce that DCS has been awarded the prestigious ISO 9001:2015 certification for our quality management system, reinforcing our commitment to excellence.",
      readMore: "Read More",
    },
    {
      id: 3,
      title: "Expansion of Manufacturing Facility in Delhi",
      date: "December 5, 2024",
      category: "Expansion",
      image: "/image/warehouse.png",
      excerpt:
        "DCS is expanding its manufacturing facility in Delhi to meet the growing global demand for premium Indian human hair products. The new facility will increase our production capacity by 40%.",
      readMore: "Read More",
    },
    {
      id: 4,
      title: "Partnership with Leading European Distributor",
      date: "November 28, 2024",
      category: "Partnership",
      image: "/image/patnership.png",
      excerpt:
        "DCS has entered into a strategic partnership with a leading European hair products distributor, expanding our reach across 15 European countries.",
      readMore: "Read More",
    },
    {
      id: 5,
      title: "Innovation in Hair Processing Technology",
      date: "November 20, 2024",
      category: "Innovation",
      image: "/image/inovation.png",
      excerpt:
        "We have introduced state-of-the-art hair processing technology that ensures better quality control and reduces processing time by 30% while maintaining premium standards.",
      readMore: "Read More",
    },
    {
      id: 6,
      title: "Sustainability Initiative: Eco-Friendly Packaging",
      date: "November 15, 2024",
      category: "Sustainability",
      image: "/image/eco.png",
      excerpt:
        "DCS launches eco-friendly packaging initiative, reducing plastic waste by 60% and introducing biodegradable materials for all our hair product packaging.",
      readMore: "Read More",
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "International Hair Expo 2025",
      date: "January 15-17, 2025",
      location: "Mumbai, India",
      description:
        "DCS will be showcasing our latest hair products and innovations at the largest hair industry exhibition in Asia.",
      image: "/image/event-1.jpg",
      type: "Exhibition",
    },
    {
      id: 2,
      title: "Global Hair Summit",
      date: "February 8-10, 2025",
      location: "Dubai, UAE",
      description:
        "Join us for the annual Global Hair Summit where industry leaders discuss trends, innovations, and future of the hair industry.",
      image: "/image/event-2.jpg",
      type: "Conference",
    },
    {
      id: 3,
      title: "DCS Customer Meet 2025",
      date: "March 5, 2025",
      location: "Delhi, India",
      description:
        "Annual customer meet to strengthen relationships, showcase new products, and discuss future collaborations.",
      image: "/image/event-3.jpg",
      type: "Customer Meet",
    },
  ];

  const achievements = [
    {
      icon: <FaTrophy className="text-4xl text-yellow-500" />,
      title: "Niryat Shree Award",
      description: "Top Exports in Non-MSME Category by FIEO (President Award)",
      year: "2024",
    },
    {
      icon: <FaAward className="text-4xl text-blue-500" />,
      title: "Top Export Award",
      description:
        "Winner for Last 19 Years Continuously By The Ministry of Commerce & Industry",
      year: "2024",
    },
    {
      icon: <FaGlobe className="text-4xl text-green-500" />,
      title: "Highest Foreign Exchange Earner",
      description:
        "Award in Northern Region by FIEO (Ministry of Commerce & Industry)",
      year: "2024",
    },
    {
      icon: <FaIndustry className="text-4xl text-purple-500" />,
      title: "Best Manufacturer Award",
      description: "Recognized for Excellence in Human Hair Manufacturing",
      year: "2023",
    },
    {
      icon: <FaLeaf className="text-4xl text-green-600" />,
      title: "Sustainability Excellence Award",
      description:
        "Honored for adopting eco-friendly and sustainable production practices",
      year: "2023",
    },
    {
      icon: <FaUsers className="text-4xl text-pink-500" />,
      title: "Community Impact Award",
      description:
        "Recognized for CSR initiatives and uplifting local communities",
      year: "2022",
    },
    {
      icon: <FaLightbulb className="text-4xl text-orange-500" />,
      title: "Innovation in Exports",
      description:
        "Awarded for introducing innovative techniques in global trade",
      year: "2022",
    },
    {
      icon: <FaHandshake className="text-4xl text-indigo-500" />,
      title: "Excellence in Customer Trust",
      description:
        "Recognized for building long-term global relationships with customers",
      year: "2021",
    },
  ];

  const industryUpdates = [
    {
      title: "Global Hair Market Trends 2024",
      content:
        "The global human hair market is expected to reach $13.5 billion by 2025, with increasing demand for premium quality Indian hair.",
      date: "December 12, 2024",
    },
    {
      title: "New Export Regulations Announced",
      content:
        "Government announces new regulations for hair export industry, focusing on quality standards and ethical sourcing.",
      date: "December 8, 2024",
    },
    {
      title: "Sustainable Hair Industry Initiative",
      content:
        "Industry leaders come together to promote sustainable practices in hair collection and processing.",
      date: "December 3, 2024",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/newsbanner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg">
            News & Events
          </h1>
          <h2 className="text-white text-base sm:text-lg md:text-xl font-semibold leading-relaxed drop-shadow-lg">
            Stay updated with the latest news, stories, and events shaping our
            journey. Explore highlights, announcements, and moments that matter.
          </h2>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveTab("news")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "news"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Latest News
            </button>
            {/* <button
              onClick={() => setActiveTab("events")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "events"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Upcoming Events
            </button> */}
            <button
              onClick={() => setActiveTab("achievements")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "achievements"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Achievements
            </button>
            <button
              onClick={() => setActiveTab("industry")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "industry"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Industry Updates
            </button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="bg-gray-50 min-h-screen">
        {/* Latest News Section */}
        {activeTab === "news" && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                Latest News & Updates
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestNews.map((news) => (
                  <div
                    key={news.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="h-48 overflow-hidden">
                      <Image
                        src={news.image}
                        alt={news.title}
                        width={400}
                        height={200}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-blue-600 font-semibold">
                          {news.category}
                        </span>
                        {/* <span className="text-sm text-gray-500">{news.date}</span> */}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {news.excerpt}
                      </p>
                      <button className="text-blue-600 font-semibold text-sm hover:text-blue-800 transition-colors duration-300 flex items-center">
                        {news.readMore}
                        <FaArrowRight className="ml-2 text-xs" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Upcoming Events Section */}
        {activeTab === "events" && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                Upcoming Events
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <Image
                          src={event.image}
                          alt={event.title}
                          width={300}
                          height={200}
                          className="w-full h-48 md:h-full object-cover"
                        />
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                            {event.type}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                          {event.title}
                        </h3>
                        <div className="flex items-center text-gray-600 text-sm mb-2">
                          <FaCalendarAlt className="mr-2" />
                          {event.date}
                        </div>
                        <div className="flex items-center text-gray-600 text-sm mb-3">
                          <FaMapMarkerAlt className="mr-2" />
                          {event.location}
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                          {event.description}
                        </p>
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm font-semibold">
                          Register Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Achievements Section */}
        {activeTab === "achievements" && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                Our Achievements & Awards
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex justify-center mb-4">
                      {achievement.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {achievement.description}
                    </p>
                    {/* <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                      {achievement.year}
                    </span> */}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Industry Updates Section */}
        {activeTab === "industry" && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                Industry Updates & Insights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {industryUpdates.map((update, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                      {update.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {update.content}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {update.date}
                      </span>
                      <button className="text-blue-600 font-semibold text-sm hover:text-blue-800 transition-colors duration-300">
                        Read Full Article
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Newsletter Signup Section */}
      <section className="bg-blue-900 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Stay Updated with DCS
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Subscribe to our newsletter for the latest news, events, and
            industry insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-300 border"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Have questions about our news or events? Contact our team for more
            information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300 mr-4"
              onClick={() => {
                window.location.href = "/contact-us"; // redirects to /contact
              }}
            >
              Contact us
            </button>

            <button className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors duration-300">
              Request Information
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
