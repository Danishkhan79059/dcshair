"use client";
import Image from "next/image";
import { FaGlobe, FaTrophy, FaUsers, FaNewspaper } from "react-icons/fa";


export default function Achievements() {
  const awards = [
    {
      id: 1,
      img: "/image/award.jpg", // replace with your image path
      title:
        '"Niryat Shree & Niryat Bandhu" Award (FIEO’s President Award) For Top Exports',
      subtitle: "By The Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 2,
      img: "/image/award0.jpg", // replace with your image path
      title:
        '"Niryat Shree & Niryat Bandhu" Award (FIEO’s President Award) For Top Exports - Non - MSME',
      subtitle: "By The Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 3,
      img: "/image/award1.jpg", // replace with your image path
      title:
        "“Highest Foreign Exchange Earner Award” (Northern Region India-Non MSME)",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 4,
      img: "/image/award2.jpg", // replace with your image path
      title: "“Top Emerging Exporter Award” (Northen Region India-Non MSME)",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 5,
      img: "/image/award3.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2019 - 2020",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 21,
      img: "/image/award3.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2017 - 2018",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 20,
      img: "/image/award3.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2020 - 2021",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 6,
      img: "/image/award3.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2020 - 2021",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 7,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2016 - 2017",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 8,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2015 - 2016",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 9,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2014 - 2015",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 10,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2013 - 2014",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 11,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2012 - 2013",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 12,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2011 - 2012",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 13,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2010 - 2011",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 14,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2009 - 2010",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },

    {
      id: 15,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2008 - 2009",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 16,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2007 - 2008",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 17,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2006 - 2007",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 18,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2005 - 2006",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
    {
      id: 19,
      img: "/image/award5.jpg", // replace with your image path
      title: "Top Merchant Exporter (Northen Region) F.Y. 2004 - 2005",
      subtitle:
        "By The FIEO’s Ministry of Commerce & Industry (GOVT. OF INDIA)",
    },
  ];
   const news = [
    {
      id: 1,
      title: "Global Expansion ",
      desc: "We successfully expanded exports to 50+ countries, strengthening our global footprint.",
      date: "Jan 2024",
    },
    {
      id: 2,
      title: "Ranked Top Exporter in India",
      desc: "Recognized among the top 10 Indian exporters by FIEO for 3 consecutive years.",
      date: "2023",
    },
    {
      id: 3,
      title: "Sustainability Recognition",
      desc: "Awarded for promoting eco-friendly practices in packaging and logistics.",
      date: "2022",
    },
  ];
   const stats = [
    { id: 1, icon: <FaGlobe />, label: "Countries Served", value: "50+" },
    { id: 2, icon: <FaTrophy />, label: "Awards Won", value: "20+" },
    { id: 3, icon: <FaUsers />, label: "Global Clients", value: "500+" },
    { id: 4, icon: <FaNewspaper />, label: "Press Mentions", value: "100+" },
  ];
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/awardhead.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h2 className="text-white text-base sm:text-lg md:text-2xl font-semibold leading-relaxed drop-shadow-lg">
            Celebrating over a decade of excellence with global clients, trusted
            partnerships, and award-winning service — our journey is built on
            achievements that inspire growth and innovation.
          </h2>
        </div>
      </section>

      <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl font-bold text-gray-800 mb-10">
            Our Awards & Recognitions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {awards.map((award) => (
              <div
                key={award.id}
                className="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <div className="w-full h-[350px] flex justify-center items-center relative">
                  <Image
                    src={award.img}
                    alt={award.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {award.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{award.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

        <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-3xl font-bold text-gray-800 mb-12">
            Latest News & Achievements
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item) => (
              <div
                key={item.id}
                className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-md transition"
              >
        
                <h3 className="mt-2 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-md transition"
            >
              <div className="text-indigo-600 text-3xl flex justify-center mb-3">
                {stat.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                {stat.value}
              </h3>
              <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
    