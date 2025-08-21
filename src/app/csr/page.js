"use client";
import { useState } from "react";
import Image from "next/image";
import {
  FaLeaf,
  FaHandshake,
  FaUsers,
  FaGraduationCap,
  FaHeart,
  FaRecycle,
  FaGlobe,
  FaIndustry,
  FaTree,
  FaWater,
  FaSolarPanel,
  FaHandHoldingHeart,
  FaChartLine,
  FaAward,
  FaLightbulb,
  FaShieldAlt,
} from "react-icons/fa";

export default function CSRPage() {
  const [activeTab, setActiveTab] = useState("sustainability");

  const sustainabilityInitiatives = [
    {
      icon: <FaTree className="text-4xl text-green-600" />,
      title: "Tree Plantation Drive",
      description:
        "We have planted over 10,000 trees across our manufacturing facilities and local communities, contributing to carbon neutrality and environmental conservation.",
      impact: "10,000+ Trees Planted",
      image: "/image/tree.png",
    },
    {
      icon: <FaWater className="text-4xl text-blue-600" />,
      title: "Water Conservation",
      description:
        "Implemented advanced water recycling systems in our processing units, reducing water consumption by 40% and ensuring zero water wastage.",
      impact: "40% Water Reduction",
      image: "/image/csr-water.png",
    },
    {
      icon: <FaSolarPanel className="text-4xl text-yellow-600" />,
      title: "Renewable Energy",
      description:
        "Installed solar panels across our facilities, generating 60% of our energy requirements from renewable sources.",
      impact: "60% Green Energy",
      image: "/image/csr-recycle.png",
    },
    {
      icon: <FaRecycle className="text-4xl text-purple-600" />,
      title: "Waste Management",
      description:
        "Zero-waste policy with comprehensive recycling programs for all manufacturing by-products and packaging materials.",
      impact: "100% Waste Recycled",
      image: "/image/csr-waste.png",
    },
  ];

  const communityPrograms = [
    {
      icon: <FaGraduationCap className="text-4xl text-blue-600" />,
      title: "Education Support",
      description:
        "Providing scholarships and educational support to 500+ children from underprivileged families in our local communities.",
      beneficiaries: "500+ Students",
      image: "/image/education.png",
    },
    {
      icon: <FaHeart className="text-4xl text-red-600" />,
      title: "Healthcare Initiatives",
      description:
        "Free medical camps and healthcare support for hair collectors and their families in rural areas.",
      beneficiaries: "2000+ Families",
      image: "/image/doctor.png",
    },
    {
      icon: <FaUsers className="text-4xl text-green-600" />,
      title: "Women Empowerment",
      description:
        "Skill development programs for women in hair collection and processing, creating sustainable livelihood opportunities.",
      beneficiaries: "1000+ Women",
      image: "/image/womanempower.png",
    },
    {
      icon: <FaHandHoldingHeart className="text-4xl text-orange-600" />,
      title: "Rural Development",
      description:
        "Infrastructure development in rural areas including roads, water supply, and community centers.",
      beneficiaries: "50+ Villages",
      image: "/image/developments.png",
    },
  ];

  const ethicalSourcing = [
    {
      title: "Fair Trade Practices",
      description:
        "We ensure fair compensation to hair collectors and maintain transparent pricing policies across our supply chain.",
      icon: <FaHandshake className="text-3xl text-green-600" />,
    },
    {
      title: "Ethical Collection",
      description:
        "Strict guidelines for ethical hair collection, ensuring no exploitation and voluntary participation from donors.",
      icon: <FaShieldAlt className="text-3xl text-blue-600" />,
    },
    {
      title: "Quality Standards",
      description:
        "Maintaining highest quality standards while ensuring ethical practices throughout the processing chain.",
      icon: <FaAward className="text-3xl text-gold-600" />,
    },
    {
      title: "Transparency",
      description:
        "Complete transparency in our sourcing practices with regular audits and compliance monitoring.",
      icon: <FaLightbulb className="text-3xl text-yellow-600" />,
    },
  ];

  const csrImpact = [
    {
      number: "10,000+",
      label: "Trees Planted",
      description: "Environmental Impact",
    },
    {
      number: "500+",
      label: "Students Supported",
      description: "Educational Impact",
    },
    {
      number: "1000+",
      label: "Women Empowered",
      description: "Social Impact",
    },
    {
      number: "40%",
      label: "Water Conservation",
      description: "Resource Impact",
    },
    {
      number: "60%",
      label: "Green Energy",
      description: "Energy Impact",
    },
    {
      number: "50+",
      label: "Villages Developed",
      description: "Community Impact",
    },
  ];

  const csrGoals = [
    {
      year: "2025",
      goals: [
        "Achieve 100% carbon neutrality",
        "Support 1000+ students with education",
        "Empower 2000+ women with skills",
        "Plant 20,000+ trees",
        "Implement zero-waste manufacturing",
      ],
    },
    {
      year: "2030",
      goals: [
        "Become industry leader in sustainable practices",
        "Create 5000+ sustainable livelihoods",
        "Achieve 100% renewable energy usage",
        "Develop 100+ villages",
        "Establish global CSR standards",
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/csrbanner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg">
            Corporate Social Responsibility
          </h1>
          <h2 className="text-white text-base sm:text-lg md:text-xl font-semibold leading-relaxed drop-shadow-lg">
            Our corporate social responsibility is rooted in sustainability,
            ethical values, and creating meaningful impact for future
            generations.
          </h2>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveTab("sustainability")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "sustainability"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Sustainability
            </button>
            <button
              onClick={() => setActiveTab("community")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "community"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Community Development
            </button>
            <button
              onClick={() => setActiveTab("ethical")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "ethical"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Ethical Sourcing
            </button>
            <button
              onClick={() => setActiveTab("impact")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "impact"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Our Impact
            </button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="bg-gray-50 min-h-screen">
        {/* Sustainability Section */}
        {activeTab === "sustainability" && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
                Environmental Sustainability
              </h2>
              <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                At DCS, we are committed to environmental stewardship and
                sustainable practices. Our initiatives focus on reducing our
                carbon footprint, conserving natural resources, and promoting
                eco-friendly manufacturing processes.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {sustainabilityInitiatives.map((initiative, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="h-48 overflow-hidden">
                      <Image
                        src={initiative.image}
                        alt={initiative.title}
                        width={400}
                        height={200}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="mr-4">{initiative.icon}</div>
                        <h3 className="text-xl font-semibold text-gray-800">
                          {initiative.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 mb-4">
                        {initiative.description}
                      </p>
                      <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg inline-block font-semibold">
                        {initiative.impact}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Community Development Section */}
        {activeTab === "community" && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
                Community Development
              </h2>
              <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                We believe in giving back to the communities that support our
                business. Our community development programs focus on education,
                healthcare, women empowerment, and rural infrastructure
                development.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {communityPrograms.map((program, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="h-48 overflow-hidden">
                      <Image
                        src={program.image}
                        alt={program.title}
                        width={400}
                        height={200}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="mr-4">{program.icon}</div>
                        <h3 className="text-xl font-semibold text-gray-800">
                          {program.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 mb-4">
                        {program.description}
                      </p>
                      <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg inline-block font-semibold">
                        {program.beneficiaries}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Ethical Sourcing Section */}
        {activeTab === "ethical" && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
                Ethical Sourcing & Fair Trade
              </h2>
              <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                We are committed to ethical sourcing practices that respect
                human rights, ensure fair compensation, and maintain the highest
                standards of quality throughout our supply chain.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {ethicalSourcing.map((practice, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-center mb-6">
                      <div className="mr-4">{practice.icon}</div>
                      <h3 className="text-xl font-semibold text-gray-800">
                        {practice.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {practice.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Impact Section */}
        {activeTab === "impact" && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
                Our CSR Impact
              </h2>
              <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                Through our comprehensive CSR initiatives, we have created
                measurable positive impact across environmental, social, and
                economic dimensions.
              </p>

              {/* Impact Numbers */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
                {csrImpact.map((impact, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {impact.number}
                    </div>
                    <div className="text-sm font-semibold text-gray-800 mb-1">
                      {impact.label}
                    </div>
                    <div className="text-xs text-gray-600">
                      {impact.description}
                    </div>
                  </div>
                ))}
              </div>

              {/* Future Goals */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {csrGoals.map((goal, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg p-8"
                  >
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                      {goal.year} Goals
                    </h3>
                    <ul className="space-y-4">
                      {goal.goals.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <div className="bg-green-100 text-green-600 rounded-full p-1 mr-3 mt-1">
                            <FaChartLine className="text-sm" />
                          </div>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* CSR Commitment Section */}
      <section className="bg-blue-900 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Our CSR Commitment
          </h2>
          <p className="text-green-100 text-lg mb-8 max-w-4xl mx-auto">
            At DCS International Trading Company, we believe that business
            success and social responsibility go hand in hand. Our CSR
            initiatives are designed to create sustainable value for all
            stakeholders while contributing to the betterment of society and the
            environment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <FaGlobe className="text-4xl text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                Global Impact
              </h3>
              <p className="text-green-100">
                Creating positive change across communities worldwide through
                sustainable practices.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <FaIndustry className="text-4xl text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                Industry Leadership
              </h3>
              <p className="text-green-100">
                Setting standards for ethical business practices in the hair
                export industry.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <FaLeaf className="text-4xl text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                Environmental Stewardship
              </h3>
              <p className="text-green-100">
                Committed to reducing our environmental footprint and promoting
                sustainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Get Involved in Our CSR Initiatives
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Join us in making a difference. Whether you're a partner, customer,
            or community member, there are many ways to contribute to our CSR
            programs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <FaHandshake className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Partnership
              </h3>
              <p className="text-gray-600 text-sm">
                Partner with us on CSR projects and initiatives.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <FaUsers className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Volunteer
              </h3>
              <p className="text-gray-600 text-sm">
                Volunteer your time and skills for community programs.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <FaHeart className="text-4xl text-red-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Donate
              </h3>
              <p className="text-gray-600 text-sm">
                Support our CSR initiatives through donations.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <FaLightbulb className="text-4xl text-yellow-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Suggest
              </h3>
              <p className="text-gray-600 text-sm">
                Share ideas for new CSR initiatives and programs.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <button
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300 mr-4"
              onClick={() => {
                window.location.href = "/contact-us"; // redirects to /contact
              }}
            >
              Contact CSR Team
            </button>

            <button className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors duration-300">
              Download CSR Report
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
